import React, { useState, useEffect } from 'react';
import API from '../api/axiosConfig';
import { useAuth } from '../context/AuthContext';
import EventCard from '../components/EventCard'; // Reuse EventCard for registered events

const Dashboard = () => {
    const { user } = useAuth();
    const [upcomingEvents, setUpcomingEvents] = useState([]);
    const [pastEvents, setPastEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (user) {
            const fetchUserRegistrations = async () => {
                try {
                    setLoading(true);
                    const { data } = await API.get('/registrations/myevents');
                    setUpcomingEvents(data.upcomingEvents);
                    setPastEvents(data.pastEvents);
                } catch (err) {
                    setError(err.response?.data?.message || 'Failed to fetch registered events');
                } finally {
                    setLoading(false);
                }
            };
            fetchUserRegistrations();
        } else {
            setLoading(false);
            setError('Please log in to view your dashboard.');
        }
    }, [user]);

    if (loading) return <div>Loading dashboard...</div>;
    if (error) return <div className="alert alert-danger">{error}</div>;

    return (
        <div className="container">
            <h1>My Dashboard</h1>

            <h2>Upcoming Events</h2>
            {upcomingEvents.length === 0 ? (
                <p>You have no upcoming registered events.</p>
            ) : (
                <div className="event-list">
                    {upcomingEvents.map((event) => (
                        <EventCard key={event._id} event={event} />
                    ))}
                </div>
            )}

            <h2 style={{marginTop: '2rem'}}>Past Events</h2>
            {pastEvents.length === 0 ? (
                <p>You have no past registered events.</p>
            ) : (
                <div className="event-list">
                    {pastEvents.map((event) => (
                        <EventCard key={event._id} event={event} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
