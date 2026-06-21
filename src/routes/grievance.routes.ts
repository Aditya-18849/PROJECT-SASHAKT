import { Router } from 'express';
import { registerGrievance, updateGrievanceStatus } from '../controllers/grievance.controller';
import { authorizeRoles } from '../middleware/auth.middleware';
import { getDepartmentAudit, getMapData, getSlaAlerts } from '../controllers/dashboard.controller';

const router = Router();

// POST /api/v1/grievance/register (Accessible to everyone)
router.post('/register', registerGrievance);

// PATCH /api/v1/grievance/:id/status (Protected - Only for Officers)
router.patch('/:id/status', authorizeRoles(['L1_OFFICER', 'L2_OFFICER']), updateGrievanceStatus);

// Ensure it's protected by your auth middleware
router.get('/audit', authorizeRoles(['CMO', 'L1_OFFICER', 'L2_OFFICER']), getDepartmentAudit);

// GET /api/v1/grievance/map-data (Protected - Officers & CMO)
router.get('/map-data', authorizeRoles(['L1_OFFICER', 'L2_OFFICER', 'CMO']), getMapData);

// GET /api/v1/grievance/alerts (Protected - SLA breach alerts for Officers & CMO)
router.get('/alerts', authorizeRoles(['L1_OFFICER', 'L2_OFFICER', 'CMO']), getSlaAlerts);

export default router;