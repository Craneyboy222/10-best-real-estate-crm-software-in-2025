export interface User {
  id: number;
  username: string;
  password_hash: string;
  email: string;
}

export interface CRM {
  id: number;
  name: string;
  features: string;
  pricing: string;
  rating: number;
}

export interface Review {
  id: number;
  user_id: number;
  crm_id: number;
  rating: number;
  review: string;
}

export interface Favorite {
  user_id: number;
  crm_id: number;
}
