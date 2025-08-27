import { Pool } from 'pg';
import { ErrorHandler } from '../utils/errorHandler';

const pool = new Pool();

export class ReviewService {
  async addReview(userId: number, crmId: number, rating: number, review: string): Promise<void> {
    try {
      const query = 'INSERT INTO Reviews (user_id, crm_id, rating, review) VALUES ($1, $2, $3, $4)';
      await pool.query(query, [userId, crmId, rating, review]);
    } catch (error) {
      ErrorHandler.handleError(error);
      throw new Error('Review submission failed');
    }
  }

  async getReviewsForCrm(crmId: number) {
    try {
      const query = 'SELECT * FROM Reviews WHERE crm_id = $1';
      const result = await pool.query(query, [crmId]);
      return result.rows;
    } catch (error) {
      ErrorHandler.handleError(error);
      throw new Error('Unable to retrieve reviews');
    }
  }
}
