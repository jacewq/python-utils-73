/**
 * Configuration options for the retry helper utility.
 */
export interface RetryOptions {
  retries: number;
  delay: number;
  backoff?: boolean;
}

/**
 * Executes an asynchronous operation with a specified number of retries and delay.
 * Designed to handle transient network errors or temporary service unavailability.
 */
export async function withRetry<T>(
  operation: () => Promise<T>,
  options: RetryOptions = { retries: 3, delay: 1000, backoff: true }
): Promise<T> {
  let lastError: unknown;
  let currentDelay = options.delay;

  for (let attempt = 0; attempt <= options.retries; attempt++) {
    try {
      // Attempt the provided asynchronous operation
      return await operation();
    } catch (error) {
      lastError = error;

      // Check if we have remaining attempts left
      if (attempt < options.retries) {
        // Wait for the specified delay before the next attempt
        await new Promise((resolve) => setTimeout(resolve, currentDelay));

        // Apply exponential backoff if requested to reduce load on the server
        if (options.backoff) {
          currentDelay *= 2;
        }
      } else {
        // Log failure when all retry attempts are exhausted
        console.error(`Operation failed after ${options.retries + 1} attempts.`);
      }
    }
  }

  // Throw the last captured error if all retries fail
  throw lastError;
}