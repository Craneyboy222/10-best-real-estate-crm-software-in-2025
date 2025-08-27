/* Constants */

export const API_BASE_URL = process.env.API_BASE_URL || 'https://api.example.com';
export const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';
export const ADMIN_EMAIL = 'admin@example.com';

export enum UserRoles {
  ADMIN = 'admin',
  USER = 'user'
}
