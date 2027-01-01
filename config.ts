import * as fs from 'fs';
import * as path from 'path';

interface AppConfig {
  host: string;
  port: number;
  debug: boolean;
}

const DEFAULT_CONFIG: AppConfig = {
  host: 'localhost',
  port: 8080,
  debug: false,
};

/**
 * Loads configuration from a JSON file with fallback to defaults
 */
export function loadConfig(configPath: string): AppConfig {
  try {
    if (!fs.existsSync(configPath)) {
      return { ...DEFAULT_CONFIG };
    }

    const fileContent = fs.readFileSync(configPath, 'utf-8');
    const parsed: Partial<AppConfig> = JSON.parse(fileContent);

    return {
      ...DEFAULT_CONFIG,
      ...parsed,
    };
  } catch (error) {
    console.error('Failed to parse config, using defaults:', error);
    return { ...DEFAULT_CONFIG };
  }
}

/**
 * Merges runtime overrides with existing configuration
 */
export function createConfig(overrides: Partial<AppConfig>): AppConfig {
  return {
    ...DEFAULT_CONFIG,
    ...overrides,
  };
}