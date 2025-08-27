/**
 * User-related types and interfaces
 */

/**
 * Represents a user in the application
 */
export interface User {
  id: number;
  username: string;
  email: string;
  passwordHash: string;
}

/**
 * Represents a user review
 */
export interface UserReview {
  id: number;
  userId: number;
  crmId: number;
  rating: number;
  review: string;
}

/**
 * Represents a user's favorite CRM
 */
export interface UserFavorite {
  userId: number;
  crmId: number;
}