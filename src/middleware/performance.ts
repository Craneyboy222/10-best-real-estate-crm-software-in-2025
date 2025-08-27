import { Request, Response, NextFunction } from 'express';
import cache from '../services/cache';

const cacheMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const cacheKey = req.originalUrl;
  const cachedResponse = await cache.get(cacheKey);

  if (cachedResponse) {
    res.send(cachedResponse);
  } else {
    res.sendResponse = res.send;
    res.send = (body) => {
      cache.set(cacheKey, body, 60); // Cache for 60 seconds
      res.sendResponse(body);
    };
    next();
  }
};

export default cacheMiddleware;
