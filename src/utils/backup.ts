import { exec } from 'child_process';

export const backupDatabase = (backupPath: string) => {
  const command = `pg_dump ${process.env.DATABASE_URL} --file=${backupPath}`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error('Error during database backup', error);
      return;
    }
    if (stderr) {
      console.error('Backup stderr', stderr);
      return;
    }
    console.log('Database backup completed', stdout);
  });
};