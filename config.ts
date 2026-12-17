export interface ProcessingConfig {
  batchSize: number;
  maxRetries: number;
  inputSchema: Record<string, string>;
}

/**
 * Validates the input data against the configured schema.
 * Ensures all required fields are present and correctly typed.
 */
export function validateInput(
  input: Record<string, unknown>,
  schema: Record<string, string>
): boolean {
  for (const [key, type] of Object.entries(schema)) {
    if (!(key in input)) {
      console.error(`Validation error: Missing key '${key}'`);
      return false;
    }

    if (typeof input[key] !== type) {
      console.error(`Validation error: Key '${key}' expected ${type}, got ${typeof input[key]}`);
      return false;
    }
  }
  return true;
}

export const DEFAULT_CONFIG: ProcessingConfig = {
  batchSize: 100,
  maxRetries: 3,
  inputSchema: {
    id: 'number',
    data: 'string',
    timestamp: 'number'
  }
};