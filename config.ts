import fs from 'fs';

interface AppConfig {
  port: number;
  debug: boolean;
  apiHost: string;
}

const DEFAULT_CONFIG: AppConfig = {
  port: 3000,
  debug: false,
  apiHost: 'localhost',
};

/**
 * Load and merge application configuration with defaults
 */
export function loadConfig(path?: string): AppConfig {
  if (!path || !fs.existsSync(path)) {
    return { ...DEFAULT_CONFIG };
  }

  try {
    const raw = fs.readFileSync(path, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<AppConfig>;
    
    return {
      ...DEFAULT_CONFIG,
      ...parsed,
    };
  } catch (error) {
    console.error('Failed to parse config file, using defaults', error);
    return { ...DEFAULT_CONFIG };
  }
}

/**
 * Type-safe interface for application configuration
 */
export type { AppConfig };