export interface ProcessingConfig {
  strict: boolean;
  maxRetries: number;
  timeoutMs: number;
}

export function validateInput(input: unknown): asserts input is Record<string, unknown> {
  if (input === null || typeof input !== 'object') {
    throw new TypeError('Input must be a valid non-null object');
  }
}

export function processMainLoop(items: unknown[], config: ProcessingConfig): void {
  if (config.maxRetries < 0) {
    throw new RangeError('Max retries cannot be negative');
  }

  for (const item of items) {
    validateInput(item);
    
    if (typeof item['id'] !== 'string') {
      if (config.strict) {
        throw new Error('Strict mode: Item missing valid string id');
      }
      continue;
    }

    // Execute main processing step for validated item
    console.log(`Processing item: ${item['id']}`);
  }
}