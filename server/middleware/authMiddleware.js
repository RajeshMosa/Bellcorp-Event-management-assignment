import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Get token from header
            token = req.headers.authorization.split(' ')[1];

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Get user from the token
            req.user = await User.findById(decoded.id).select('-password');

            next();
        } catch (error) {
            console.error(error);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

const authorizeOrganizer = (req, res, next) => {
    // Assuming a user can be an organizer or not,
    // or we might have roles. For simplicity, let's say
    // any authenticated user can create an event for now.
    // If we had roles, we would check req.user.role === 'organizer'
    if (req.user) {
        next();
    } else {
        res.status(403).json({ message: 'Not authorized as an organizer' });
    }
};

export { protect, authorizeOrganizer };
