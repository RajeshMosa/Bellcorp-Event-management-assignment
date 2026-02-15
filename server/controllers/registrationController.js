import Registration from '../models/Registration.js';
import Event from '../models/Event.js';
import mongoose from 'mongoose';

// @desc    Register user for an event
// @route   POST /api/registrations
// @access  Private
const registerForEvent = async (req, res) => {
    const { eventId } = req.body;
    const userId = req.user._id; // From authMiddleware

    // Input validation
    if (!eventId) {
        return res.status(400).json({ message: 'Event ID is required' });
    }

    // Use a transaction to ensure atomicity for preventing overbooking and double registration
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const event = await Event.findById(eventId).session(session);

        if (!event) {
            await session.abortTransaction();
            session.endSession();
            return res.status(404).json({ message: 'Event not found' });
        }

        // Check if event date is in the past
        if (event.date < new Date()) {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).json({ message: 'Cannot register for a past event' });
        }

        // Check for double registration
        const existingRegistration = await Registration.findOne({ user: userId, event: eventId }).session(session);
        if (existingRegistration) {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).json({ message: 'You are already registered for this event' });
        }

        // Check for available seats
        // Atomically decrement availableSeats
        const updatedEvent = await Event.findOneAndUpdate(
            { _id: eventId, availableSeats: { $gt: 0 } },
            { $inc: { availableSeats: -1 } },
            { new: true, session: session }
        );

        if (!updatedEvent) {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).json({ message: 'No available seats for this event or event not found' });
        }

        // Create new registration
        const registration = new Registration({
            user: userId,
            event: eventId,
        });

        await registration.save({ session: session });

        await session.commitTransaction();
        session.endSession();

        res.status(201).json({ message: 'Successfully registered for the event', registration });
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        console.error(error);
        if (error.code === 11000) { // Duplicate key error from unique index
            return res.status(400).json({ message: 'You are already registered for this event (duplicate key error)' });
        }
        res.status(500).json({ message: 'Server Error: Could not register for event' });
    }
};

// @desc    Get all events a user has registered for
// @route   GET /api/registrations/myevents
// @access  Private
const getUserRegistrations = async (req, res) => {
    try {
        const userId = req.user._id;

        const registrations = await Registration.find({ user: userId })
            .populate({
                path: 'event',
                select: 'title description date location category totalSeats availableSeats',
                populate: {
                    path: 'organizer',
                    select: 'name email'
                }
            })
            .sort({ 'event.date': 1 }) // Sort by event date
            .lean();

        // Categorize events into upcoming and past
        const now = new Date();
        const upcomingEvents = [];
        const pastEvents = [];

        registrations.forEach(reg => {
            if (reg.event.date >= now) {
                upcomingEvents.push(reg.event);
            } else {
                pastEvents.push(reg.event);
            }
        });

        res.json({ upcomingEvents, pastEvents });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error: Could not fetch user registrations' });
    }
};

export { registerForEvent, getUserRegistrations };
