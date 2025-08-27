export const databaseConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'user',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'mydatabase',
  port: Number(process.env.DB_PORT) || 5432,
  max: 10, // max pool size
  idleTimeoutMillis: 30000, // 30 seconds
};