export interface PythonProcessConfig {
  executablePath: string;
  env?: Record<string, string>;
}

export const sanitizePath = (path: string): string => {
  return path.replace(/[\\/]+/g, '/').replace(/\s+/g, '_');
};

export const formatCommandArgs = (args: string[]): string => {
  return args.map((arg) => (arg.includes(' ') ? `"${arg}"` : arg)).join(' ');
};

export const isVirtualEnv = (path: string): boolean => {
  const normalized = path.toLowerCase();
  return normalized.includes('venv') || normalized.includes('.venv');
};

export const parsePythonVersion = (versionStr: string): { major: number; minor: number } => {
  const parts = versionStr.split('.').map(Number);
  return {
    major: parts[0] || 0,
    minor: parts[1] || 0,
  };
};

export const validateConfig = (config: PythonProcessConfig): boolean => {
  return typeof config.executablePath === 'string' && config.executablePath.length > 0;
};