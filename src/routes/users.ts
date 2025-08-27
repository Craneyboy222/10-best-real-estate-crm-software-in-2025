import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { Pool } from 'pg';
import { logger } from '../utils/logger';
import { authenticateToken } from '../middleware/authenticate';

const router = express.Router();
const pool = new Pool(); // Configure your PostgreSQL connection here
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// Register a new user
router.post('/register',
  body('username').isString().isLength({ min: 4 }),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, email, password } = req.body;

    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const result = await pool.query(
        'INSERT INTO Users (username, password_hash, email) VALUES ($1, $2, $3) RETURNING id',
        [username, hashedPassword, email]
      );
      logger.info(`User registered with ID: ${result.rows[0].id}`);

      res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
      logger.error('Error registering user:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Authenticate a user
router.post('/login',
  body('username').isString(),
  body('password').isString(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password } = req.body;

    try {
      const result = await pool.query('SELECT * FROM Users WHERE username = $1', [username]);
      const user = result.rows[0];

      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const isPasswordValid = await bcrypt.compare(password, user.password_hash);
      if (!isPasswordValid) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });
      logger.info(`User logged in: ${user.id}`);

      res.status(200).json({ token });
    } catch (error) {
      logger.error('Error logging in user:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Example of a protected route
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    const userId = req.userId;
    const result = await pool.query('SELECT id, username, email FROM Users WHERE id = $1', [userId]);
    const user = result.rows[0];

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    logger.info(`Profile retrieved for user: ${userId}`);
    res.status(200).json(user);
  } catch (error) {
    logger.error('Error retrieving user profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
