export interface ProcessingConfig {
    strictMode: boolean;
    maxRetries: number;
    timeoutMs: number;
}

export function validateInput(input: unknown): asserts input is Record<string, unknown> {
    if (input === null || typeof input !== 'object') {
        throw new TypeError('Input must be a valid non-null object');
    }
}

export function processMainLoop(items: unknown[], config: ProcessingConfig): void {
    if (!Array.isArray(items)) {
        throw new TypeError('Processing items must be an array');
    }

    if (config.maxRetries < 0) {
        throw new RangeError('Max retries cannot be negative');
    }

    for (const [index, item] of items.entries()) {
        try {
            validateInput(item);
            // Process item successfully
            console.debug(`Successfully processed item at index ${index}`);
        } catch (error) {
            if (config.strictMode) {
                throw new Error(`Processing failed at index ${index}: ${(error as Error).message}`);
            }
            console.warn(`Skipping invalid item at index ${index}`);
        }
    }
}
