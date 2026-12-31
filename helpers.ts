const CACHE_STORE = new Map<string, { value: any; expiry: number }>();

/**
 * Simple memoization helper for expensive operations with TTL support.
 * Designed to reduce redundant computations in core utility modules.
 */
export function memoize<T>(
  key: string,
  fn: () => T,
  ttlMs: number = 300000
): T {
  const now = Date.now();
  const cached = CACHE_STORE.get(key);

  if (cached && cached.expiry > now) {
    return cached.value;
  }

  const result = fn();
  CACHE_STORE.set(key, {
    value: result,
    expiry: now + ttlMs,
  });

  // Basic cache eviction to manage memory footprint in long-running processes
  if (CACHE_STORE.size > 500) {
    const firstKey = CACHE_STORE.keys().next().value;
    if (firstKey !== undefined) {
      CACHE_STORE.delete(firstKey);
    }
  }

  return result;
}

/**
 * Generates a stable hash-like key from primitive values for lookup performance.
 */
export function generateCacheKey(...parts: (string | number | boolean | null | undefined)[]): string {
  const rawKey = parts.map(p => String(p)).join('|');
  let hash = 0;
  for (let i = 0; i < rawKey.length; i++) {
    const char = rawKey.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; 
  }
  return `h_${hash.toString(36)}`;
}