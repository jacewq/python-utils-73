export interface AppConfig {
  host: string;
  port: number;
  timeout: number;
  debug: boolean;
  maxRetries: number;
  logger: {
    level: 'debug' | 'info' | 'warn' | 'error';
    prefix: string;
  };
}

export const DEFAULT_CONFIG: AppConfig = {
  host: '127.0.0.1',
  port: 8080,
  timeout: 5000,
  debug: false,
  maxRetries: 3,
  logger: {
    level: 'info',
    prefix: '[python-utils]',
  },
};

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

/**
 * Merges partial user configuration with default settings.
 * Supports nested object overrides for logger settings.
 */
export function loadConfig(userConfig?: DeepPartial<AppConfig>): AppConfig {
  if (!userConfig) {
    return { ...DEFAULT_CONFIG, logger: { ...DEFAULT_CONFIG.logger } };
  }

  const mergedConfig: AppConfig = {
    ...DEFAULT_CONFIG,
    ...userConfig,
    logger: {
      ...DEFAULT_CONFIG.logger,
      ...(userConfig.logger || {}),
    },
  };

  validateConfig(mergedConfig);
  return mergedConfig;
}

/**
 * Validates config field ranges and constraints.
 */
export function validateConfig(config: AppConfig): boolean {
  if (config.port <= 0 || config.port > 65535) {
    throw new Error(`Invalid port number: ${config.port}`);
  }
  if (config.timeout < 0) {
    throw new Error(`Invalid timeout value: ${config.timeout}`);
  }
  if (config.maxRetries < 0) {
    throw new Error(`Invalid maxRetries value: ${config.maxRetries}`);
  }
  return true;
}