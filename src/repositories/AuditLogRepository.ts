import { Pool } from 'pg';

interface AuditLog {
  id: number;
  action: string;
  userId: number;
  timestamp: Date;
}

class AuditLogRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async logAction(action: string, userId: number): Promise<AuditLog | null> {
    const result = await this.pool.query(
      'INSERT INTO AuditLogs (action, user_id, timestamp) VALUES ($1, $2, NOW()) RETURNING *',
      [action, userId]
    );
    return result.rows[0] || null;
  }
}

export default AuditLogRepository;
