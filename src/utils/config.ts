/* Configuration */

import dotenv from 'dotenv';
dotenv.config();

export const getConfig = () => ({
  apiBaseUrl: process.env.API_BASE_URL || 'https://api.example.com',
  jwtSecret: process.env.JWT_SECRET || 'supersecret',
  dbConnectionString: process.env.DB_CONNECTION_STRING || 'postgres://user:password@localhost:5432/mydb'
});