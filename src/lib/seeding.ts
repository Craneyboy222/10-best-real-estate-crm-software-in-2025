import { seedDatabase } from '../utils/seeding';

export const runSeeding = async () => {
  try {
    await seedDatabase();
    console.log('Database seeded successfully');
  } catch (err) {
    console.error('Error running database seeding', err);
    throw err;
  }
};