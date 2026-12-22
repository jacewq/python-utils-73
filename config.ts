import { readFileSync } from 'fs';

export interface AppConfig {
  port: number;
  debug: boolean;
  timeout: number;
}

const DEFAULT_CONFIG: AppConfig = {
  port: 3000,
  debug: false,
  timeout: 5000,
};

/**
 * loads configuration from a local json file
 * merges with default values if keys are missing
 */
export function loadConfig(path?: string): AppConfig {
  try {
    if (!path) return { ...DEFAULT_CONFIG };

    const fileContent = readFileSync(path, 'utf-8');
    const parsed: Partial<AppConfig> = JSON.parse(fileContent);

    return {
      ...DEFAULT_CONFIG,
      ...parsed,
    };
  } catch (error) {
    console.error(`failed to load config at ${path}, using defaults`);
    return { ...DEFAULT_CONFIG };
  }
}

export const config = loadConfig(process.env.CONFIG_PATH);