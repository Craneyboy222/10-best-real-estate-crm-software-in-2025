import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateAdmin } from '../middleware/auth';
import { getCRMs, addCRM, updateCRM, deleteCRM } from '../controllers/crms';
import { getUsers, updateUser, deleteUser } from '../controllers/users';
import { getReviews, deleteReview } from '../controllers/reviews';

const router = express.Router();

// Middleware for error handling and validation
const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Admin authentication
router.use(authenticateAdmin);

// CRM Management
router.get('/crms', getCRMs);
router.post('/crms',
  body('name').isString().notEmpty(),
  body('features').isString(),
  body('pricing').isString(),
  body('rating').isFloat({ min: 0, max: 5 }),
  handleValidationErrors,
  addCRM
);
router.put('/crms/:id',
  param('id').isInt(),
  body('name').optional().isString(),
  body('features').optional().isString(),
  body('pricing').optional().isString(),
  body('rating').optional().isFloat({ min: 0, max: 5 }),
  handleValidationErrors,
  updateCRM
);
router.delete('/crms/:id',
  param('id').isInt(),
  handleValidationErrors,
  deleteCRM
);

// User Management
router.get('/users', getUsers);
router.put('/users/:id',
  param('id').isInt(),
  body('username').optional().isString(),
  body('email').optional().isEmail(),
  handleValidationErrors,
  updateUser
);
router.delete('/users/:id',
  param('id').isInt(),
  handleValidationErrors,
  deleteUser
);

// Review Management
router.get('/reviews', getReviews);
router.delete('/reviews/:id',
  param('id').isInt(),
  handleValidationErrors,
  deleteReview
);

export default router;
