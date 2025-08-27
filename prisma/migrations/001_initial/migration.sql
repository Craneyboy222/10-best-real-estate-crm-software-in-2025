/* Initial migration */
CREATE TABLE Users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL
);

CREATE TABLE CRMs (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) UNIQUE NOT NULL,
  features TEXT NOT NULL,
  pricing TEXT NOT NULL,
  rating FLOAT CHECK (rating >= 0 AND rating <= 5)
);

CREATE TABLE Reviews (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL,
  crm_id INT NOT NULL,
  rating INT CHECK (rating >= 1 AND rating <= 5),
  review TEXT,
  FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE CASCADE,
  FOREIGN KEY (crm_id) REFERENCES CRMs(id) ON DELETE CASCADE
);

CREATE TABLE Favorites (
  user_id INT NOT NULL,
  crm_id INT NOT NULL,
  PRIMARY KEY (user_id, crm_id),
  FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE CASCADE,
  FOREIGN KEY (crm_id) REFERENCES CRMs(id) ON DELETE CASCADE
);