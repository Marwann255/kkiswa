import { useCallback, useEffect, useState } from 'react';

import { MockProvider } from './mock-provider';
import type { TryOnInput, TryOnJob, TryOnJobStatus, TryOnProvider } from './types';

/**
 * The active try-on service.
 *
 * Swap the active provider here — this is the ONLY place that needs to
 * change to replace the mock with a real provider (a vendor SDK adapter, or
 * the future Supabase edge-function-backed job API — see AGENTS.md §7/§12,
 * Phase 4). The UI and the `useTryOnJob` hook keep working unchanged.
 *
 * The instance is a module singleton so job state survives navigation
 * within a visit (the job map lives in the provider, not a component).
 */
export const tryOnService: TryOnProvider = new MockProvider();

/**
 * Hook: own one try-on job from input to terminal state.
 *
 * Responsibilities (client-side only — no billing in here):
 * - validate via the provider before starting,
 * - create the job,
 * - poll `getStatus` at a fixed interval until the job is terminal
 *   (a real provider would likely push updates; the polling model is the
 *   contract's baseline),
 * - report status / progress / error to the UI,
 * - stop polling on unmount. A real job keeps running server-side; the
 *   mock's is in-memory, so unmounting just stops watching it.
 *
 * `submit` can be called again after a terminal state to start a new job —
 * matching "regenerating is a new job" (AGENTS.md §5.2). A real backend
 * reserves/captures a credit server-side per job; this hook never touches
 * credits (D4).
 */
export type UseTryOnJob = {
  /** The most recently submitted input (set after a valid submit). */
  input: TryOnInput | null;
  /** `'idle'` before the first submit; `'submitting'` while creating. */
  status: TryOnJobStatus | 'idle' | 'submitting';
  /** Progress estimate, 0..1. */
  progress: number;
  /** Latest job snapshot from the provider. */
  job: TryOnJob | null;
  /** Error message (submit failure, validation, or job failure). */
  error: string | null;
  /** Start a job for `input`. Returns false when validation failed. */
  submit: (input: TryOnInput) => Promise<boolean>;
  /** Reset back to idle and drop the current job. */
  reset: () => void;
};

/** Poll interval while a job is running. */
const POLL_INTERVAL_MS = 1000;

export function useTryOnJob(): UseTryOnJob {
  const [input, setInput] = useState<TryOnInput | null>(null);
  const [job, setJob] = useState<TryOnJob | null>(null);
  const [jobId, setJobId] = useState<string | null>(null);
  const [status, setStatus] = useState<UseTryOnJob['status']>('idle');
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // Poll while a job exists and is not yet terminal.
  useEffect(() => {
    if (!jobId || (status !== 'processing' && status !== 'submitting')) {
      return;
    }

    let cancelled = false;
    const poll = async () => {
      try {
        const latest = await tryOnService.getStatus(jobId);
        if (cancelled) return;
        setJob(latest);
        setProgress(latest.progress);
        if (latest.status === 'completed') {
          setStatus('completed');
        } else if (latest.status === 'failed') {
          setStatus('failed');
          setError(latest.error ?? 'The try-on job failed.');
        } else {
          setStatus('processing');
        }
      } catch (e) {
        if (cancelled) return;
        setStatus('failed');
        setError(e instanceof Error ? e.message : 'Could not check the job status.');
      }
    };

    void poll();
    const tick = setInterval(() => void poll(), POLL_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearInterval(tick);
    };
  }, [jobId, status]);

  const submit = useCallback(async (nextInput: TryOnInput): Promise<boolean> => {
    const errors = tryOnService.validate(nextInput);
    if (errors.length > 0) {
      setError(errors.join(' '));
      return false;
    }

    setError(null);
    setJob(null);
    setProgress(0);
    setInput(nextInput);
    setStatus('submitting');
    try {
      const created = await tryOnService.createJob(nextInput);
      setJob(created);
      setProgress(created.progress);
      setJobId(created.id);
      setStatus('processing');
      return true;
    } catch (e) {
      setStatus('failed');
      setError(e instanceof Error ? e.message : 'Could not start the try-on job.');
      return false;
    }
  }, []);

  const reset = useCallback(() => {
    setInput(null);
    setJob(null);
    setJobId(null);
    setProgress(0);
    setError(null);
    setStatus('idle');
  }, []);

  return { input, status, progress, job, error, submit, reset };
}

export type {
  TryOnGarment,
  TryOnInput,
  TryOnJob,
  TryOnJobStatus,
  TryOnPhoto,
  TryOnProvider,
} from './types';
