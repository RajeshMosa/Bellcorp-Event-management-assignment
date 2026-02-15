import Event from '../models/Event.js';
import Registration from '../models/Registration.js';
import User from '../models/User.js';
import mongoose from 'mongoose';

// @desc    Get all events
// @route   GET /api/events
// @access  Public
const getEvents = async (req, res) => {
    try {
        const pageSize = parseInt(req.query.pageSize) || 10;
        const page = parseInt(req.query.pageNumber) || 1;
        const search = req.query.search;
        const category = req.query.category;
        const location = req.query.location;
        const date = req.query.date; // YYYY-MM-DD

        let query = {};

        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
            ];
        }

        if (category && category !== 'All') {
            query.category = category;
        }

        if (location) {
            query.location = { $regex: location, $options: 'i' };
        }

        if (date) {
            const startDate = new Date(date);
            const endDate = new Date(date);
            endDate.setDate(endDate.getDate() + 1); // For events on the specific date

            query.date = {
                $gte: startDate,
                $lt: endDate,
            };
        }
        // Filter for upcoming events by default if no date is specified and no other specific date filters
        if (!date && !req.query.showPast) {
            query.date = { $gte: new Date() };
        }


        const count = await Event.countDocuments(query);
        const events = await Event.find(query)
            .sort({ date: 1 }) // Sort by date ascending
            .limit(pageSize)
            .skip(pageSize * (page - 1))
            .lean(); // Use lean() for better performance with read-only queries

        res.json({ events, page, pages: Math.ceil(count / pageSize), totalEvents: count });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error: Failed to fetch events' });
    }
};

// @desc    Get single event by ID
// @route   GET /api/events/:id
// @access  Public
const getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id)
            .populate('organizer', 'name email') // Populate organizer details
            .lean();

        if (event) {
            // Count current registrations for the event
            const registeredCount = await Registration.countDocuments({ event: event._id });
            // Add current registrations and available seats to the event object
            event.registeredAttendees = registeredCount;
            event.remainingSeats = Math.max(0, event.totalSeats - registeredCount);

            res.json(event);
        } else {
            res.status(404).json({ message: 'Event not found' });
        }
    } catch (error) {
        // Handle CastError for invalid ObjectId
        if (error.name === 'CastError' && error.kind === 'ObjectId') {
            return res.status(404).json({ message: 'Event not found with provided ID' });
        }
        console.error(error);
        res.status(500).json({ message: 'Server Error: Failed to fetch event details' });
    }
};

// @desc    Create a new event
// @route   POST /api/events
// @access  Private/Organizer (requires authentication)
const createEvent = async (req, res) => {
    // Only authenticated users can create events. The `protect` middleware ensures `req.user` is available.
    if (!req.user) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }

    const { title, description, date, location, category, totalSeats } = req.body;

    // Basic input validation
    if (!title || !description || !date || !location || !category || !totalSeats) {
        return res.status(400).json({ message: 'Please fill all required fields.' });
    }

    if (totalSeats <= 0) {
        return res.status(400).json({ message: 'Total seats must be a positive number.' });
    }

    try {
        const event = new Event({
            title,
            description,
            date,
            location,
            category,
            totalSeats,
            availableSeats: totalSeats, // Initialize availableSeats to totalSeats
            organizer: req.user._id // Assign the logged-in user as the organizer
        });

        const createdEvent = await event.save();
        res.status(201).json(createdEvent);
    } catch (error) {
        // Handle Mongoose validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(val => val.message);
            return res.status(400).json({ message: messages.join(', ') });
        }
        console.error(error);
        res.status(500).json({ message: 'Server Error: Could not create event.' });
    }
};

export { getEvents, getEventById, createEvent };
