import { query } from './database';

export const seedDatabase = async () => {
  try {
    await query(
      `INSERT INTO Users (username, password_hash, email) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING`,
      ['admin', 'hashedpassword', 'admin@example.com']
    );
    await query(
      `INSERT INTO CRMs (name, features, pricing, rating) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING`,
      ['SampleCRM', 'Sample features', 'Free', 4.5]
    );
    console.log('Seeding completed successfully');
  } catch (err) {
    console.error('Error seeding database', err);
    throw err;
  }
};