import fs from 'fs';
import path from 'path';

interface Config {
  port: number;
  debug: boolean;
  host: string;
}

const DEFAULT_CONFIG: Config = {
  port: 3000,
  debug: false,
  host: 'localhost',
};

/**
 * Loads and merges configuration from a local json file
 */
export function loadConfig(configPath: string): Config {
  try {
    if (!fs.existsSync(configPath)) {
      return { ...DEFAULT_CONFIG };
    }

    const fileContent = fs.readFileSync(configPath, 'utf-8');
    const parsed = JSON.parse(fileContent);

    return {
      ...DEFAULT_CONFIG,
      ...parsed,
    };
  } catch (error) {
    console.error(`Configuration load failure at ${configPath}:`, error);
    return { ...DEFAULT_CONFIG };
  }
}

/**
 * Factory for creating configuration with absolute path resolution
 */
export const getAppConfig = (filename: string = 'config.json'): Config => {
  const fullPath = path.resolve(process.cwd(), filename);
  return loadConfig(fullPath);
};