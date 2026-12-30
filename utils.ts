/**
 * Safely retrieves a value from a nested object based on a path.
 * Returns a default value if the path does not exist or an error occurs.
 */
export function getDeepValue<T>(
  obj: Record<string, any>,
  path: string,
  defaultValue: T
): T {
  if (!obj || typeof obj !== 'object' || !path) return defaultValue;

  try {
    const parts = path.split('.');
    let current: any = obj;

    for (const part of parts) {
      if (current === null || typeof current !== 'object' || !(part in current)) {
        return defaultValue;
      }
      current = current[part];
    }

    return current === undefined ? defaultValue : (current as T);
  } catch (err) {
    // Catch unexpected access errors on non-traversable types
    return defaultValue;
  }
}

/**
 * Performs division and returns a fallback value instead of Infinity or NaN
 * when the divisor is zero or inputs are invalid numbers.
 */
export function safeDivide(numerator: number, denominator: number, fallback: number = 0): number {
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator === 0) {
    return fallback;
  }
  return numerator / denominator;
}

/**
 * Splits an array into smaller chunks of specified size.
 * Handles null arrays and invalid chunk sizes gracefully.
 */
export function chunkArray<T>(arr: T[] | null | undefined, size: number): T[][] {
  if (!arr || !Array.isArray(arr) || arr.length === 0) {
    return [];
  }

  // Prevent infinite loops or negative step errors
  const validSize = Math.max(1, Math.floor(size));
  const result: T[][] = [];

  for (let i = 0; i < arr.length; i += validSize) {
    result.push(arr.slice(i, i + validSize));
  }

  return result;
}