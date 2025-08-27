import { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { verifyToken } from '../middleware/authMiddleware';
import { Order, OrderStatus } from '../models/order';
import { logger } from '../utils/logger';

/**
 * Order management service
 */
class OrderService {
  /**
   * Middleware to validate order requests
   */
  public static validateOrder() {
    return [
      body('crmId').isInt().withMessage('CRM ID must be an integer'),
      body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
      (req: Request, res: Response, next: NextFunction) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
          return res.status(400).json({ errors: errors.array() });
        }
        next();
      },
    ];
  }

  /**
   * Place a new order
   */
  public async placeOrder(req: Request, res: Response) {
    try {
      const { crmId, quantity } = req.body;
      const userId = req.user.id;

      const newOrder = await Order.create({
        userId,
        crmId,
        quantity,
        status: OrderStatus.PENDING,
      });

      res.status(201).json({ message: 'Order placed successfully', order: newOrder });
    } catch (error) {
      logger.error('Error placing order', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  /**
   * Get order by ID
   */
  public async getOrder(req: Request, res: Response) {
    try {
      const orderId = parseInt(req.params.id, 10);
      const order = await Order.findByPk(orderId);

      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }

      res.json(order);
    } catch (error) {
      logger.error('Error retrieving order', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  /**
   * Update order status
   */
  public async updateOrderStatus(req: Request, res: Response) {
    try {
      const orderId = parseInt(req.params.id, 10);
      const { status } = req.body;

      if (!Object.values(OrderStatus).includes(status)) {
        return res.status(400).json({ message: 'Invalid order status' });
      }

      const order = await Order.findByPk(orderId);
      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }

      order.status = status;
      await order.save();

      res.json({ message: 'Order status updated', order });
    } catch (error) {
      logger.error('Error updating order status', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

export default new OrderService();
