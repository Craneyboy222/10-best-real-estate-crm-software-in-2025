import { Request, Response, NextFunction } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import cors from 'cors';
import bcrypt from 'bcrypt';
import { body, validationResult } from 'express-validator';
import expressWinston from 'express-winston';
import winston from 'winston';

// Define CORS options
const corsOptions = {
  origin: 'https://yourdomain.com',
  methods: ['GET', 'POST', 'DELETE', 'PUT'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

// Rate limiting configuration
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});

// Password hashing
export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

// Input validation
export const validateInputs = [
  body('username').isString().isLength({ min: 4 }),
  body('email').isEmail(),
  body('password').isString().isLength({ min: 6 }),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// Audit logging
const logger = expressWinston.logger({
  transports: [
    new winston.transports.File({ filename: 'security.log' })
  ],
  format: winston.format.combine(
    winston.format.colorize(),
    winston.format.json()
  ),
  meta: true,
  msg: 'HTTP {{req.method}} {{req.url}}',
});

// Security middleware setup
export const setupSecurityMiddleware = (app: any) => {
  app.use(helmet());
  app.use(cors(corsOptions));
  app.use(apiLimiter);
  app.use(logger);
};
