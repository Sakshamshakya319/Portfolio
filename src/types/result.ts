/**
 * Represents a successful operation outcome.
 */
export type SuccessResult<T> = Readonly<{
  ok: true;
  data: T;
}>;

/**
 * Represents an expected failed operation outcome.
 */
export type FailureResult<E> = Readonly<{
  ok: false;
  error: E;
}>;

/**
 * Discriminated union for predictable expected-failure handling without exceptions.
 */
export type Result<T, E> = SuccessResult<T> | FailureResult<E>;

/**
 * Create a successful Result wrapper.
 */
export function ok<T>(data: T): SuccessResult<T> {
  return { ok: true, data };
}

/**
 * Create a failed Result wrapper.
 */
export function err<E>(error: E): FailureResult<E> {
  return { ok: false, error };
}

/**
 * Narrow a Result to its success branch.
 */
export function isOk<T, E>(result: Result<T, E>): result is SuccessResult<T> {
  return result.ok;
}

/**
 * Narrow a Result to its failure branch.
 */
export function isErr<T, E>(result: Result<T, E>): result is FailureResult<E> {
  return !result.ok;
}
