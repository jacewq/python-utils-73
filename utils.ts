export type Processor<T> = (item: T) => T;

/**
 * Optimized batch processing utility using memoization
 * to prevent redundant calculations on repeated inputs.
 */
export function memoizeBatchProcessor<T>(processor: Processor<T>): Processor<T> {
  const cache = new Map<string, T>();

  return (item: T): T => {
    const key = JSON.stringify(item);
    if (cache.has(key)) {
      return cache.get(key)!;
    }

    const result = processor(item);
    cache.set(key, result);

    if (cache.size > 1000) {
      const firstKey = cache.keys().next().value;
      cache.delete(firstKey);
    }

    return result;
  };
}

/**
 * Efficient chunking of large arrays to avoid memory pressure
 */
export function* chunkArray<T>(array: T[], size: number): Generator<T[]> {
  for (let i = 0; i < array.length; i += size) {
    yield array.slice(i, i + size);
  }
}

export const runOptimizedPipeline = <T>(items: T[], processor: Processor<T>): T[] => {
  const memoized = memoizeBatchProcessor(processor);
  return items.map(memoized);
};