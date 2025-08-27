import { Request, Response } from 'express';
import { getAllCRMs, getCRMDetails } from '../services/crmService';
import { ErrorHandler } from '../utils/errorHandler';

export const getAllCRMsController = async (req: Request, res: Response) => {
  try {
    const crms = await getAllCRMs();
    res.status(200).json({ success: true, data: crms });
  } catch (error) {
    ErrorHandler.handleError(res, error);
  }
};

export const getCRMDetailsController = async (req: Request, res: Response) => {
  try {
    const crmId = parseInt(req.params.id, 10);
    const crmDetails = await getCRMDetails(crmId);
    res.status(200).json({ success: true, data: crmDetails });
  } catch (error) {
    ErrorHandler.handleError(res, error);
  }
};