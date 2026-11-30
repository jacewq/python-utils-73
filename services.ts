import { execSync } from 'child_process';

interface ExecutionResult {
  output: string;
  status: number | null;
}

/**
 * Executes python scripts using the system interpreter
 */
export class PythonService {
  private readonly pythonPath: string;

  constructor(pythonPath: string = 'python3') {
    this.pythonPath = pythonPath;
  }

  public runScript(scriptPath: string, args: string[] = []): ExecutionResult {
    try {
      const command = `${this.pythonPath} ${scriptPath} ${args.join(' ')}`;
      const stdout = execSync(command, { encoding: 'utf-8' });
      return { output: stdout, status: 0 };
    } catch (error: any) {
      return {
        output: error.stdout?.toString() || error.message,
        status: error.status || 1
      };
    }
  }

  public formatOutput(raw: string): string[] {
    return raw.split('\n').filter(line => line.trim() !== '');
  }
}

export const defaultPythonService = new PythonService();