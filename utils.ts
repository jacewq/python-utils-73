export interface RetryOptions {
  retries: number;
  delay: number;
  backoffFactor?: number;
}

export async function retryOperation<T>(
  operation: () => Promise<T>,
  options: RetryOptions
): Promise<T> {
  const { retries, delay, backoffFactor = 2 } = options;
  let currentAttempt = 0;
  let currentDelay = delay;

  while (true) {
    try {
      return await operation();
    } catch (error) {
      currentAttempt++;
      if (currentAttempt > retries) {
        throw new Error(`Operation failed after ${retries} retries. Last error: ${error instanceof Error ? error.message : String(error)}`);
      }
      
      await new Promise((resolve) => setTimeout(resolve, currentDelay));
      currentDelay *= backoffFactor;
    }
  }
}