/**
 * Safe execution of Python script utility operations
 */

export class PythonUtilsError extends Error {
  constructor(public message: string, public code: string) {
    super(message);
    this.name = 'PythonUtilsError';
  }
}

export const safeParsePythonOutput = (output: string): Record<string, unknown> => {
  if (!output || typeof output !== 'string') {
    throw new PythonUtilsError('Empty or invalid output received', 'ERR_EMPTY_OUTPUT');
  }

  try {
    return JSON.parse(output);
  } catch (err) {
    throw new PythonUtilsError('Failed to parse Python JSON string', 'ERR_PARSE_FAILURE');
  }
};

export const validateResourcePath = (path: string): string => {
  const normalized = path.trim();
  if (normalized.includes('..') || normalized.startsWith('/')) {
    throw new PythonUtilsError('Illegal path traversal attempt', 'ERR_INVALID_PATH');
  }
  return normalized;
};

export const executeWithTimeout = async <T>(
  promise: Promise<T>,
  ms: number
): Promise<T> => {
  const timeout = new Promise<never>((_, reject) =>
    setTimeout(() => reject(new PythonUtilsError('Operation timed out', 'ERR_TIMEOUT')), ms)
  );

  return Promise.race([promise, timeout]);
};