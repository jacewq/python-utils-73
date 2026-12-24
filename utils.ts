interface InputData {
  id: number;
  payload: string;
  timestamp: number;
}

interface ProcessingResult {
  id: number;
  success: boolean;
  error?: string;
}

/**
 * Processes a batch of input data with robust validation.
 * Ensures each entry adheres to the schema before execution.
 */
export function processDataBatch(inputs: unknown[]): ProcessingResult[] {
  const results: ProcessingResult[] = [];

  for (const item of inputs) {
    // Validation check for non-object or null entries
    if (typeof item !== 'object' || item === null) {
      results.push({ id: -1, success: false, error: 'Invalid item format' });
      continue;
    }

    const data = item as Partial<InputData>;

    // Specific field validation logic to ensure data integrity
    const errors: string[] = [];
    if (typeof data.id !== 'number') {
      errors.push('missing numeric id');
    }
    if (typeof data.payload !== 'string' || data.payload.trim() === '') {
      errors.push('missing or empty payload string');
    }
    if (typeof data.timestamp !== 'number') {
      errors.push('invalid timestamp format');
    }

    if (errors.length > 0) {
      results.push({
        id: data.id ?? -1,
        success: false,
        error: `Validation failed: ${errors.join(', ')}`
      });
      continue;
    }

    // Proceed with processing logic for valid items
    try {
      const normalizedPayload = data.payload!.toLowerCase().trim();
      
      // Mock business logic: payload must meet length requirements
      if (normalizedPayload.length < 3) {
        throw new Error('payload too short after normalization');
      }

      results.push({
        id: data.id!,
        success: true
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      results.push({
        id: data.id!,
        success: false,
        error: `Processing error: ${message}`
      });
    }
  }

  return results;
}