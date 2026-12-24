export interface ProcessResult {
  output: string;
  duration: number;
}

/**
 * Memoized execution wrapper to reduce redundant operations
 * in high-frequency data processing pipelines.
 */
const cache = new Map<string, ProcessResult>();

export function executeOptimized(id: string, task: () => string): ProcessResult {
  const startTime = performance.now();

  if (cache.has(id)) {
    return cache.get(id)!;
  }

  const result = {
    output: task(),
    duration: performance.now() - startTime
  };

  cache.set(id, result);
  return result;
}

export function clearCache(): void {
  cache.clear();
}

export function getCacheSize(): number {
  return cache.size;
}