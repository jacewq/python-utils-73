export interface AppConfig {
  maxRetries: number;
  timeoutMs: number;
  endpoint: string;
}

export const validateConfig = (config: unknown): AppConfig => {
  if (typeof config !== 'object' || config === null) {
    throw new Error('Configuration must be a valid object');
  }

  const c = config as Record<string, unknown>;

  if (typeof c.maxRetries !== 'number' || c.maxRetries < 0) {
    throw new Error('Invalid maxRetries: must be a positive integer');
  }

  if (typeof c.timeoutMs !== 'number' || c.timeoutMs <= 0) {
    throw new Error('Invalid timeoutMs: must be a positive duration');
  }

  if (typeof c.endpoint !== 'string' || c.endpoint.length === 0) {
    throw new Error('Invalid endpoint: must be a non-empty string');
  }

  return {
    maxRetries: c.maxRetries,
    timeoutMs: c.timeoutMs,
    endpoint: c.endpoint
  };
};

export const safeLoadConfig = (input: unknown): AppConfig | null => {
  try {
    return validateConfig(input);
  } catch (error) {
    console.error('Configuration validation failure:', error);
    return null;
  }
};