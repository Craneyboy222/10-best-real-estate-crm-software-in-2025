import { Pool } from 'pg';

beforeAll(async () => {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  await pool.query('BEGIN');
});

afterEach(async () => {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  await pool.query('ROLLBACK');
});

afterAll(async () => {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  await pool.end();
});