/**
 * Represents a utility operation result structure.
 */
export interface UtilityResult<T> {
    /** Indicates whether the operation was successful */
    success: boolean;
    /** The resulting data payload if successful */
    data?: T;
    /** Error message if the operation failed */
    error?: string;
    /** Timestamp of when the operation completed */
    timestamp: number;
}

/**
 * Configuration options for utility functions.
 */
export interface UtilityConfig {
    /** Maximum number of retry attempts */
    retries?: number;
    /** Timeout duration in milliseconds */
    timeout?: number;
    /** Enable verbose logging */
    verbose?: boolean;
}

/**
 * Generic mapping type for key-value transformations.
 */
export type TransformMap<K extends string | number, V> = Record<K, V>;

/**
 * Type guard to check if a result contains data.
 */
export function hasData<T>(result: UtilityResult<T>): result is UtilityResult<T> & { data: T } {
    return result.success && result.data !== undefined;
}
