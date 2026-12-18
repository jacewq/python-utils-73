/**
 * Configuration for retry operations
 */
export interface RetryOptions {
  maxAttempts?: number;
  delayMs?: number;
}

/**
 * Wrapper for executing asynchronous functions with retry logic
 */
export async function withRetry<T>(
  fn: () => Promise<T>,
  options: RetryOptions = { maxAttempts: 3, delayMs: 1000 }
): Promise<T> {
  const { maxAttempts = 3, delayMs = 1000 } = options;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt < maxAttempts) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }

  throw lastError;
}