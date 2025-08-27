import NodeCache from 'node-cache';

const cache = new NodeCache();

export function setCache(key: string, value: any, ttl: number = 3600) {
  try {
    cache.set(key, value, ttl);
  } catch (error) {
    console.error('Error setting cache:', error);
  }
}

export function getCache<T>(key: string): T | null {
  try {
    return cache.get(key);
  } catch (error) {
    console.error('Error getting cache:', error);
    return null;
  }
}

export function flushCache() {
  try {
    cache.flushAll();
  } catch (error) {
    console.error('Error flushing cache:', error);
  }
}