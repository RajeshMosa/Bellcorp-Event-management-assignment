import React from 'react';
import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
    const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });

    return (
        <div className="event-card">
            <h3>{event.title}</h3>
            <p><strong>Category:</strong> {event.category}</p>
            <p><strong>Date:</strong> {formattedDate}</p>
            <p><strong>Location:</strong> {event.location}</p>
            <p><strong>Available Seats:</strong> {event.availableSeats !== undefined ? event.availableSeats : 'N/A'}</p>
            <Link to={`/events/${event._id}`} className="details-button">
                View Details
            </Link>
        </div>
    );
};

export default EventCard;
