export class PythonUtilsError extends Error {
  constructor(public message: string, public code: string) {
    super(message);
    this.name = 'PythonUtilsError';
  }
}

/**
 * Safely parses input data with comprehensive error handling
 */
export function safeParse(data: unknown): Record<string, any> {
  if (data === null || typeof data !== 'object') {
    throw new PythonUtilsError('Invalid data type: expected object', 'ERR_INVALID_TYPE');
  }

  try {
    return data as Record<string, any>;
  } catch (err) {
    throw new PythonUtilsError('Failed to parse input object', 'ERR_PARSE_FAILURE');
  }
}

/**
 * Executes a function with a fallback for edge case failures
 */
export function withFallback<T>(fn: () => T, fallback: T): T {
  try {
    return fn();
  } catch (error) {
    console.error('Operation failed, returning fallback:', error);
    return fallback;
  }
}

/**
 * Ensures array input is valid before processing
 */
export function validateArray<T>(arr: unknown): T[] {
  if (!Array.isArray(arr)) {
    return [];
  }
  return arr as T[];
}