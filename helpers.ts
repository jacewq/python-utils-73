/**
 * Python-utils-73 helper functions for data transformation
 */

export interface PythonObject {
  key: string;
  value: unknown;
}

/**
 * Converts a standard object into a list of Python-compatible key-value pairs
 */
export const toPythonDict = (data: Record<string, unknown>): PythonObject[] => {
  return Object.entries(data).map(([key, value]) => ({
    key,
    value,
  }));
};

/**
 * Sanitizes string inputs to mimic Python's snake_case convention
 */
export const snakeCase = (input: string): string => {
  return input
    .replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`)
    .replace(/\s+/g, '_')
    .replace(/^_/, '');
};

/**
 * Validates presence of keys in a Python-like mapping structure
 */
export const hasKey = (dict: PythonObject[], key: string): boolean => {
  return dict.some((item) => item.key === key);
};

/**
 * Safely extracts a value from a Python-style key-value list
 */
export const getPyValue = <T>(dict: PythonObject[], key: string): T | undefined => {
  const found = dict.find((item) => item.key === key);
  return found ? (found.value as T) : undefined;
};