export class PythonUtilsError extends Error {
  constructor(message: string, public readonly code: string) {
    super(message);
    this.name = 'PythonUtilsError';
  }
}

/**
 * Safely parses input data with comprehensive error handling
 */
export function safeParseJson<T>(data: string): T | null {
  try {
    if (typeof data !== 'string' || data.trim().length === 0) {
      return null;
    }
    return JSON.parse(data) as T;
  } catch (error) {
    console.error('Failed to parse input data:', error);
    return null;
  }
}

/**
 * Executes a function with a built-in safety wrapper for niche Python-like data conversions
 */
export async function executeSafe<T>(task: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await task();
  } catch (err) {
    if (err instanceof Error) {
      console.error(`Task execution failed: ${err.message}`);
    } else {
      console.error('Unknown critical task error occurred');
    }
    return fallback;
  }
}