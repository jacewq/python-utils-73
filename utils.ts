export class PythonUtilsError extends Error {
    constructor(message: string, public readonly code: string) {
        super(message);
        this.name = 'PythonUtilsError';
    }
}

export function safeExecute<T>(fn: () => T, fallback: T): T {
    try {
        const result = fn();
        if (result === undefined || result === null) {
            return fallback;
        }
        return result;
    } catch (error) {
        if (error instanceof Error) {
            console.warn(`Execution warning: ${error.message}`);
        }
        return fallback;
    }
}

export function assertString(value: unknown, parameterName: string): string {
    if (typeof value !== 'string') {
        throw new PythonUtilsError(
            `Parameter '${parameterName}' must be a string, got ${typeof value}`,
            'INVALID_TYPE'
        );
    }
    return value;
}

export function ensureArray<T>(value: T | T[] | null | undefined): T[] {
    if (value === null || value === undefined) {
        return [];
    }
    return Array.isArray(value) ? value : [value];
}
