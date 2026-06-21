import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_key_sashakt';

// UPDATED: This interface now perfectly matches the payload we created in auth.controller.ts
export interface AuthenticatedRequest extends Request {
    user?: {
        id: string;         // Changed from number to string (e.g., 'OFF-001')
        role: string;
        department: string; // Changed from department_id to department
    };
}

export const authorizeRoles = (allowedRoles: string[]) => {
    return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            res.status(401).json({ success: false, error: "Access denied. Token missing." });
            return;
        }

        const token = authHeader.split(' ')[1];

        try {
            const decoded = jwt.verify(token, JWT_SECRET) as any;
            req.user = decoded;

            // Check if the user's role matches the required clearance levels
            if (!allowedRoles.includes(req.user!.role)) {
                res.status(403).json({ success: false, error: "Forbidden: Insufficient permissions." });
                return;
            }

            next();
        } catch (error) {
            res.status(401).json({ success: false, error: "Invalid or expired token." });
        }
    };
};