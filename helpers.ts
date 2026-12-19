export interface ProcessingConfig {
    strictMode: boolean;
    maxRetries: number;
    timeoutMs: number;
}

export function validateInput(input: unknown): asserts input is Record<string, unknown> {
    if (input === null || typeof input !== 'object') {
        throw new TypeError('Input must be a valid non-null object');
    }
    
    const record = input as Record<string, unknown>;
    if (typeof record['id'] !== 'string' || record['id'].trim() === '') {
        throw new Error('Input missing required valid string property: id');
    }
}

export function sanitizePayload<T extends Record<string, unknown>>(data: T): T {
    validateInput(data);
    
    const cleaned = { ...data };
    for (const [key, value] of Object.entries(cleaned)) {
        if (typeof value === 'string') {
            cleaned[key as keyof T] = value.trim() as T[keyof T];
        }
    }
    
    return cleaned;
}

export function processBatch(items: unknown[]): Record<string, unknown>[] {
    const results: Record<string, unknown>[] = [];
    
    for (const item of items) {
        try {
            validateInput(item);
            results.push(sanitizePayload(item));
        } catch (error) {
            if (error instanceof Error) {
                console.warn(`Skipping invalid item: ${error.message}`);
            } else {
                console.warn('Skipping invalid item due to unknown error');
            }
        }
    }
    
    return results;
}