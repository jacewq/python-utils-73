export class PythonUtilsError extends Error {
    constructor(message: string, public readonly code: string, public readonly details?: unknown) {
        super(message);
        this.name = 'PythonUtilsError';
        Object.setPrototypeOf(this, PythonUtilsError.prototype);
    }
}

export function safeExecution<T>(fn: () => T, fallback: T): T {
    try {
        return fn();
    } catch (error) {
        if (error instanceof PythonUtilsError) {
            console.error(`[${error.code}] Python utils error: ${error.message}`, error.details);
        } else if (error instanceof Error) {
            console.error(`Unexpected error: ${error.message}`);
        } else {
            console.error('An unknown error occurred during execution', error);
        }
        return fallback;
    }
}

export async function safeAsyncExecution<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
    try {
        return await fn();
    } catch (error) {
        if (error instanceof PythonUtilsError) {
            console.error(`[${error.code}] Async Python utils error: ${error.message}`, error.details);
        } else if (error instanceof Error) {
            console.error(`Unexpected async error: ${error.message}`);
        } else {
            console.error('An unknown async error occurred', error);
        }
        return fallback;
    }
}

export function ensureDefined<T>(value: T | null | undefined, message: string): T {
    if (value === null || value === undefined) {
        throw new PythonUtilsError(message, 'ERR_UNDEFINED_VALUE', { value });
    }
    return value;
}