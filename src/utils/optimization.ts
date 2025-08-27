import { Pool } from 'pg';

const pool = new Pool({
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export const query = async (text: string, params?: any[]) => {
  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;
  console.log('executed query', { text, duration, rows: res.rowCount });
  return res;
};

export const addIndexes = async () => {
  await query('CREATE INDEX IF NOT EXISTS idx_crm_name ON CRMs(name);');
  await query('CREATE INDEX IF NOT EXISTS idx_user_email ON Users(email);');
};

export const configureCDN = () => {
  // Configuration for CDN (e.g., CloudFront, Cloudflare) goes here
};

export const frontendOptimizations = () => {
  // Code splitting, lazy loading, and other optimizations
};
