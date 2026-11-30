import fs from 'fs';

export interface AppConfig {
  port: number;
  debug: boolean;
  apiHost: string;
}

const DEFAULT_CONFIG: AppConfig = {
  port: 3000,
  debug: false,
  apiHost: 'localhost'
};

/**
 * Merges user file configuration with hardcoded defaults
 */
export function loadConfig(path?: string): AppConfig {
  let userConfig: Partial<AppConfig> = {};

  if (path && fs.existsSync(path)) {
    try {
      const fileContent = fs.readFileSync(path, 'utf-8');
      userConfig = JSON.parse(fileContent);
    } catch (error) {
      console.error('Failed to parse config file, using defaults');
    }
  }

  return {
    ...DEFAULT_CONFIG,
    ...userConfig
  };
}

export const config = loadConfig(process.env.CONFIG_PATH);