export interface ConfigOptions {
    [key: string]: any;
}

export function loadConfig(userConfig: ConfigOptions, defaultConfig: ConfigOptions): ConfigOptions {
    const result: ConfigOptions = { ...defaultConfig };

    for (const key of Object.keys(userConfig)) {
        if (userConfig[key] !== undefined) {
            if (
                userConfig[key] &&
                typeof userConfig[key] === 'object' &&
                !Array.isArray(userConfig[key]) &&
                result[key] &&
                typeof result[key] === 'object' &&
                !Array.isArray(result[key])
            ) {
                result[key] = loadConfig(userConfig[key], result[key]);
            } else {
                result[key] = userConfig[key];
            }
        }
    }

    return result;
}

export function validateConfig<T extends ConfigOptions>(config: T, requiredKeys: (keyof T)[]): boolean {
    for (const key of requiredKeys) {
        if (config[key] === undefined || config[key] === null) {
            return false;
        }
    }
    return true;
}