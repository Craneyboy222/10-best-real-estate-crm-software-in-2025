import { Pool } from 'pg';
import { generateTestUser, generateTestCRM, generateTestReview } from './helpers';

export async function seedDatabase() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const user = generateTestUser();
  const crm = generateTestCRM();
  const review = generateTestReview();

  await pool.query('INSERT INTO Users (username, password_hash, email) VALUES ($1, $2, $3)', [user.username, user.password, user.email]);
  await pool.query('INSERT INTO CRMs (name, features, pricing, rating) VALUES ($1, $2, $3, $4)', [crm.name, crm.features, crm.pricing, crm.rating]);
  await pool.query('INSERT INTO Reviews (user_id, crm_id, rating, review) VALUES ($1, $2, $3, $4)', [review.user_id, review.crm_id, review.rating, review.review]);
  await pool.end();
}