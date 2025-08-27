/* TypeScript types */
export type User = {
  id: number;
  username: string;
  email: string;
};

export type CRM = {
  id: number;
  name: string;
  features: string;
  pricing: string;
  rating: number;
};

export type Review = {
  id: number;
  userId: number;
  crmId: number;
  rating: number;
  review: string;
};

export type Favorite = {
  userId: number;
  crmId: number;
};