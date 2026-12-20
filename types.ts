export class PythonUtilsError extends Error {
  constructor(message: string, public readonly code: string, public readonly details?: unknown) {
    super(message);
    this.name = 'PythonUtilsError';
  }
}

export interface Result<T, E = PythonUtilsError> {
  success: boolean;
  value?: T;
  error?: E;
}

export function safeExecute<T>(fn: () => T, errorCode = 'UNKNOWN_ERROR'): Result<T> {
  try {
    return { success: true, value: fn() };
  } catch (err) {
    const error = err instanceof PythonUtilsError
      ? err
      : new PythonUtilsError(
          err instanceof Error ? err.message : String(err),
          errorCode,
          err
        );
    return { success: false, error };
  }
}

export async function safeExecuteAsync<T>(
  fn: () => Promise<T>,
  errorCode = 'ASYNC_ERROR'
): Promise<Result<T>> {
  try {
    const value = await fn();
    return { success: true, value };
  } catch (err) {
    const error = err instanceof PythonUtilsError
      ? err
      : new PythonUtilsError(
          err instanceof Error ? err.message : String(err),
          errorCode,
          err
        );
    return { success: false, error };
  }
}