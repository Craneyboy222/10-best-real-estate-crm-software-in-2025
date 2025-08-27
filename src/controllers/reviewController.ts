import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { submitReview, getReviewsByCRMId } from '../services/reviewService';
import { ErrorHandler } from '../utils/errorHandler';

export const submitReviewController = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const review = await submitReview(req.body, req.user.id);
    res.status(201).json({ success: true, data: review });
  } catch (error) {
    ErrorHandler.handleError(res, error);
  }
};

export const getReviewsByCRMIdController = async (req: Request, res: Response) => {
  try {
    const crmId = parseInt(req.params.crmId, 10);
    const reviews = await getReviewsByCRMId(crmId);
    res.status(200).json({ success: true, data: reviews });
  } catch (error) {
    ErrorHandler.handleError(res, error);
  }
};