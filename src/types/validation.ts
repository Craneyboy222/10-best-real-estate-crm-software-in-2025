/**
 * Validation-related types and utilities
 */

/**
 * Represents a validation error
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Represents a function to validate data
 */
export type Validator<T> = (data: T) => ValidationError[];