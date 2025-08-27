/**
 * Common types and utilities
 */

/**
 * Represents a generic API error
 */
export interface APIError {
  message: string;
  status?: number;
}

/**
 * Represents a paginated response
 */
export interface PaginatedResponse<T> {
  data: T[];
  totalCount: number;
  page: number;
  pageSize: number;
}