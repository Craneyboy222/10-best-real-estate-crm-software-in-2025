import { Request, Response } from 'express';
import { manageCRMs, manageUsers, manageReviews } from '../services/adminService';
import { ErrorHandler } from '../utils/errorHandler';

export const manageCRMsController = async (req: Request, res: Response) => {
  try {
    const data = await manageCRMs(req.body);
    res.status(200).json({ success: true, data });
  } catch (error) {
    ErrorHandler.handleError(res, error);
  }
};

export const manageUsersController = async (req: Request, res: Response) => {
  try {
    const data = await manageUsers(req.body);
    res.status(200).json({ success: true, data });
  } catch (error) {
    ErrorHandler.handleError(res, error);
  }
};

export const manageReviewsController = async (req: Request, res: Response) => {
  try {
    const data = await manageReviews(req.body);
    res.status(200).json({ success: true, data });
  } catch (error) {
    ErrorHandler.handleError(res, error);
  }
};