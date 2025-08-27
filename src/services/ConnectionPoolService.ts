import { Pool } from 'pg';
import { databaseConfig } from '../lib/database';

class ConnectionPoolService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool(databaseConfig);
  }

  getPool(): Pool {
    return this.pool;
  }
}

export const connectionPoolService = new ConnectionPoolService();