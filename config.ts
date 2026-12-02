/**
 * Application configuration management for python-utils-73
 */

export interface AppConfig {
  readonly maxRetries: number;
  readonly timeoutMs: number;
  readonly environment: 'development' | 'production' | 'staging';
}

/**
 * Default application settings
 */
export const defaultConfig: AppConfig = {
  maxRetries: 3,
  timeoutMs: 5000,
  environment: 'development',
};

/**
 * Validates provided configuration object
 * @param config - The partial configuration to validate
 * @returns boolean indicating if config is valid
 */
export function isValidConfig(config: Partial<AppConfig>): boolean {
  if (config.maxRetries !== undefined && config.maxRetries < 0) {
    return false;
  }
  if (config.timeoutMs !== undefined && config.timeoutMs < 0) {
    return false;
  }
  return true;
}

/**
 * Merges user config with defaults
 * @param userConfig - Partial configuration overrides
 * @returns The complete merged configuration
 */
export function createConfig(userConfig: Partial<AppConfig>): AppConfig {
  return {
    ...defaultConfig,
    ...userConfig,
  };
}