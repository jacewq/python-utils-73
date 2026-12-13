/**
 * Service layer cleanup and reorganization for python-utils-73.
 */

export interface ServiceConfig {
    readonly timeout: number;
    readonly retries: number;
    readonly debug: boolean;
}

export class BaseService {
    protected config: ServiceConfig;

    constructor(config: ServiceConfig) {
        this.config = config;
    }

    protected logOperation(message: string): void {
        if (this.config.debug) {
            console.log(`[ServiceDebug] ${message}`);
        }
    }
}

export class DataCleanupService extends BaseService {
    public async clean(data: Record<string, unknown>[]): Promise<Record<string, unknown>[]> {
        this.logOperation(`Starting cleanup of ${data.length} records`);
        
        return data.map(item => {
            const cleaned: Record<string, unknown> = {};
            for (const [key, value] of Object.entries(item)) {
                if (value !== null && value !== undefined) {
                    cleaned[key.trim()] = value;
                }
            }
            return cleaned;
        });
    }
}
