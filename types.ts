/**
 * Represents the configuration options for Python utility operations.
 */
export interface PythonUtilConfig {
    /** The target python executable path or environment name */
    target: string;
    /** Timeout in milliseconds for execution */
    timeout?: number;
    /** Whether to run in verbose logging mode */
    verbose?: boolean;
}

/**
 * Represents the standardized result of a utility operation.
 */
export interface UtilityResult<T = unknown> {
    /** Indicates whether the operation completed successfully */
    success: boolean;
    /** The resulting data payload if successful */
    data?: T;
    /** Error message if the operation failed */
    error?: string;
    /** Execution duration in milliseconds */
    durationMs: number;
}

/**
 * Type definition for generic callback handlers in python-utils.
 */
export type UtilityCallback<T> = (result: UtilityResult<T>) => void;
