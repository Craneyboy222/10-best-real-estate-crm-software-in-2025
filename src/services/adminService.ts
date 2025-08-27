import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../middleware/authMiddleware';
import { User } from '../models/User';
import { Role } from '../models/Role';
import logger from '../utils/logger';

export class AdminService {
  public static async checkAdminAccess(req: Request, res: Response, next: NextFunction) {
    try {
      const token = req.headers.authorization?.split(' ')[1];
      if (!token) {
        return res.status(403).json({ message: 'No token provided' });
      }

      const decoded = verifyToken(token);
      const user = await User.findById(decoded.id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      const role = await Role.findById(user.roleId);
      if (role.name !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
      }

      next();
    } catch (error) {
      logger.error('Error in admin access check', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}