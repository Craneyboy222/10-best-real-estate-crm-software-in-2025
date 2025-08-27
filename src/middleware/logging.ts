import { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';

const loggingMiddleware = morgan('combined');

const logger = (req: Request, res: Response, next: NextFunction) => {
  loggingMiddleware(req, res, next);
};

export default logger;