import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: parseInt(process.env.DB_PORT || '5432'),
});

// JWT secret key
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// Error handling middleware
function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
}

// User registration
export const registerUser = [
  body('username').isString().isLength({ min: 4 }),
  body('password').isString().isLength({ min: 6 }),
  body('email').isEmail(),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password, email } = req.body;

    try {
      const passwordHash = await bcrypt.hash(password, 10);

      const result = await pool.query(
        'INSERT INTO Users (username, password_hash, email) VALUES ($1, $2, $3) RETURNING id',
        [username, passwordHash, email]
      );

      res.status(201).json({ userId: result.rows[0].id });
    } catch (err) {
      next(err);
    }
  }
];

// User login
export const loginUser = [
  body('username').isString(),
  body('password').isString(),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password } = req.body;

    try {
      const result = await pool.query(
        'SELECT id, password_hash FROM Users WHERE username = $1',
        [username]
      );

      if (result.rows.length === 0) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const user = result.rows[0];
      const match = await bcrypt.compare(password, user.password_hash);

      if (!match) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });
      res.json({ token });
    } catch (err) {
      next(err);
    }
  }
];

// Middleware to authenticate and authorize user
export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Get top 10 CRMs
export const getTopCrms = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await pool.query('SELECT * FROM CRMs ORDER BY rating DESC LIMIT 10');
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
};

// Get CRM by ID
export const getCrmById = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM CRMs WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'CRM not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};

// Add error handling middleware
app.use(errorHandler);
