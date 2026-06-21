// src/routes/auth.routes.ts
import { Router } from 'express';
import { unifiedLogin } from '../controllers/auth.controller';

const router = Router();

// This creates the POST /api/v1/auth/login endpoint
router.post('/login', unifiedLogin);

export default router;