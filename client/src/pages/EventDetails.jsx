import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axiosConfig';
import { useAuth } from '../context/AuthContext';

const EventDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [registrationMessage, setRegistrationMessage] = useState(null);
    const [registrationError, setRegistrationError] = useState(null);

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                setLoading(true);
                const { data } = await API.get(`/events/${id}`);
                setEvent(data);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to fetch event details');
            } finally {
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id]);

    const handleRegister = async () => {
        if (!user) {
            navigate('/login'); // Redirect to login if not authenticated
            return;
        }

        try {
            setRegistrationError(null);
            setRegistrationMessage(null);
            await API.post('/registrations', { eventId: id });
            setRegistrationMessage('Successfully registered for the event!');
            // Refresh event details to update available seats
            const { data } = await API.get(`/events/${id}`);
            setEvent(data);
        } catch (err) {
            setRegistrationError(err.response?.data?.message || 'Failed to register for event');
        }
    };

    if (loading) return <div>Loading event details...</div>;
    if (error) return <div className="alert alert-danger">{error}</div>;
    if (!event) return <div className="alert alert-danger">Event not found.</div>;

    const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });

    // Check if the event date is in the past
    const isPastEvent = new Date(event.date) < new Date();

    return (
        <div className="container event-details">
            <h1>{event.title}</h1>
            <p><strong>Organizer:</strong> {event.organizer?.name || 'N/A'}</p>
            <p><strong>Category:</strong> {event.category}</p>
            <p><strong>Date:</strong> {formattedDate}</p>
            <p><strong>Location:</strong> {event.location}</p>
            <p><strong>Description:</strong> {event.description}</p>
            <p><strong>Total Seats:</strong> {event.totalSeats}</p>
            <p><strong>Available Seats:</strong> {event.remainingSeats}</p>

            {registrationMessage && <div className="alert alert-success">{registrationMessage}</div>}
            {registrationError && <div className="alert alert-danger">{registrationError}</div>}

            {user ? (
                isPastEvent ? (
                    <p className="alert alert-info">This event has already occurred.</p>
                ) : event.remainingSeats > 0 ? (
                    <button onClick={handleRegister} className="form-group-button">
                        Register for this Event
                    </button>
                ) : (
                    <p className="alert alert-danger">This event is fully booked.</p>
                )
            ) : (
                <p className="alert alert-info">Please <Link to="/login">log in</Link> to register for this event.</p>
            )}

            <button onClick={() => navigate('/events')} className="form-group-button" style={{ marginTop: '1rem' }}>
                Back to Events
            </button>
        </div>
    );
};

export default EventDetails;
