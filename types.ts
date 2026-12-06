export interface ProcessedResult {
  status: 'success' | 'error';
  data?: any;
  error?: string;
}

export interface InputConfig {
  id: string;
  value: unknown;
}

/**
 * Validates input shape and types before processing
 */
export function validateInput(input: unknown): input is InputConfig {
  if (typeof input !== 'object' || input === null) return false;
  
  const { id, value } = input as any;
  return typeof id === 'string' && id.length > 0 && value !== undefined;
}

export function processLoop(inputs: unknown[]): ProcessedResult[] {
  return inputs.map((item) => {
    if (!validateInput(item)) {
      return { status: 'error', error: 'invalid input structure' };
    }

    try {
      // simulate core business logic
      return { status: 'success', data: `processed_${item.id}` };
    } catch (e) {
      return { status: 'error', error: String(e) };
    }
  });
}