import Redis from 'ioredis';

const redisClient = new Redis({
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: parseInt(process.env.REDIS_PORT, 10) || 6379,
});

const cache = {
  set: async (key: string, value: any, ttl: number) => {
    await redisClient.set(key, JSON.stringify(value), 'EX', ttl);
  },
  get: async (key: string) => {
    const data = await redisClient.get(key);
    return data ? JSON.parse(data) : null;
  },
  del: async (key: string) => {
    await redisClient.del(key);
  }
};

export default cache;
