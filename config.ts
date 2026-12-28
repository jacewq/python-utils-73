export interface UtilityConfig {
  readonly prefix: string;
  readonly timeoutMs: number;
  readonly maxRetries: number;
  readonly debugMode: boolean;
}

export const DEFAULT_CONFIG: UtilityConfig = {
  readonly: true,
  prefix: 'py_util',
  timeoutMs: 5000,
  maxRetries: 3,
  debugMode: false
};

export function validateConfig(config: Partial<UtilityConfig>): UtilityConfig {
  return {
    prefix: config.prefix ?? DEFAULT_CONFIG.prefix,
    timeoutMs: config.timeoutMs ?? DEFAULT_CONFIG.timeoutMs,
    maxRetries: config.maxRetries ?? DEFAULT_CONFIG.maxRetries,
    debugMode: config.debugMode ?? DEFAULT_CONFIG.debugMode
  };
}