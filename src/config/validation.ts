/* Validation rules */

import { body, param } from 'express-validator';

export const validateUserRegistration = [
  body('username').isString().isLength({ min: 3 }),
  body('email').isEmail(),
  body('password').isLength({ min: 8 })
];

export const validateCRMId = [
  param('id').isInt()
];

export const validateReviewSubmission = [
  body('crm_id').isInt(),
  body('rating').isInt({ min: 1, max: 5 }),
  body('review').isString()
];