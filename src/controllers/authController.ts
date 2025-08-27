import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import { registerUser, authenticateUser } from '../services/authService';
import { ErrorHandler } from '../utils/errorHandler';

export const registerUserController = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const user = await registerUser(req.body);
    res.status(201).json({ success: true, data: user });
  } catch (error) {
    ErrorHandler.handleError(res, error);
  }
};

export const loginUserController = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const token = await authenticateUser(req.body);
    res.status(200).json({ success: true, token });
  } catch (error) {
    ErrorHandler.handleError(res, error);
  }
};