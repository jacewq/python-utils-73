export interface PythonProcessResult {
  exitCode: number;
  stdout: string;
  stderr: string;
  durationMs: number;
}

export interface ExecutionOptions {
  timeout?: number;
  cwd?: string;
  env?: Record<string, string>;
}

export type LoggerFunction = (message: string, meta?: any) => void;

export interface UtilityConfig {
  pythonPath: string;
  defaultTimeout: number;
  verbose: boolean;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export const DEFAULT_CONFIG: UtilityConfig = {
  pythonPath: '/usr/bin/python3',
  defaultTimeout: 30000,
  verbose: false
};