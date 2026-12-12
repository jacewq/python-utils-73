interface ServiceResult<T> {
  data: T | null;
  error: Error | null;
}

export class PythonProcessService {
  private readonly timeout: number = 5000;

  async executeScript(path: string, args: string[]): Promise<ServiceResult<string>> {
    try {
      const response = await this.runCommand('python3', [path, ...args]);
      return { data: response, error: null };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err : new Error('Unknown error') };
    }
  }

  private runCommand(cmd: string, args: string[]): Promise<string> {
    return new Promise((resolve, reject) => {
      const { spawn } = require('child_process');
      const child = spawn(cmd, args);
      let output = '';

      child.stdout.on('data', (data: Buffer) => { output += data.toString(); });
      child.on('close', (code: number) => {
        if (code === 0) resolve(output);
        else reject(new Error(`Process exited with code ${code}`));
      });
      
      setTimeout(() => {
        child.kill();
        reject(new Error('Process timed out'));
      }, this.timeout);
    });
  }
}

export const pythonService = new PythonProcessService();