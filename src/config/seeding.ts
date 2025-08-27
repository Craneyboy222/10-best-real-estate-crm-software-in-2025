/* Seeding configuration */

import { User, CRM, Review } from '../models';

export const seedDatabase = async () => {
  await User.bulkCreate([
    { username: 'john_doe', password_hash: hashPassword('password123'), email: 'john@example.com' },
    { username: 'jane_doe', password_hash: hashPassword('password123'), email: 'jane@example.com' }
  ]);

  await CRM.bulkCreate([
    { name: 'CRM One', features: 'Feature 1, Feature 2', pricing: 'Free', rating: 4.5 },
    { name: 'CRM Two', features: 'Feature A, Feature B', pricing: '$10/month', rating: 4.0 }
  ]);

  await Review.bulkCreate([
    { user_id: 1, crm_id: 1, rating: 5, review: 'Excellent CRM!' },
    { user_id: 2, crm_id: 2, rating: 4, review: 'Very good, but could improve.' }
  ]);
};