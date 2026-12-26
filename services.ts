/**
 * Memoization service for caching expensive asynchronous computations
 */
export class MemoizationService {
  private cache: Map<string, { value: any; expiry: number }> = new Map();
  private readonly MAX_CACHE_SIZE = 500;

  /**
   * Retrieves a value from cache or executes the provider function
   * @param key Unique identifier for the operation
   * @param provider Async function returning the data
   * @param ttl Time-to-live in milliseconds (defaults to 5 minutes)
   */
  async getOrSet<T>(
    key: string,
    provider: () => Promise<T>,
    ttl: number = 300000
  ): Promise<T> {
    const now = Date.now();
    const entry = this.cache.get(key);

    if (entry && entry.expiry > now) {
      return entry.value as T;
    }

    const result = await provider();

    // Prevent memory leaks by capping cache size if limit reached
    if (this.cache.size >= this.MAX_CACHE_SIZE) {
      this.evict();
    }

    this.cache.set(key, {
      value: result,
      expiry: now + ttl
    });

    return result;
  }

  private evict(): void {
    const now = Date.now();
    const expiredKeys: string[] = [];

    for (const [key, entry] of this.cache.entries()) {
      if (entry.expiry <= now) {
        expiredKeys.push(key);
      }
    }

    if (expiredKeys.length > 0) {
      expiredKeys.forEach(k => this.cache.delete(k));
    } else {
      // Basic FIFO fallback if nothing is expired
      const firstKey = this.cache.keys().next().value;
      if (firstKey) this.cache.delete(firstKey);
    }
  }

  invalidate(key: string): void {
    this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }
}

export const coreCache = new MemoizationService();