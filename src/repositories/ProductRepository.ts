import { Pool } from 'pg';

interface CRM {
  id: number;
  name: string;
  features: string;
  pricing: string;
  rating: number;
}

class ProductRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async getTopCRMs(limit: number = 10): Promise<CRM[]> {
    const result = await this.pool.query('SELECT * FROM CRMs ORDER BY rating DESC LIMIT $1', [limit]);
    return result.rows;
  }

  async getCRMById(id: number): Promise<CRM | null> {
    const result = await this.pool.query('SELECT * FROM CRMs WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  async searchCRMs(query: string): Promise<CRM[]> {
    const result = await this.pool.query('SELECT * FROM CRMs WHERE name ILIKE $1', [`%${query}%`]);
    return result.rows;
  }
}

export default ProductRepository;
