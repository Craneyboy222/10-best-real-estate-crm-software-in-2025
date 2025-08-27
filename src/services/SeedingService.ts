import { databaseService } from './DatabaseService';

class SeedingService {
  async seed(): Promise<void> {
    try {
      await databaseService.query(`INSERT INTO Users (username, password_hash, email) VALUES ('admin', 'hashedpassword', 'admin@example.com');`);
      console.log('Seeding completed successfully');
    } catch (err) {
      console.error('Seeding error', err);
    }
  }
}

export const seedingService = new SeedingService();