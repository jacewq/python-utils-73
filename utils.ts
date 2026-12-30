type MemoFunction<T extends (...args: any[]) => any> = T & {
  cache: Map<string, ReturnType<T>>;
};

/**
 * Memoizes a function with an internal cache to optimize repeated expensive calls.
 * Uses JSON stringification for key generation for multi-argument stability.
 */
export function memoize<T extends (...args: any[]) => any>(
  fn: T
): MemoFunction<T> {
  const cache = new Map<string, ReturnType<T>>();

  const memoized = (...args: Parameters<T>): ReturnType<T> => {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      return cache.get(key) as ReturnType<T>;
    }
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };

  (memoized as any).cache = cache;
  return memoized as MemoFunction<T>;
}

/**
 * Memory-efficient range generator similar to Python's range function.
 * Prevents unnecessary array allocations for large sequence iterations.
 */
export function* range(start: number, stop?: number, step: number = 1): Generator<number> {
  const actualStart = stop === undefined ? 0 : start;
  const actualStop = stop === undefined ? start : stop;

  if (step === 0) throw new Error("Step cannot be zero");

  if (step > 0) {
    for (let i = actualStart; i < actualStop; i += step) {
      yield i;
    }
  } else {
    for (let i = actualStart; i > actualStop; i += step) {
      yield i;
    }
  }
}

/**
 * Slices an array into smaller chunks for batch processing tasks.
 */
export function chunk<T>(array: T[], size: number): T[][] {
  if (size <= 0) return [array];
  const result: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}