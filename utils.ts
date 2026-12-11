export interface PythonProcessResult {
  exitCode: number;
  stdout: string;
  stderr: string;
}

/**
 * Cleans up temporary artifacts from python execution
 */
export const cleanupTemporaryFiles = (filePaths: string[]): void => {
  const fs = require('fs');
  filePaths.forEach((path) => {
    if (fs.existsSync(path)) {
      fs.unlinkSync(path);
    }
  });
};

/**
 * Formats python execution results into a consistent object
 */
export const formatExecutionResult = (
  code: number,
  out: Buffer | string,
  err: Buffer | string
): PythonProcessResult => ({
  exitCode: code,
  stdout: out.toString(),
  stderr: err.toString(),
});

/**
 * Validates that the provided path contains a valid python script
 */
export const isValidPythonFile = (path: string): boolean => {
  return path.endsWith('.py');
};

/**
 * Centralized logger for python utility operations
 */
export const logOperation = (msg: string): void => {
  const timestamp = new Date().toISOString();
  console.log(`[python-utils-73][${timestamp}] ${msg}`);
};