import { Pool } from 'pg';

const pool = new Pool({
  max: 20,
  connectionTimeoutMillis: 0,
  idleTimeoutMillis: 10000
});

export function getConnectionPool() {
  return pool;
}

export async function closeConnectionPool() {
  await pool.end();
}
