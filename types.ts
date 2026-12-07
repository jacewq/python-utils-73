export interface PythonProcessResult {
  exitCode: number;
  stdout: string;
  stderr: string;
  durationMs: number;
}

export interface PythonExecutionOptions {
  timeoutMs?: number;
  cwd?: string;
  env?: Record<string, string>;
  maxBuffer?: number;
}

export interface ScriptMetadata {
  name: string;
  path: string;
  version: string;
  dependencies: string[];
}

export type LoggerCallback = (message: string, level: 'info' | 'error') => void;

export interface Config {
  pythonPath: string;
  defaultTimeout: number;
  strictMode: boolean;
  logger?: LoggerCallback;
}

export class PythonUtilsError extends Error {
  constructor(public message: string, public code?: string) {
    super(message);
    this.name = 'PythonUtilsError';
  }
}