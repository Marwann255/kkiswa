/**
 * Virtual try-on service — the provider-agnostic contract.
 *
 * This file is the ONE place the rest of the app couples to try-on
 * generation. Everything above it (screens, cards, future backend) codes
 * against these types only; it must never import a vendor SDK, a vendor
 * request/response shape, or vendor-specific config. A provider is any
 * object implementing `TryOnProvider` (see `mock-provider.ts`), and the
 * single active instance is `tryOnService` in `index.ts`.
 *
 * Why this shape (AGENTS.md §7, D6):
 * - The benchmark (Phase 0) picks a real vendor later; this contract is
 *   what a real adapter will implement (submit → async → poll/subscribe).
 * - The real pipeline will NOT run in the browser: jobs go through the
 *   Supabase backend (Edge Functions), which reserves a credit, calls the
 *   vendor, and only then delivers a private result. The client-side
 *   service here keeps the same submit/status shape so the UI does not
 *   change when that lands — it will just swap `index.ts` to call the
 *   backend instead of an in-browser provider.
 * - No billing lives in this service (D4): cost per job is owner-approved
 *   later and always server-side. `MockProvider` reports no cost.
 */

/**
 * One input photo to try on. In the mock flow this is a local
 * `data:` URI produced by the camera/upload picker; a real (server-side)
 * provider would take a private-storage file reference instead.
 */
export type TryOnPhoto = {
  /** Image URI (local/file/data). Never log this or its content. */
  uri: string;
  /** Human label shown in the UI, e.g. "Photo 1". */
  label?: string;
};

/** The garment to render on the photo, taken from the catalog. */
export type TryOnGarment = {
  /** Catalog item name — display/traceability only, never trusted data. */
  name: string;
  garmentImageUri: string;
  /** Catalog category key (`BrandItemCategory`) — used for provider hints. */
  category: string;
};

export type TryOnInput = {
  /** A full-body user photo (sensitive data — see AGENTS.md rules 7, 10). */
  photo: TryOnPhoto;
  garment: TryOnGarment;
};

/** A try-on job moves through these states. Terminal states never flip back. */
export type TryOnJobStatus = 'queued' | 'processing' | 'completed' | 'failed';

export type TryOnJob = {
  /** Provider-generated id; stable across status polls. */
  id: string;
  status: TryOnJobStatus;
  /** Progress estimate, 0..1 (best-effort; providers may skip updates). */
  progress: number;
  /**
   * Set when `status === 'completed'`: URI of the generated image.
   * In the mock this is the mock result; in a real provider it will be
   * a short-lived, owner-scoped signed URL.
   */
  resultImageUri: string | null;
  /** Short, user-safe error message when `status === 'failed'`. */
  error: string | null;
  /**
   * Set when completed: provider/model that produced the result
   * (mock labels itself clearly). Real providers record model/version
   * here per AGENTS.md §7.4.
   */
  producedBy: string | null;
};

/**
 * A try-on provider. Every implementation MUST be safe to call without a
 * network charge or any external write (fail closed), and MUST treat
 * input photos as private (never log, never persist more than its
 * documented retention).
 */
export interface TryOnProvider {
  /**
   * Stable provider identity, shown to the user on results and in logs
   * (e.g. `mock` today, a vendor name tomorrow).
   */
  readonly name: string;

  /** Validate an input before a job is created. Returns user-safe errors. */
  validate(input: TryOnInput): string[];

  /**
   * Submit a job. Must not perform billing; a backend implementation will
   * reserve a credit server-side before calling this.
   */
  createJob(input: TryOnInput): Promise<TryOnJob>;

  /** Latest known state for a job id (polling model — Realtime later). */
  getStatus(jobId: string): Promise<TryOnJob>;
}

/**
 * A provider-level failure (validation, network, provider error). The
 * UI maps this to an honest error state; it never invents a result.
 */
export class TryOnError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'TryOnError';
  }
}
