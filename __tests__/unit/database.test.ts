import { Pool } from 'pg';
import { createUser, getUserById, createCRM, getCRMById, createReview, getReviewById, addFavorite, getFavorites } from '../src/database';

describe('Database Unit Tests', () => {
  let pool: Pool;

  beforeAll(() => {
    pool = new Pool({ connectionString: process.env.DATABASE_URL });
  });

  afterAll(async () => {
    await pool.end();
  });

  test('createUser should insert a user into the database', async () => {
    const user = await createUser(pool, 'testuser', 'password_hash', 'test@example.com');
    expect(user.username).toBe('testuser');
  });

  test('getUserById should retrieve a user by ID', async () => {
    const user = await getUserById(pool, 1);
    expect(user.email).toBe('test@example.com');
  });

  test('createCRM should insert a CRM into the database', async () => {
    const crm = await createCRM(pool, 'Test CRM', 'Features', 'Pricing', 4.5);
    expect(crm.name).toBe('Test CRM');
  });

  test('getCRMById should retrieve CRM by ID', async () => {
    const crm = await getCRMById(pool, 1);
    expect(crm.rating).toBe(4.5);
  });

  test('createReview should insert a review into the database', async () => {
    const review = await createReview(pool, 1, 1, 5, 'Great CRM!');
    expect(review.review).toBe('Great CRM!');
  });

  test('getReviewById should retrieve a review by ID', async () => {
    const review = await getReviewById(pool, 1);
    expect(review.rating).toBe(5);
  });

  test('addFavorite should add a CRM to user favorites', async () => {
    const favorite = await addFavorite(pool, 1, 1);
    expect(favorite.crm_id).toBe(1);
  });

  test('getFavorites should retrieve user favorites', async () => {
    const favorites = await getFavorites(pool, 1);
    expect(favorites).not.toHaveLength(0);
  });
});