import { Response } from 'express';
import { pool } from '../../config/database';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

export const getDepartmentAudit = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
        // Query to group data by department and calculate performance
        const query = `
            SELECT 
                department,
                COUNT(*) as total_grievances,
                COUNT(*) FILTER (WHERE status = 'RESOLVED') as resolved,
                ROUND(
                    (COUNT(*) FILTER (WHERE status = 'RESOLVED')::numeric / NULLIF(COUNT(*), 0) * 100), 1
                ) as resolution_rate
            FROM grievances
            GROUP BY department
            ORDER BY resolution_rate DESC;
        `;

        const result = await pool.query(query);

        res.status(200).json({
            success: true,
            data: result.rows
        });
    } catch (error) {
        console.error('[AUDIT ERROR]:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch audit data' });
    }
};

export const getMapData = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
        // Return active (non-resolved) grievances with their location data for map plotting
        const query = `
            SELECT 
                id,
                description,
                department,
                status,
                location
            FROM grievances
            WHERE status != 'RESOLVED'
            ORDER BY created_at DESC;
        `;

        const result = await pool.query(query);

        res.status(200).json({
            success: true,
            data: result.rows
        });
    } catch (error) {
        console.error('[MAP DATA ERROR]:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch map data' });
    }
};

export const getSlaAlerts = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
        // Return all grievances that have breached SLA thresholds.
        // The escalation cron worker sets status to 'ESCALATED_L2' when
        // tickets remain unresolved beyond the 72-hour SLA window.
        const query = `
            SELECT 
                id,
                description,
                location,
                department,
                status,
                created_at
            FROM grievances
            WHERE status IN ('ESCALATED_L2', 'ESCALATED', 'CRITICAL')
            ORDER BY created_at DESC;
        `;

        const result = await pool.query(query);

        res.status(200).json({
            success: true,
            count: result.rowCount,
            data: result.rows
        });
    } catch (error) {
        console.error('[SLA ALERTS ERROR]:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch SLA alerts' });
    }
};