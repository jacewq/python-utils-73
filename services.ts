export interface PythonProcessResult {
  output: string;
  exitCode: number;
  error?: string;
}

/**
 * Executes a python script command in a synchronous child process.
 * @param command - The full command string to execute.
 * @param args - Array of string arguments for the python script.
 * @returns A promise resolving to the process output and status.
 */
export async function runPythonScript(command: string, args: string[]): Promise<PythonProcessResult> {
  const { exec } = require('child_process');

  return new Promise((resolve) => {
    const fullCommand = `${command} ${args.join(' ')}`;
    exec(fullCommand, (error: Error | null, stdout: string, stderr: string) => {
      resolve({
        output: stdout.trim(),
        exitCode: error ? (error as any).code || 1 : 0,
        error: stderr || undefined,
      });
    });
  });
}

/**
 * Formats python-style snake_case strings to camelCase for TS compatibility.
 * @param str - The snake_case string input.
 * @returns The converted camelCase string.
 */
export function formatPythonKey(str: string): string {
  return str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
}