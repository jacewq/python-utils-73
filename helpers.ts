import * as fs from 'fs';
import * as path from 'path';

export interface LoggerOptions {
    logDir: string;
    maxFileSize?: number; // in bytes
    maxFiles?: number;
}

export class FileLogger {
    private logFilePath: string;
    private maxFileSize: number;
    private maxFiles: number;

    constructor(options: LoggerOptions) {
        this.logFilePath = path.join(options.logDir, 'app.log');
        this.maxFileSize = options.maxFileSize || 5 * 1024 * 1024; // Default 5MB
        this.maxFiles = options.maxFiles || 3;
        this.ensureLogDir(options.logDir);
    }

    private ensureLogDir(dir: string): void {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
    }

    private rotateLogs(): void {
        for (let i = this.maxFiles - 1; i > 0; i--) {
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
        if (fs.existsSync(this.logFilePath)) {
            fs.renameSync(this.logFilePath, `${this.logFilePath}.1`);
        }
    }

    public log(message: string): void {
        const timestamp = new Date().toISOString();
        const formattedMessage = `[${timestamp}] ${message}\n`;

        if (fs.existsSync(this.logFilePath)) {
            const stats = fs.statSync(this.logFilePath);
            if (stats.size + Buffer.byteLength(formattedMessage) > this.maxFileSize) {
                this.rotateLogs();
            }
        }

        fs.appendFileSync(this.logFilePath, formattedMessage, 'utf8');
    }
}