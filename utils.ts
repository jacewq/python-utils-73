export interface RetryOptions {
  maxAttempts: number;
  delayMs: number;
}

/**
 * Retries an asynchronous operation with a linear backoff.
 */
export async function withRetry<T>(
  operation: () => Promise<T>,
  options: RetryOptions = { maxAttempts: 3, delayMs: 1000 }
): Promise<T> {
  let lastError: Error | unknown;

  for (let attempt = 1; attempt <= options.maxAttempts; attempt++) {
    try {
      return await operation();
    } catch (err) {
      lastError = err;
      if (attempt === options.maxAttempts) break;

      await new Promise((resolve) => 
        setTimeout(resolve, options.delayMs * attempt)
      );
    }
  }

  throw lastError instanceof Error 
    ? lastError 
    : new Error(`Operation failed after ${options.maxAttempts} attempts: ${String(lastError)}`);
}