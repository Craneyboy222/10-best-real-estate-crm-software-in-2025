import Redis from 'ioredis';
import logger from '../utils/logger';

export class CacheService {
  private redisClient: Redis.Redis;

  constructor() {
    this.redisClient = new Redis(process.env.REDIS_URL);
    this.redisClient.on('error', (error) => {
      logger.error('Redis error', error);
    });
  }

  public async set(key: string, value: string, ttl: number): Promise<void> {
    try {
      await this.redisClient.set(key, value, 'EX', ttl);
    } catch (error) {
      logger.error('Error setting cache', error);
    }
  }

  public async get(key: string): Promise<string | null> {
    try {
      return await this.redisClient.get(key);
    } catch (error) {
      logger.error('Error getting cache', error);
      return null;
    }
  }
}