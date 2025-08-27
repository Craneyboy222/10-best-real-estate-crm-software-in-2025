import { databaseService } from './DatabaseService';
import { migrations } from '../lib/migrations';

class MigrationService {
  async migrate(): Promise<void> {
    try {
      for (const migration of migrations) {
        await databaseService.query(migration);
      }
      console.log('Migrations applied successfully');
    } catch (err) {
      console.error('Migration error', err);
    }
  }
}

export const migrationService = new MigrationService();