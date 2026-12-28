import * as fs from 'fs';
import * as path from 'path';

interface LoggerConfig {
  logDir: string;
  maxSizeMb: number;
  maxFiles: number;
}

export const setupLogger = (config: LoggerConfig) => {
  if (!fs.existsSync(config.logDir)) {
    fs.mkdirSync(config.logDir, { recursive: true });
  }

  return (message: string) => {
    const logPath = path.join(config.logDir, 'app.log');
    const timestamp = new Date().toISOString();
    const entry = `[${timestamp}] ${message}\n`;

    if (fs.existsSync(logPath)) {
      const stats = fs.statSync(logPath);
      if (stats.size > config.maxSizeMb * 1024 * 1024) {
        for (let i = config.maxFiles - 1; i >= 0; i--) {
          const oldFile = i === 0 ? logPath : `${logPath}.${i}`;
          const newFile = `${logPath}.${i + 1}`;
          if (fs.existsSync(oldFile)) fs.renameSync(oldFile, newFile);
        }
      }
    }

    fs.appendFileSync(logPath, entry);
  };
};