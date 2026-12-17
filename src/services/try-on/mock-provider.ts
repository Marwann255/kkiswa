import type { TryOnInput, TryOnJob, TryOnProvider } from './types';
import { TryOnError } from './types';

/**
 * MOCK try-on provider.
 *
 * STATUS: clearly mocked (AGENTS.md rule 9). It performs no AI generation
 * and no network calls: a job simply progresses over a few seconds and then
 * "completes" by returning the *garment* photo as the result — the most
 * honest stand-in for "a generated try-on image" this codebase can produce
 * without a real vendor (a real one would need a real body photo + model,
 * neither of which may be used in dev — rules 7/8). The UI must keep
 * labeling results as mock.
 *
 * Replacement path: implement `TryOnProvider` for the real vendor (or the
 * future Supabase edge-function-backed provider) and swap it in
 * `src/services/try-on/index.ts`. Nothing else changes.
 *
 * Privacy/retention: jobs and inputs live in memory only, capped at
 * MAX_JOBS entries (oldest evicted). Input photos are NOT stored on the
 * job — only the (public catalog) garment uri is kept so completed jobs
 * can be re-displayed after a status poll. Nothing is written to disk,
 * analytics, or logs.
 *
 * Deterministic failure hook (for exercising the error state in dev): if
 * the garment name or photo label contains the word "fail", the job fails
 * with a clear error instead of completing.
 */

const MAX_JOBS = 5;
const TICK_MS = 350;

type MockEntry = {
  job: TryOnJob;
  /** Garment uri kept to rehydrate the mock result on late polls. */
  garmentImageUri: string;
  /** Active progress timer, or null once the job is terminal. */
  timer: ReturnType<typeof setInterval> | null;
};

export class MockProvider implements TryOnProvider {
  readonly name = 'mock (no AI — mock result)';

  private jobs = new Map<string, MockEntry>();

  validate(input: TryOnInput): string[] {
    const errors: string[] = [];
    if (!input.photo?.uri) {
      errors.push('A Front view photo is required to try on this item.');
    }
    if (!input.garment?.garmentImageUri) {
      errors.push('The selected item has no image to render.');
    }
    return errors;
  }

  async createJob(input: TryOnInput): Promise<TryOnJob> {
    const errors = this.validate(input);
    if (errors.length > 0) {
      throw new TryOnError(errors.join(' '));
    }

    // Fail-on-demand hook: "fail" in either label fails the job after a
    // short delay, so the failed-job UI (and, in a real backend, the
    // credit-release semantics) can be tested without a flaky provider.
    const shouldFail =
      input.garment.name.toLowerCase().includes('fail') ||
      (input.photo.label?.toLowerCase().includes('fail') ?? false);

    const id = `mock-${Math.random().toString(36).slice(2, 10)}`;
    const entry: MockEntry = {
      job: {
        id,
        status: 'processing',
        progress: 0,
        resultImageUri: null,
        error: null,
        producedBy: null,
      },
      garmentImageUri: input.garment.garmentImageUri,
      timer: null,
    };
    this.insert(id, entry);

    entry.timer = setInterval(() => {
      entry.job.progress = Math.min(
        1,
        entry.job.progress + 0.15 + Math.random() * 0.1,
      );

      if (shouldFail) {
        this.finish(entry, {
          status: 'failed',
          error: 'Mock provider: generation failed (deterministic "fail" hook). No image was produced, so nothing is charged in a real flow.',
        });
        return;
      }

      if (entry.job.progress >= 1) {
        this.finish(entry, {
          status: 'completed',
          resultImageUri: entry.garmentImageUri,
          producedBy: this.name,
        });
      }
    }, TICK_MS);

    return this.snapshot(id);
  }

  async getStatus(jobId: string): Promise<TryOnJob> {
    const entry = this.jobs.get(jobId);
    if (!entry) {
      throw new TryOnError(
        'This mock job is no longer available for this visit (mock jobs are in-memory only).',
      );
    }
    return this.snapshot(jobId);
  }

  /** Update a job in place and stop its timer once it reaches a terminal state. */
  private finish(entry: MockEntry, patch: Partial<TryOnJob>) {
    Object.assign(entry.job, patch);
    if (entry.timer) {
      clearInterval(entry.timer);
      entry.timer = null;
    }
  }

  /** Return a copy so callers can't mutate provider state. */
  private snapshot(jobId: string): TryOnJob {
    const entry = this.jobs.get(jobId);
    if (!entry) throw new TryOnError(`Unknown job "${jobId}".`);
    return { ...entry.job };
  }

  private insert(id: string, entry: MockEntry) {
    // Evict oldest beyond the cap (in-memory only, so eviction = forgetting).
    if (this.jobs.size >= MAX_JOBS) {
      const oldestId = this.jobs.keys().next().value;
      if (oldestId !== undefined) {
        const evicted = this.jobs.get(oldestId)!;
        if (evicted.timer) clearInterval(evicted.timer);
        this.jobs.delete(oldestId);
      }
    }
    this.jobs.set(id, entry);
  }
}
