/**
 * API-related types and interfaces
 */

/**
 * Represents a CRM
 */
export interface CRM {
  id: number;
  name: string;
  features: string;
  pricing: string;
  rating: number;
}

/**
 * Represents the API response for a list of CRMs
 */
export interface CRMListResponse {
  crms: CRM[];
}

/**
 * Represents the API response for a single CRM's details
 */
export interface CRMDetailResponse extends CRM {}

/**
 * Represents the data required to submit a new review
 */
export interface SubmitReviewData {
  crmId: number;
  rating: number;
  review: string;
}