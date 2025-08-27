import schedule from 'node-schedule';
import { exec } from 'child_process';
import logger from '../utils/logger';

export class BackupService {
  constructor() {
    this.scheduleBackup();
  }

  private scheduleBackup() {
    schedule.scheduleJob('0 0 * * *', () => { // Every day at midnight
      this.performBackup();
    });
  }

  private performBackup() {
    exec('pg_dump mydatabase > backup.sql', (error, stdout, stderr) => {
      if (error) {
        logger.error('Backup error', error);
        return;
      }
      logger.info('Backup completed successfully');
    });
  }
}