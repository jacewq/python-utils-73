export interface ProcessingConfig {
  maxRetries: number;
  timeoutMs: number;
}

export interface InputData {
  id: string;
  payload: unknown;
}

/**
 * Validates input structure for processing loop
 */
export function validateInput(data: unknown): data is InputData {
  if (typeof data !== 'object' || data === null) {
    return false;
  }

  const { id, payload } = data as Record<string, unknown>;

  return (
    typeof id === 'string' &&
    id.length > 0 &&
    payload !== undefined
  );
}

/**
 * Core processing loop with validation
 */
export function processBatch(items: unknown[]): void {
  for (const item of items) {
    if (!validateInput(item)) {
      console.error('Invalid input encountered, skipping item:', item);
      continue;
    }

    try {
      console.log(`Processing item: ${item.id}`);
      // Processing logic goes here
    } catch (err) {
      console.error(`Failed to process ${item.id}:`, err);
    }
  }
}