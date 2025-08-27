import { Request, Response, NextFunction } from 'express';
import cors from 'cors';

const corsOptions = {
  origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
  methods: ['GET', 'POST', 'DELETE', 'PUT'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

const corsMiddleware = cors(corsOptions);

const configureCors = (req: Request, res: Response, next: NextFunction) => {
  corsMiddleware(req, res, next);
};

export default configureCors;