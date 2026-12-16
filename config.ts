export interface ConfigOptions {
  [key: string]: unknown;
}

export function loadConfig<T extends ConfigOptions>(
  userConfig: Partial<T>,
  defaults: T
): T {
  const result: ConfigOptions = { ...defaults };

  for (const [key, value] of Object.entries(userConfig)) {
    if (value !== undefined) {
      if (
        value &&
        typeof value === 'object' &&
        !Array.isArray(value) &&
        key in defaults &&
        defaults[key] &&
        typeof defaults[key] === 'object' &&
        !Array.isArray(defaults[key])
      ) {
        result[key] = loadConfig(
          value as Partial<ConfigOptions>,
          defaults[key] as ConfigOptions
        );
      } else {
        result[key] = value;
      }
    }
  }

  return result as T;
}

export function getEnvConfig<T extends ConfigOptions>(
  prefix: string,
  defaults: T
): T {
  const envConfig: Partial<T> = {};
  
  for (const key of Object.keys(defaults)) {
    const envKey = `${prefix}_${key}`.toUpperCase();
    const envValue = process.env[envKey];
    
    if (envValue !== undefined) {
      try {
        (envConfig as ConfigOptions)[key] = JSON.parse(envValue);
      } catch {
        (envConfig as ConfigOptions)[key] = envValue;
      }
    }
  }

  return loadConfig(envConfig, defaults);
}