import { exec } from 'child_process';

class BackupService {
  createBackup(): Promise<void> {
    return new Promise((resolve, reject) => {
      exec('pg_dump mydatabase > backup.sql', (err) => {
        if (err) {
          console.error('Backup error', err);
          reject(err);
        } else {
          console.log('Backup created successfully');
          resolve();
        }
      });
    });
  }
}

export const backupService = new BackupService();