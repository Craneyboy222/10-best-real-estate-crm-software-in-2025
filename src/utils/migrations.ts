import { query } from './database';

export const runMigrations = async () => {
  try {
    await query(`
      CREATE TABLE IF NOT EXISTS Users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL
      );
    `, []);
    await query(`
      CREATE TABLE IF NOT EXISTS CRMs (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        features TEXT,
        pricing TEXT,
        rating FLOAT
      );
    `, []);
    await query(`
      CREATE TABLE IF NOT EXISTS Reviews (
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES Users(id),
        crm_id INT REFERENCES CRMs(id),
        rating INT NOT NULL,
        review TEXT
      );
    `, []);
    await query(`
      CREATE TABLE IF NOT EXISTS Favorites (
        user_id INT REFERENCES Users(id),
        crm_id INT REFERENCES CRMs(id),
        PRIMARY KEY (user_id, crm_id)
      );
    `, []);
    console.log('Migrations completed successfully');
  } catch (err) {
    console.error('Error running migrations', err);
    throw err;
  }
};