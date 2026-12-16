export interface AppConfig {
  maxRetries: number;
  timeoutMs: number;
  debugMode: boolean;
}

export const DEFAULT_CONFIG: AppConfig = {
  maxRetries: 3,
  timeoutMs: 5000,
  debugMode: process.env.NODE_ENV !== 'production',
};

/**
 * Configuration validator for python-utils-73
 */
export function validateConfig(config: Partial<AppConfig>): AppConfig {
  return {
    maxRetries: config.maxRetries ?? DEFAULT_CONFIG.maxRetries,
    timeoutMs: config.timeoutMs ?? DEFAULT_CONFIG.timeoutMs,
    debugMode: config.debugMode ?? DEFAULT_CONFIG.debugMode,
  };
}

export const getConfig = (): AppConfig => {
  return validateConfig({
    maxRetries: Number(process.env.MAX_RETRIES),
    timeoutMs: Number(process.env.TIMEOUT_MS),
  });
};