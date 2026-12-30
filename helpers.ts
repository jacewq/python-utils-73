/**
 * Core performance optimization utilities for python-utils-73.
 */

interface MemoizedFunction<T extends (...args: any[]) => any> {
    (...args: Parameters<T>): ReturnType<T>;
    clearCache: () => void;
}

/**
 * Creates a memoized version of a synchronous function with a bounded cache.
 */
export function memoize<T extends (...args: any[]) => any>(
    fn: T,
    maxSize: number = 1000
): MemoizedFunction<T> {
    const cache = new Map<string, ReturnType<T>>();
    const keys: string[] = [];

    const memoized = (...args: Parameters<T>): ReturnType<T> => {
        const key = JSON.stringify(args);
        
        if (cache.has(key)) {
            return cache.get(key) as ReturnType<T>;
        }

        const result = fn(...args);

        if (cache.size >= maxSize) {
            const oldestKey = keys.shift();
            if (oldestKey !== undefined) {
                cache.delete(oldestKey);
            }
        }

        cache.set(key, result);
        keys.push(key);

        return result;
    };

    memoized.clearCache = (): void => {
        cache.clear();
        keys.length = 0;
    };

    return memoized;
}

/**
 * Batches an array of items into smaller chunks for efficient processing.
 */
export function chunk<T>(array: T[], size: number): T[][] {
    if (size <= 0) {
        throw new Error('Chunk size must be greater than zero');
    }

    const result: T[][] = [];
    for (let i = 0; i < array.length; i += size) {
        result.push(array.slice(i, i + size));
    }

    return result;
}
