export const migrations = [
  `CREATE TABLE IF NOT EXISTS Users (id SERIAL PRIMARY KEY, username VARCHAR(255) NOT NULL, password_hash VARCHAR(255) NOT NULL, email VARCHAR(255) UNIQUE NOT NULL);`,
  `CREATE TABLE IF NOT EXISTS CRMs (id SERIAL PRIMARY KEY, name VARCHAR(255) NOT NULL, features TEXT, pricing TEXT, rating FLOAT);`,
  `CREATE TABLE IF NOT EXISTS Reviews (id SERIAL PRIMARY KEY, user_id INT REFERENCES Users(id), crm_id INT REFERENCES CRMs(id), rating INT, review TEXT);`,
  `CREATE TABLE IF NOT EXISTS Favorites (user_id INT REFERENCES Users(id), crm_id INT REFERENCES CRMs(id), PRIMARY KEY (user_id, crm_id));`
];