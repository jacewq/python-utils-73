/**
 * Core performance optimization module for python-utils-73.
 * Implements memoization and efficient data caching.
 */

export interface CacheOptions {
    ttlMs?: number;
    maxSize?: number;
}

export class MemoizedService<TArgs extends unknown[], TResult> {
    private cache = new Map<string, { value: TResult; timestamp: number }>();
    private readonly ttlMs: number;
    private readonly maxSize: number;

    constructor(private readonly compute: (...args: TArgs) => TResult, options: CacheOptions = {}) {
        this.ttlMs = options.ttlMs ?? 60000;
        this.maxSize = options.maxSize ?? 1000;
    }

    public execute(...args: TArgs): TResult {
        const key = JSON.stringify(args);
        const now = Date.now();
        const cached = this.cache.get(key);

        if (cached && (now - cached.timestamp < this.ttlMs)) {
            return cached.value;
        }

        const result = this.compute(...args);
        
        if (this.cache.size >= this.maxSize) {
            const oldestKey = this.cache.keys().next().value;
            if (oldestKey !== undefined) {
                this.cache.delete(oldestKey);
            }
        }

        this.cache.set(key, { value: result, timestamp: now });
        return result;
    }

    public clear(): void {
        this.cache.clear();
    }
}

export function optimizeExecution<TArgs extends unknown[], TResult>(
    fn: (...args: TArgs) => TResult,
    options?: CacheOptions
): (...args: TArgs) => TResult {
    const service = new MemoizedService(fn, options);
    return (...args: TArgs) => service.execute(...args);
}
