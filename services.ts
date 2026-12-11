interface ProcessInput {
  id: string;
  value: number;
}

/**
 * Validates processing inputs against business constraints
 */
function validateInput(input: any): input is ProcessInput {
  return (
    typeof input === 'object' &&
    typeof input.id === 'string' &&
    typeof input.value === 'number' &&
    input.value >= 0
  );
}

/**
 * Main processing loop with input sanitation
 */
export function processData(items: unknown[]): void {
  for (const item of items) {
    if (!validateInput(item)) {
      console.error('Invalid payload detected:', item);
      continue;
    }

    try {
      console.log(`Processing item ${item.id} with value ${item.value}`);
      // Simulation of business logic
    } catch (err) {
      console.error(`Error processing ${item.id}:`, err);
    }
  }
}