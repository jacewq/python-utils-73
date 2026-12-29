/**
 * Utility functions for python-utils-73
 */

export interface ProcessResult {
  output: string;
  exitCode: number;
}

/**
 * Formats a python list string into a typed array
 */
export function parsePythonList(raw: string): string[] {
  if (!raw.startsWith('[') || !raw.endsWith(']')) {
    return [];
  }
  const inner = raw.slice(1, -1);
  return inner.split(',').map((item) => item.trim().replace(/['"]/g, ''));
}

/**
 * Escapes arguments for safe shell execution in python scripts
 */
export function escapePythonArg(arg: string): string {
  return JSON.stringify(arg);
}

/**
 * Validates that an object contains required keys for python processing
 */
export function validateConfig(config: Record<string, unknown>, keys: string[]): boolean {
  return keys.every((key) => Object.prototype.hasOwnProperty.call(config, key));
}

/**
 * Generates a standard status object for utility operations
 */
export function createResult(output: string, exitCode: number = 0): ProcessResult {
  return { output, exitCode };
}