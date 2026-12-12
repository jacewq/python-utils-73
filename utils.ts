import * as fs from 'fs';
import * as path from 'path';

export interface LoggerOptions {
    logDir: string;
    maxSizeMB: number;
    maxFiles: number;
}

export class RotatingLogger {
    private logFilePath: string;
    private maxSize: number;
    private maxFiles: number;

    constructor(options: LoggerOptions) {
        this.logFilePath = path.join(options.logDir, 'app.log');
        this.maxSize = options.maxSizeMB * 1024 * 1024;
        this.maxFiles = options.maxFiles;
        
        if (!fs.existsSync(options.logDir)) {
            fs.mkdirSync(options.logDir, { recursive: true });
        }
    }

    public log(message: string): void {
        const timestamp = new Date().toISOString();
        const logEntry = `[${timestamp}] ${message}\n`;
        
        this.rotateIfNeeded();
        fs.appendFileSync(this.logFilePath, logEntry, 'utf8');
    }

    private rotateIfNeeded(): void {
        if (!fs.existsSync(this.logFilePath)) {
            return;
        }

        const stats = fs.statSync(this.logFilePath);
        if (stats.size < this.maxSize) {
            return;
        }

        for (let i = this.maxFiles - 1; i >= 1; i--) {
            const current = `${this.logFilePath}.${i}`;
            const next = `${this.logFilePath}.${i + 1}`;
            if (fs.existsSync(current)) {
                if (i === this.maxFiles - 1) {
                    fs.unlinkSync(current);
                } else {
                    fs.renameSync(current, next);
                }
            }
        }

        fs.renameSync(this.logFilePath, `${this.logFilePath}.1`);
    }
}