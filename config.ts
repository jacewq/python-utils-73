interface AppConfig {
  port: number;
  host: string;
  debug: boolean;
}

const DEFAULT_CONFIG: AppConfig = {
  port: 8080,
  host: 'localhost',
  debug: false,
};

/**
 * Merges user-provided overrides with application defaults
 */
export function loadConfig(overrides: Partial<AppConfig> = {}): AppConfig {
  return {
    ...DEFAULT_CONFIG,
    ...overrides,
  };
}

/**
 * Validation helper for runtime config checks
 */
export function validateConfig(config: AppConfig): boolean {
  return typeof config.port === 'number' && config.port > 0;
}