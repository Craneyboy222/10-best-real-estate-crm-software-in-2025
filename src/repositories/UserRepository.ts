import { Pool } from 'pg';
import bcrypt from 'bcrypt';

interface User {
  id: number;
  username: string;
  passwordHash: string;
  email: string;
}

class UserRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async createUser(username: string, password: string, email: string): Promise<User | null> {
    const passwordHash = await bcrypt.hash(password, 10);
    const result = await this.pool.query(
      'INSERT INTO Users (username, password_hash, email) VALUES ($1, $2, $3) RETURNING *',
      [username, passwordHash, email]
    );
    return result.rows[0] || null;
  }

  async findUserById(id: number): Promise<User | null> {
    const result = await this.pool.query('SELECT * FROM Users WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  async findUserByUsername(username: string): Promise<User | null> {
    const result = await this.pool.query('SELECT * FROM Users WHERE username = $1', [username]);
    return result.rows[0] || null;
  }

  async validatePassword(username: string, password: string): Promise<boolean> {
    const user = await this.findUserByUsername(username);
    if (!user) return false;
    return bcrypt.compare(password, user.passwordHash);
  }
}

export default UserRepository;
