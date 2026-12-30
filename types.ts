export type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

export type Optional<T> = T | null | undefined;

/** Custom error class for utility-specific edge cases */
export class UtilityError extends Error {
  constructor(message: string, public readonly code: string) {
    super(message);
    this.name = 'UtilityError';
  }
}

/** Wraps a value in a success Result object */
export const success = <T>(value: T): Result<T, never> => ({
  ok: true,
  value,
});

/** Wraps an error in a failure Result object */
export const failure = <E>(error: E): Result<never, E> => ({
  ok: false,
  error,
});

/** Type guard to check if a value is neither null nor undefined */
export function isDefined<T>(val: Optional<T>): val is T {
  return val !== null && val !== undefined;
}

/** Safely unwraps a Result or throws the contained error */
export function unwrap<T, E>(result: Result<T, E>): T {
  if (result.ok) {
    return result.value;
  }
  throw result.error instanceof Error
    ? result.error
    : new Error(String(result.error));
}

/** Executes a function and captures any thrown error into a Result */
export function wrapTry<T>(fn: () => T): Result<T, Error> {
  try {
    return success(fn());
  } catch (err) {
    return failure(err instanceof Error ? err : new Error(String(err)));
  }
}