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
 * Loads configuration from a JSON file, falling back to defaults
 * if the file is missing or contains invalid syntax.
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
    console.error(`Failed to load config at ${configPath}, using defaults:`, error);
    return { ...DEFAULT_CONFIG };
  }
}

/**
 * Resolves configuration path relative to the process directory
 */
export const getResolvedConfigPath = (fileName: string): string => {
  return path.resolve(process.cwd(), fileName);
};