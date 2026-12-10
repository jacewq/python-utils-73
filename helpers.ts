import * as fs from 'fs';
import * as path from 'path';

interface LoggerConfig {
  logDir: string;
  maxSize: number;
  maxFiles: number;
}

export const setupLogger = (config: LoggerConfig) => {
  if (!fs.existsSync(config.logDir)) {
    fs.mkdirSync(config.logDir, { recursive: true });
  }

  const logPath = path.join(config.logDir, 'app.log');

  const rotateLogs = () => {
    if (fs.existsSync(logPath) && fs.statSync(logPath).size > config.maxSize) {
      for (let i = config.maxFiles - 1; i >= 0; i--) {
        const oldFile = i === 0 ? logPath : `${logPath}.${i}`;
        const newFile = `${logPath}.${i + 1}`;
        if (fs.existsSync(oldFile)) {
          if (i === config.maxFiles - 1) fs.unlinkSync(oldFile);
          else fs.renameSync(oldFile, newFile);
        }
      }
    }
  };

  return (message: string) => {
    rotateLogs();
    const timestamp = new Date().toISOString();
    const entry = `[${timestamp}] ${message}\n`;
    fs.appendFileSync(logPath, entry);
  };
};