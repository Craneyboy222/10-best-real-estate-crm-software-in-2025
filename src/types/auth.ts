/**
 * Authentication-related types and interfaces
 */

/**
 * Represents the data required for user registration
 */
export interface RegisterData {
  username: string;
  email: string;
  password: string;
}

/**
 * Represents the data required for user login
 */
export interface LoginData {
  username: string;
  password: string;
}

/**
 * Represents the response from the authentication API
 */
export interface AuthResponse {
  token: string;
  user: User;
}