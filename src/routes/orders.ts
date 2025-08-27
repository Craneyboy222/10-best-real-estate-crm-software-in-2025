import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateUser, authorizeUser } from '../middleware/auth';
import { createOrder, getOrder, updateOrder, deleteOrder } from '../controllers/orderController';
import { logger } from '../utils/logger';

const router = express.Router();

// Middleware for logging
const logRequest = (req: Request, res: Response, next: NextFunction) => {
  logger.info(`Received ${req.method} request for ${req.url}`);
  next();
};

// Helper function for handling validation errors
const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error('Validation failed', errors.array());
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Create a new order
router.post(
  '/',
  authenticateUser,
  authorizeUser(['admin', 'user']),
  logRequest,
  [
    body('productId').isInt().withMessage('Product ID must be an integer'),
    body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
    body('customerId').isInt().withMessage('Customer ID must be an integer'),
  ],
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const order = await createOrder(req.body);
      res.status(201).json(order);
    } catch (error) {
      logger.error('Error creating order', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// Get order by ID
router.get(
  '/:orderId',
  authenticateUser,
  authorizeUser(['admin', 'user']),
  logRequest,
  [param('orderId').isInt().withMessage('Order ID must be an integer')],
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const order = await getOrder(parseInt(req.params.orderId));
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json(order);
    } catch (error) {
      logger.error('Error retrieving order', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// Update an order
router.put(
  '/:orderId',
  authenticateUser,
  authorizeUser(['admin']),
  logRequest,
  [
    param('orderId').isInt().withMessage('Order ID must be an integer'),
    body('quantity').optional().isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
  ],
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const updatedOrder = await updateOrder(parseInt(req.params.orderId), req.body);
      if (!updatedOrder) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json(updatedOrder);
    } catch (error) {
      logger.error('Error updating order', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// Delete an order
router.delete(
  '/:orderId',
  authenticateUser,
  authorizeUser(['admin']),
  logRequest,
  [param('orderId').isInt().withMessage('Order ID must be an integer')],
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const deleted = await deleteOrder(parseInt(req.params.orderId));
      if (!deleted) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.status(204).send();
    } catch (error) {
      logger.error('Error deleting order', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

export default router;
