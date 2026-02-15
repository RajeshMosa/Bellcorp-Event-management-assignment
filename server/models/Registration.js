import mongoose from 'mongoose';

const RegistrationSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },
    registrationDate: {
        type: Date,
        default: Date.now
    }
});

// Ensure a user can only register for an event once
RegistrationSchema.index({ user: 1, event: 1 }, { unique: true });

const Registration = mongoose.model('Registration', RegistrationSchema);

export default Registration;
