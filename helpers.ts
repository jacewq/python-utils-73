/**
 * Utility functions for data transformation and validation
 * within the python-utils-73 ecosystem.
 */

export interface DataEntry {
  id: string | number;
  value: unknown;
  timestamp: number;
}

/**
 * sanitizes and normalizes input data for consistent processing
 */
export function normalizeData(input: unknown[]): DataEntry[] {
  return input
    .filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null)
    .map((item) => ({
      id: (item.id as string | number) || Date.now(),
      value: item.value ?? null,
      timestamp: typeof item.timestamp === 'number' ? item.timestamp : Date.now(),
    }));
}

/**
 * groups data entries by a specific key
 */
export function groupBy<T>(array: T[], key: keyof T): Record<string, T[]> {
  return array.reduce((acc, current) => {
    const groupKey = String(current[key]);
    if (!acc[groupKey]) {
      acc[groupKey] = [];
    }
    acc[groupKey].push(current);
    return acc;
  }, {} as Record<string, T[]>);
}

/**
 * validates deep object properties existence
 */
export function hasPath(obj: Record<string, any>, path: string[]): boolean {
  return path.reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj) !== undefined;
}