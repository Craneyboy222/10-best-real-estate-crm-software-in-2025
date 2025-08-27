import { Request, Response, NextFunction } from 'express';

interface User {
  id: number;
  username: string;
  roles: string[];
}

// Define roles and permissions
const rolesPermissions: Record<string, string[]> = {
  admin: ['read:any', 'write:any', 'delete:any'],
  user: ['read:own', 'write:own'],
  guest: ['read:any']
};

// Middleware to check permissions
export const checkPermissions = (requiredPermission: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user as User;
    if (!user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const userRoles = user.roles;
    for (const role of userRoles) {
      const permissions = rolesPermissions[role];
      if (permissions.includes(requiredPermission)) {
        return next();
      }
    }

    return res.status(403).json({ message: 'Forbidden' });
  };
};
