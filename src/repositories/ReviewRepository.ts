import { Pool } from 'pg';

interface Review {
  id: number;
  userId: number;
  crmId: number;
  rating: number;
  review: string;
}

class ReviewRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async createReview(userId: number, crmId: number, rating: number, review: string): Promise<Review | null> {
    const result = await this.pool.query(
      'INSERT INTO Reviews (user_id, crm_id, rating, review) VALUES ($1, $2, $3, $4) RETURNING *',
      [userId, crmId, rating, review]
    );
    return result.rows[0] || null;
  }

  async getReviewsByCRMId(crmId: number): Promise<Review[]> {
    const result = await this.pool.query('SELECT * FROM Reviews WHERE crm_id = $1', [crmId]);
    return result.rows;
  }
}

export default ReviewRepository;
