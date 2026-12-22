export class MemoizationCache<K, V> {
    private cache = new Map<K, { value: V; expiry: number }>();
    private maxSize: number;
    private defaultTtl: number;

    constructor(maxSize: number = 1000, defaultTtlMs: number = 60000) {
        this.maxSize = maxSize;
        this.defaultTtl = defaultTtlMs;
    }

    public get(key: K): V | undefined {
        const item = this.cache.get(key);
        if (!item) return undefined;
        
        if (Date.now() > item.expiry) {
            this.cache.delete(key);
            return undefined;
        }
        
        return item.value;
    }

    public set(key: K, value: V, ttlMs?: number): void {
        if (this.cache.size >= this.maxSize) {
            const oldestKey = this.cache.keys().next().value;
            if (oldestKey !== undefined) {
                this.cache.delete(oldestKey);
            }
        }

        const ttl = ttlMs ?? this.defaultTtl;
        const expiry = Date.now() + ttl;
        this.cache.set(key, { value, expiry });
    }

    public clear(): void {
        this.cache.clear();
    }
}

export function memoize<Args extends unknown[], Result>(
    fn: (...args: Args) => Result,
    cache: MemoizationCache<string, Result> = new MemoizationCache()
): (...args: Args) => Result {
    return (...args: Args): Result => {
        const key = JSON.stringify(args);
        const cachedResult = cache.get(key);
        
        if (cachedResult !== undefined) {
            return cachedResult;
        }

        const result = fn(...args);
        cache.set(key, result);
        return result;
    };
}