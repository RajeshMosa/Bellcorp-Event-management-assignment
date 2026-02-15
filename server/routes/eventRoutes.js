import express from 'express';
import { getEvents, getEventById, createEvent } from '../controllers/eventController.js';
import { protect, authorizeOrganizer } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', getEvents);
router.get('/:id', getEventById);

// Protected routes (for organizers to create events)
router.post('/', protect, authorizeOrganizer, createEvent);

export default router;
