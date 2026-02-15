import mongoose from 'mongoose';

const EventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true,
        maxlength: [100, 'Title cannot be more than 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Please add a description'],
        maxlength: [500, 'Description cannot be more than 500 characters']
    },
    date: {
        type: Date,
        required: [true, 'Please add a date']
    },
    location: {
        type: String,
        required: [true, 'Please add a location'],
        trim: true,
        maxlength: [100, 'Location cannot be more than 100 characters']
    },
    category: {
        type: String,
        required: [true, 'Please add a category'],
        enum: ['Conference', 'Workshop', 'Meetup', 'Webinar', 'Other'],
        default: 'Other'
    },
    totalSeats: {
        type: Number,
        required: [true, 'Please add total seats available'],
        min: [1, 'Event must have at least 1 seat']
    },
    availableSeats: {
        type: Number,
        default: function() { return this.totalSeats; } // Default to totalSeats on creation
    },
    organizer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Index for search fields
EventSchema.index({ title: 'text', description: 'text', location: 'text', category: 1, date: 1 });

const Event = mongoose.model('Event', EventSchema);

export default Event;
