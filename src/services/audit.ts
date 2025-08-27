import fs from 'fs';
import path from 'path';

const logFilePath = path.join(__dirname, '../../logs/security.log');

export const logSecurityEvent = (event: string) => {
  const timestamp = new Date().toISOString();
  const log = `${timestamp} - ${event}\n`;
  fs.appendFile(logFilePath, log, err => {
    if (err) console.error('Failed to write to log file', err);
  });
};