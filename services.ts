import * as fs from 'fs';
import * as path from 'path';

export interface LoggerConfig {
    logDir: string;
    maxFileSizeMb: number;
    maxFiles: number;
}

export class FileLogger {
    private logFilePath: string;
    private maxBytes: number;
    private maxFiles: number;

    constructor(config: LoggerConfig) {
        this.maxBytes = config.maxFileSizeMb * 1024 * 1024;
        this.maxFiles = config.maxFiles;
        
        if (!fs.existsSync(config.logDir)) {
            fs.mkdirSync(config.logDir, { recursive: true });
        }
        this.logFilePath = path.join(config.logDir, 'app.log');
    }

    public log(message: string): void {
        const timestamp = new Date().toISOString();
        const formattedMessage = `[${timestamp}] ${message}\n`;
        
        this.rotateIfNeeded(Buffer.byteLength(formattedMessage, 'utf-8'));
        fs.appendFileSync(this.logFilePath, formattedMessage, 'utf-8');
    }

    private rotateIfNeeded(incomingBytes: number): void {
        if (!fs.existsSync(this.logFilePath)) {
            return;
        }

        const stats = fs.statSync(this.logFilePath);
        if (stats.size + incomingBytes > this.maxBytes) {
            for (let i = this.maxFiles - 1; i >= 1; i--) {
                const currentFile = `${this.logFilePath}.${i}`;
                const nextFile = `${this.logFilePath}.${i + 1}`;
                if (fs.existsSync(currentFile)) {
                    if (i === this.maxFiles - 1) {
                        fs.unlinkSync(currentFile);
                    } else {
                        fs.renameSync(currentFile, nextFile);
                    }
                }
            }
            fs.renameSync(this.logFilePath, `${this.logFilePath}.1`);
        }
    }
}
