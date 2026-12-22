export interface RetryOptions {
  retries?: number;
  delayMs?: number;
  backoffFactor?: number;
}

export async function retryOperation<T>(
  operation: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const retries = options.retries ?? 3;
  const delayMs = options.delayMs ?? 1000;
  const backoffFactor = options.backoffFactor ?? 2;

  let currentAttempt = 0;
  let currentDelay = delayMs;

  while (true) {
    try {
      currentAttempt++;
      return await operation();
    } catch (error) {
      if (currentAttempt >= retries) {
        throw new Error(`Operation failed after ${currentAttempt} attempts. Last error: ${error instanceof Error ? error.message : String(error)}`);
      }
      
      await new Promise((resolve) => setTimeout(resolve, currentDelay));
      currentDelay *= backoffFactor;
    }
  }
}