import * as fs from 'fs';
import * as path from 'path';

export interface LoggerOptions {
    logDir: string;
    maxFileSizeMB: number;
    maxFiles: number;
}

export class SimpleLogger {
    private logFilePath: string;
    private maxBytes: number;
    private maxFiles: number;

    constructor(options: LoggerOptions) {
        this.logFilePath = path.join(options.logDir, 'app.log');
        this.maxBytes = options.maxFileSizeMB * 1024 * 1024;
        this.maxFiles = options.maxFiles;
        this.ensureLogDirectory(options.logDir);
    }

    private ensureLogDirectory(dir: string): void {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
    }

    private rotateLogs(): void {
        if (!fs.existsSync(this.logFilePath)) return;

        const stats = fs.statSync(this.logFilePath);
        if (stats.size < this.maxBytes) return;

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

    public log(message: string): void {
        this.rotateLogs();
        const timestamp = new Date().toISOString();
        const formattedMessage = `[${timestamp}] ${message}\n`;
        fs.appendFileSync(this.logFilePath, formattedMessage, { encoding: 'utf8' });
    }
}