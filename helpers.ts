export class PythonUtilsError extends Error {
  constructor(public message: string, public code: string) {
    super(message);
    this.name = 'PythonUtilsError';
  }
}

/**
 * Safely parses input strings intended for Python execution contexts
 */
export function sanitizePythonInput(input: unknown): string {
  if (typeof input !== 'string') {
    throw new PythonUtilsError('Input must be a string', 'INVALID_TYPE');
  }

  const trimmed = input.trim();
  if (trimmed.length === 0) {
    throw new PythonUtilsError('Input string cannot be empty', 'EMPTY_INPUT');
  }

  // Prevent common injection patterns
  if (trimmed.includes('__import__') || trimmed.includes('eval(')) {
    throw new PythonUtilsError('Potentially malicious input detected', 'SECURITY_VIOLATION');
  }

  return trimmed;
}

/**
 * Wrapper for execution tasks to ensure consistent error handling
 */
export async function safeExecute<T>(task: () => Promise<T>): Promise<T | null> {
  try {
    return await task();
  } catch (error) {
    if (error instanceof PythonUtilsError) {
      console.error(`[${error.code}] ${error.message}`);
      return null;
    }
    console.error('An unexpected system error occurred', error);
    throw error;
  }
}