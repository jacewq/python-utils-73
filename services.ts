export interface PythonProcessResult {
  output: string;
  exitCode: number;
  error: string | null;
}

/**
 * Executes a python script command through a child process wrapper
 */
export async function executePythonScript(scriptPath: string, args: string[] = []): Promise<PythonProcessResult> {
  const { exec } = require('child_process');

  return new Promise((resolve) => {
    const command = `python3 ${scriptPath} ${args.join(' ')}`;
    
    exec(command, (error: Error | null, stdout: string, stderr: string) => {
      resolve({
        output: stdout,
        exitCode: error ? (error as any).code || 1 : 0,
        error: stderr || (error ? error.message : null),
      });
    });
  });
}

/**
 * Formats python-style snake_case keys to camelCase for typescript interfaces
 */
export function formatPythonResponse<T>(data: Record<string, any>): T {
  const result: any = {};
  for (const key in data) {
    const camelKey = key.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
    result[camelKey] = data[key];
  }
  return result as T;
}

/**
 * Validates the presence of required python environment variables
 */
export function validatePythonEnv(vars: string[]): boolean {
  return vars.every((v) => !!process.env[v]);
}