interface ProcessingInput {
    id: string;
    value: number;
    label: string;
}

interface ProcessResult {
    id: string;
    status: 'success' | 'error';
    message: string;
}

export class DataProcessingService {
    /**
     * Validates and processes a batch of raw inputs.
     * Each item undergoes strict type and range checking before processing.
     */
    public async processBatch(items: any[]): Promise<ProcessResult[]> {
        const results: ProcessResult[] = [];

        for (const item of items) {
            try {
                // Perform strict validation on the raw input item
                const validatedItem = this.validate(item);

                // Processing logic for validated items
                const calculatedValue = validatedItem.value * 1.05;
                const responseMessage = `Processed ${validatedItem.label}: result ${calculatedValue.toFixed(2)}`;

                results.push({
                    id: validatedItem.id,
                    status: 'success',
                    message: responseMessage
                });
            } catch (error) {
                // Capture validation errors without breaking the loop
                results.push({
                    id: (item && typeof item.id === 'string') ? item.id : 'unknown',
                    status: 'error',
                    message: error instanceof Error ? error.message : 'Validation failed'
                });
            }
        }

        return results;
    }

    private validate(item: any): ProcessingInput {
        if (!item || typeof item !== 'object') {
            throw new Error('Input item must be a valid object');
        }

        if (typeof item.id !== 'string' || !item.id.match(/^[a-z0-9-]+$/i)) {
            throw new Error('Item ID must be an alphanumeric string');
        }

        if (typeof item.value !== 'number' || item.value < 0) {
            throw new Error('Item value must be a non-negative number');
        }

        if (typeof item.label !== 'string' || item.label.trim().length === 0) {
            throw new Error('Item label cannot be empty');
        }

        return {
            id: item.id,
            value: item.value,
            label: item.label.trim()
        };
    }
}