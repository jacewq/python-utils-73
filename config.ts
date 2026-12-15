export interface AppConfig {
  port: number;
  host: string;
  debug: boolean;
  timeout: number;
  logLevel: 'debug' | 'info' | 'warn' | 'error';
}

const DEFAULT_CONFIG: AppConfig = {
  port: 8080,
  host: 'localhost',
  debug: false,
  timeout: 3000,
  logLevel: 'info',
};

/**
 * Merges user-provided overrides with system defaults.
 * Checks for environment variables as high-priority overrides.
 */
export function loadConfig(overrides: Partial<AppConfig> = {}): AppConfig {
  const config = { ...DEFAULT_CONFIG, ...overrides };

  // Check for Node.js process environment variables
  if (typeof process !== 'undefined' && process.env) {
    const { APP_PORT, APP_HOST, APP_DEBUG } = process.env;

    if (APP_PORT) {
      const parsedPort = parseInt(APP_PORT, 10);
      if (!isNaN(parsedPort)) config.port = parsedPort;
    }

    if (APP_HOST) {
      config.host = APP_HOST;
    }

    if (APP_DEBUG) {
      config.debug = APP_DEBUG.toLowerCase() === 'true';
    }
  }

  return config;
}

/**
 * Static application configuration instance exported for general use.
 */
export const appConfig = loadConfig();