/**
 * Safe execution of Python utility wrappers
 */

export interface ExecutionResult<T> {
  data: T | null;
  error: string | null;
}

export class PythonExecutionError extends Error {
  constructor(public readonly code: string, message: string) {
    super(message);
    this.name = 'PythonExecutionError';
  }
}

export const runSafe = <T>(fn: () => T): ExecutionResult<T> => {
  try {
    return { data: fn(), error: null };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown execution failure';
    return { data: null, error: message };
  }
};

export const validatePythonOutput = (data: unknown): boolean => {
  if (data === null || data === undefined) return false;
  if (typeof data === 'object' && Object.keys(data).length === 0) return false;
  return true;
};

export const handleAsyncBoundary = async <T>(promise: Promise<T>): Promise<ExecutionResult<T>> => {
  try {
    const result = await promise;
    return { data: result, error: null };
  } catch (err) {
    return {
      data: null,
      error: err instanceof Error ? err.message : 'Async operation failed',
    };
  }
};