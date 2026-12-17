export interface AppConfig {
  port: number;
  host: string;
  timeout: number;
  debug: boolean;
  env: 'development' | 'production' | 'test';
}

const DEFAULT_CONFIG: AppConfig = {
  port: 3000,
  host: 'localhost',
  timeout: 5000,
  debug: false,
  env: 'development',
};

/**
 * Merges user-provided options with standard application defaults.
 * Priority order: Environment Variables > User Overrides > Defaults.
 */
export function loadConfig(overrides: Partial<AppConfig> = {}): AppConfig {
  const env = (process.env.NODE_ENV as AppConfig['env']) || overrides.env || DEFAULT_CONFIG.env;

  return {
    ...DEFAULT_CONFIG,
    ...overrides,
    env,
    // Ensure environment variables take highest precedence for infrastructure settings
    port: process.env.PORT ? parseInt(process.env.PORT, 10) : (overrides.port ?? DEFAULT_CONFIG.port),
    host: process.env.HOST ?? overrides.host ?? DEFAULT_CONFIG.host,
    debug: process.env.DEBUG === 'true' ? true : (overrides.debug ?? DEFAULT_CONFIG.debug),
  };
}

/**
 * Simple validation for basic configuration integrity.
 * Returns true if the provided configuration is valid.
 */
export function isValidConfig(config: AppConfig): boolean {
  if (config.port < 0 || config.port > 65535) return false;
  if (config.timeout < 0) return false;
  if (!['development', 'production', 'test'].includes(config.env)) return false;
  return true;
}