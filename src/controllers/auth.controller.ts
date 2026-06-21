import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { pool } from '../../config/database'; // Ensures we connect to PostgreSQL

export const unifiedLogin = async (req: Request, res: Response): Promise<void> => {
    try {
        const { username, password } = req.body; 

        // 1. Query the database for the exact user
        const query = `SELECT id, email, role, department, password_hash FROM users WHERE email = $1`;
        const result = await pool.query(query, [username]);

        // If the email isn't in the database at all:
        if (result.rows.length === 0) {
            res.status(401).json({ success: false, message: 'Access Denied: Unregistered System ID' });
            return;
        }

        const user = result.rows[0];

        // 2. Verify Password 
        if (password !== user.password_hash) {
            res.status(401).json({ success: false, message: 'Access Denied: Invalid Passcode' });
            return;
        }

        // 3. The Security Gate: Ensure only recognized officers get officer portals
        let finalRole = user.role;
        if (finalRole === 'L1_OFFICER' || finalRole === 'L2_OFFICER' || finalRole === 'CMO') {
            // Strict check: Only emails ending in @delhi.gov.in can hold admin roles
            if (!user.email.endsWith('@delhi.gov.in')) {
                console.warn(`SECURITY ALERT: Non-government email ${user.email} attempted admin login.`);
                finalRole = 'CITIZEN'; // Demote them automatically
            }
        }

        // 4. Generate the secure JWT
        const secret = process.env.JWT_SECRET || 'super_secret_key_sashakt';
        const token = jwt.sign(
            { 
                id: user.id, 
                role: finalRole, 
                department: user.department 
            },
            secret,
            { expiresIn: '8h' }
        );

        // 5. Send back to the frontend auto-router
        res.status(200).json({ 
            success: true, 
            message: 'Authentication successful',
            token, 
            role: finalRole
        });

    } catch (error) {
        console.error('[AUTH ERROR]:', error);
        res.status(500).json({ success: false, message: 'Internal server error during database lookup' });
    }
};