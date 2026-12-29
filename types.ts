/**
 * Standardized error codes for Python-like utility operations.
 */
export type PythonErrorCode = 
  | 'VALUE_ERROR' 
  | 'INDEX_ERROR' 
  | 'KEY_ERROR' 
  | 'TYPE_ERROR' 
  | 'RANGE_ERROR';

/**
 * Represents a failed operation with detailed context.
 */
export interface OperationError {
  code: PythonErrorCode;
  message: string;
  timestamp: number;
  context?: Record<string, unknown>;
}

/**
 * Generic Result type for handling edge cases without throwing exceptions.
 * Mimics patterns found in modern functional extensions of TypeScript.
 */
export type Result<T, E = OperationError> =
  | { ok: true; value: T }
  | { ok: false; error: E };

/**
 * Factory for creating consistent error objects across the utility suite.
 */
export const createError = (
  code: PythonErrorCode,
  message: string,
  context?: Record<string, unknown>
): OperationError => ({
  code,
  message,
  timestamp: Date.now(),
  context,
});

/**
 * Type guard to check if an object is a valid OperationError.
 */
export function isOperationError(obj: any): obj is OperationError {
  return (
    obj &&
    typeof obj.code === 'string' &&
    typeof obj.message === 'string' &&
    typeof obj.timestamp === 'number'
  );
}

/**
 * Utility for mapping native JavaScript errors to Python-style error results.
 */
export function wrapError(err: unknown, defaultCode: PythonErrorCode = 'VALUE_ERROR'): OperationError {
  if (err instanceof Error) {
    return createError(defaultCode, err.message);
  }
  return createError('RANGE_ERROR', String(err));
}