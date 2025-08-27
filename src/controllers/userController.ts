import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { getUserFavorites } from '../services/userService';
import { ErrorHandler } from '../utils/errorHandler';

export const getUserFavoritesController = async (req: Request, res: Response) => {
  try {
    const userId = req.user.id;
    const favorites = await getUserFavorites(userId);
    res.status(200).json({ success: true, data: favorites });
  } catch (error) {
    ErrorHandler.handleError(res, error);
  }
};