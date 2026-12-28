/**
 * Result caching mechanism for performance-heavy functions.
 * Mimics Python's lru_cache behavior for argument-based memoization.
 */
export function memoize<T extends (...args: any[]) => any>(
  fn: T,
  keyGenerator?: (...args: Parameters<T>) => string
): T {
  const cache = new Map<string, ReturnType<T>>();

  return function(this: unknown, ...args: Parameters<T>): ReturnType<T> {
    const key = keyGenerator ? keyGenerator(...args) : JSON.stringify(args);
    if (cache.has(key)) {
      return cache.get(key) as ReturnType<T>;
    }
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  } as T;
}

/**
 * Efficiently chunks heavy computations to prevent event-loop blocking.
 * Processes input arrays in configurable batch sizes.
 */
export async function processInBatches<T, R>(
  items: T[],
  task: (item: T) => Promise<R>,
  batchSize: number = 100
): Promise<R[]> {
  const results: R[] = [];
  for (let i = 0; i < items.length; i += batchSize) {
    const chunk = items.slice(i, i + batchSize);
    const processedChunk = await Promise.all(chunk.map(task));
    results.push(...processedChunk);
  }
  return results;
}

/**
 * Fast deep clone utility for core data structures.
 * Uses native structuredClone when available for peak performance.
 */
export function fastClone<T>(obj: T): T {
  if (typeof structuredClone === 'function') {
    return structuredClone(obj);
  }
  return JSON.parse(JSON.stringify(obj));
}