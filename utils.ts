export interface InputData {
  id: string;
  value: number;
  metadata?: Record<string, unknown>;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * Validates incoming data objects against required schema constraints.
 */
export function validateInput(data: Partial<InputData>): ValidationResult {
  const errors: string[] = [];

  if (!data.id || typeof data.id !== 'string' || data.id.trim() === '') {
    errors.push('id must be a non-empty string');
  }

  if (typeof data.value !== 'number' || isNaN(data.value)) {
    errors.push('value must be a valid number');
  }

  if (data.value !== undefined && data.value < 0) {
    errors.push('value cannot be negative');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Executes the main processing loop with strict input validation checks.
 */
export function processDataItems(items: unknown[]): InputData[] {
  const validatedItems: InputData[] = [];

  for (const rawItem of items) {
    if (!rawItem || typeof rawItem !== 'object') {
      console.error('Skipping non-object input item');
      continue;
    }

    const data = rawItem as Partial<InputData>;
    const validation = validateInput(data);

    if (validation.isValid) {
      // Type assertion is safe here after manual validation logic
      validatedItems.push(data as InputData);
    } else {
      console.error(`Validation failed for item: ${validation.errors.join('; ')}`);
    }
  }

  return validatedItems;
}