export class PythonUtilsError extends Error {
  constructor(message: string, public readonly code: string) {
    super(message);
    this.name = 'PythonUtilsError';
  }
}

/**
 * Safely parses input for python-utils-73 execution
 */
export function validateInput(input: unknown): string {
  if (input === null || input === undefined) {
    throw new PythonUtilsError('input cannot be null or undefined', 'ERR_INVALID_INPUT');
  }

  const stringified = String(input);
  if (stringified.trim().length === 0) {
    throw new PythonUtilsError('input cannot be empty or whitespace', 'ERR_EMPTY_INPUT');
  }

  return stringified;
}

/**
 * Wrapper for executing python operations with safety boundaries
 */
export function safeExecute<T>(fn: () => T): T | null {
  try {
    return fn();
  } catch (error) {
    if (error instanceof PythonUtilsError) {
      console.error(`[${error.code}] Execution failure: ${error.message}`);
    } else {
      console.error('An unexpected runtime error occurred:', error);
    }
    return null;
  }
}