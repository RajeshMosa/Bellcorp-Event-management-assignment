import express from 'express';
import { registerForEvent, getUserRegistrations } from '../controllers/registrationController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Protected routes
router.post('/', protect, registerForEvent);
router.get('/myevents', protect, getUserRegistrations);

export default router;
