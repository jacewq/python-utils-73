export type MemoizedFunction<T extends any[], R> = (...args: T) => R;

/**
 * Optimized memoization helper using a Map for O(1) lookups.
 * Limits cache size to prevent memory leaks.
 */
export function memoize<T extends any[], R>(fn: (...args: T) => R, limit: number = 100): MemoizedFunction<T, R> {
  const cache = new Map<string, R>();
  const keys: string[] = [];

  return (...args: T): R => {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key)!;
    }

    const result = fn(...args);

    if (cache.size >= limit) {
      const oldestKey = keys.shift();
      if (oldestKey) cache.delete(oldestKey);
    }

    cache.set(key, result);
    keys.push(key);

    return result;
  };
}

/**
 * Batch processor for high-frequency utility execution
 */
export async function batchProcess<T, R>(items: T[], processor: (batch: T[]) => Promise<R[]>, size: number = 50): Promise<R[]> {
  const results: R[] = [];
  for (let i = 0; i < items.length; i += size) {
    const batch = items.slice(i, i + size);
    const output = await processor(batch);
    results.push(...output);
  }
  return results;
}