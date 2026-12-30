export interface RetryOptions {
  retries?: number;
  delay?: number;
  backoffFactor?: number;
}

export async function retry<T>(
  operation: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const retries = options.retries ?? 3;
  const delay = options.delay ?? 1000;
  const backoffFactor = options.backoffFactor ?? 2;

  let currentDelay = delay;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await operation();
    } catch (error) {
      if (attempt === retries) {
        throw error;
      }

      await new Promise((resolve) => setTimeout(resolve, currentDelay));
      currentDelay *= backoffFactor;
    }
  }

  throw new Error('Retry operation failed unexpectedly');
}
