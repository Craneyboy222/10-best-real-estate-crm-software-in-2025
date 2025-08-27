/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'daily', 'weekly', 'monthly'
  time: '02:00', // Backup time in HH:MM format
  retentionPeriod: 30, // Number of days to keep backups
  storageLocation: 's3://enterprise-app-backups/', // S3 bucket or any other storage location
  encryption: true, // Enable encryption for backups
  notificationEmail: 'admin@enterpriseapp.com' // Email to notify upon backup completion
};