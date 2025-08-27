import { User, CRM, Review, Favorite } from './models';

export interface IUserRepository {
  createUser(user: Partial<User>): Promise<User>;
  getUserById(id: number): Promise<User | null>;
}

export interface ICRMRepository {
  getTopCRMs(): Promise<CRM[]>;
  getCRMById(id: number): Promise<CRM | null>;
}

export interface IReviewRepository {
  addReview(review: Partial<Review>): Promise<Review>;
  getReviewsByCRMId(crmId: number): Promise<Review[]>;
}

export interface IFavoriteRepository {
  addFavorite(favorite: Favorite): Promise<void>;
  removeFavorite(userId: number, crmId: number): Promise<void>;
  getFavoritesByUserId(userId: number): Promise<CRM[]>;
}