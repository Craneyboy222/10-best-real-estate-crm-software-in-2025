import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { validationResult } from 'express-validator';

// Database connection
const pool = new Pool();

// JWT Secret and Expiry
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
const JWT_EXPIRY = process.env.JWT_EXPIRY || '1h';

// Error logging utility
function logError(error: any) {
  console.error('Error:', error);
}

// User interface
interface User {
  id: number;
  username: string;
  password_hash: string;
  email: string;
}

// Register a new user
const register = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, password, email } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      'INSERT INTO Users (username, password_hash, email) VALUES ($1, $2, $3) RETURNING id',
      [username, hashedPassword, email]
    );

    const userId = result.rows[0].id;
    const token = jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: JWT_EXPIRY });
    res.status(201).json({ token });
  } catch (error) {
    logError(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Authenticate user
const login = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, password } = req.body;

  try {
    const result = await pool.query('SELECT * FROM Users WHERE username = $1', [username]);
    const user: User = result.rows[0];

    if (user && await bcrypt.compare(password, user.password_hash)) {
      const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: JWT_EXPIRY });
      res.json({ token });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    logError(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Middleware to protect routes
const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (authHeader) {
    const token = authHeader.split(' ')[1];

    jwt.verify(token, JWT_SECRET, (err, user) => {
      if (err) {
        return res.status(403).json({ message: 'Forbidden' });
      }

      req.user = user;
      next();
    });
  } else {
    res.status(401).json({ message: 'Unauthorized' });
  }
};

// Token revocation (optional, requires a method to store invalid tokens)
// const revokeToken = async (req: Request, res: Response) => {
//   // Implementation for token revocation
// };

export { register, login, authenticateJWT };