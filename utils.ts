export interface RetryOptions {
  retries: number;
  delay: number;
  factor?: number;
}

/**
 * Retries an asynchronous operation with an exponential backoff strategy.
 * Ideal for network requests that may encounter transient failures.
 */
export async function withRetry<T>(
  operation: () => Promise<T>,
  options: RetryOptions = { retries: 3, delay: 1000, factor: 2 }
): Promise<T> {
  let lastError: unknown;
  let currentDelay = options.delay;

  for (let attempt = 0; attempt <= options.retries; attempt++) {
    try {
      // Execute the network-bound or async operation
      return await operation();
    } catch (error) {
      lastError = error;

      // Log retry attempt if not the last one
      if (attempt < options.retries) {
        console.warn(`Attempt ${attempt + 1} failed. Retrying in ${currentDelay}ms...`);
        
        await sleep(currentDelay);

        // Increase delay for the next attempt based on the backoff factor
        if (options.factor) {
          currentDelay *= options.factor;
        }
      }
    }
  }

  // Throw the final error if all retry attempts are exhausted
  throw lastError || new Error('Operation failed after maximum retry attempts');
}

/**
 * Promisified timeout helper to pause execution.
 * @param ms Delay in milliseconds
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
