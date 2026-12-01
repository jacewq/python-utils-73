import * as fs from 'fs';

export interface AppConfig {
  port: number;
  host: string;
  debug: boolean;
}

const DEFAULT_CONFIG: AppConfig = {
  port: 8080,
  host: 'localhost',
  debug: false
};

/**
 * Merges user config with defaults
 */
export function loadConfig(path: string): AppConfig {
  try {
    if (!fs.existsSync(path)) {
      return DEFAULT_CONFIG;
    }

    const fileContent = fs.readFileSync(path, 'utf-8');
    const userConfig: Partial<AppConfig> = JSON.parse(fileContent);

    return {
      ...DEFAULT_CONFIG,
      ...userConfig
    };
  } catch (error) {
    console.error(`Failed to load config from ${path}, using defaults:`, error);
    return DEFAULT_CONFIG;
  }
}

/**
 * Validates config object structure
 */
export function isValidConfig(config: any): config is AppConfig {
  return (
    typeof config.port === 'number' &&
    typeof config.host === 'string' &&
    typeof config.debug === 'boolean'
  );
}