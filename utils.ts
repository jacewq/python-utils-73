/**
 * Utility functions for data transformation and validation
 */

export type DataRecord = Record<string, unknown>;

/**
 * Safely extracts a nested property from an object using a dot-notation string
 */
export function getNestedValue(obj: DataRecord, path: string): unknown {
  return path.split('.').reduce((acc: any, key: string) => {
    return acc && typeof acc === 'object' ? acc[key] : undefined;
  }, obj);
}

/**
 * Removes null or undefined values from an object
 */
export function cleanObject<T extends DataRecord>(obj: T): Partial<T> {
  const result: DataRecord = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value !== null && value !== undefined) {
      result[key] = value;
    }
  }
  return result as Partial<T>;
}

/**
 * Converts a list of records into a map by a specified key
 */
export function indexBy<T extends DataRecord>(data: T[], key: keyof T): Map<string | number, T> {
  const map = new Map<string | number, T>();
  for (const item of data) {
    const keyValue = item[key];
    if (typeof keyValue === 'string' || typeof keyValue === 'number') {
      map.set(keyValue, item);
    }
  }
  return map;
}