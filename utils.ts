export interface ProcessInput {
  id: string;
  payload: Record<string, unknown>;
  timestamp: number;
}

/**
 * Validates the input structure before processing.
 * Ensures essential fields exist and types are correct.
 */
export function validateInput(data: unknown): data is ProcessInput {
  if (typeof data !== 'object' || data === null) return false;

  const input = data as Record<string, unknown>;

  return (
    typeof input.id === 'string' &&
    input.id.length > 0 &&
    typeof input.payload === 'object' &&
    input.payload !== null &&
    typeof input.timestamp === 'number' &&
    input.timestamp > 0
  );
}

/**
 * Main processing loop with input sanitization
 */
export function processBatch(inputs: unknown[]): void {
  for (const item of inputs) {
    if (!validateInput(item)) {
      console.error('Invalid input encountered, skipping item');
      continue;
    }

    try {
      console.log(`Processing entity: ${item.id}`);
    } catch (error) {
      console.error(`Execution failed for ${item.id}:`, error);
    }
  }
}