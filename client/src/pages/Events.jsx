import React, { useState, useEffect } from 'react';
import API from '../api/axiosConfig';
import EventCard from '../components/EventCard';

const Events = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const [pages, setPages] = useState(1);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [location, setLocation] = useState('');
    const [date, setDate] = useState(''); // YYYY-MM-DD
    const [showPastEvents, setShowPastEvents] = useState(false);

    const categories = ['All', 'Conference', 'Workshop', 'Meetup', 'Webinar', 'Other'];

    const fetchEvents = async () => {
        setLoading(true);
        setError(null);
        try {
            const { data } = await API.get('/events', {
                params: {
                    pageNumber: page,
                    search,
                    category: category === 'All' ? '' : category,
                    location,
                    date,
                    showPast: showPastEvents
                },
            });
            setEvents(data.events);
            setPages(data.pages);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch events');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, [page]); // Refetch when page changes

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setPage(1); // Reset to first page on new search/filter
        fetchEvents();
    };

    const handleClearFilters = () => {
        setSearch('');
        setCategory('All');
        setLocation('');
        setDate('');
        setShowPastEvents(false);
        setPage(1);
        fetchEvents();
    };


    return (
        <div className="container">
            <h1>Events</h1>
            <form onSubmit={handleSearchSubmit} className="filter-controls">
                <div className="form-group">
                    <input
                        type="text"
                        placeholder="Search by title or description"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <select value={category} onChange={(e) => setCategory(e.target.value)}>
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <input
                        type="text"
                        placeholder="Location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                    />
                </div>
                <div className="form-group" style={{display: 'flex', alignItems: 'center'}}>
                    <input
                        type="checkbox"
                        id="showPast"
                        checked={showPastEvents}
                        onChange={(e) => setShowPastEvents(e.target.checked)}
                        style={{width: 'auto', marginRight: '5px'}}
                    />
                    <label htmlFor="showPast" style={{marginBottom: '0'}}>Show Past Events</label>
                </div>
                <div className="form-group">
                    <button type="submit">Apply Filters</button>
                </div>
                <div className="form-group">
                    <button type="button" onClick={handleClearFilters}>Clear Filters</button>
                </div>
            </form>


            {loading ? (
                <div>Loading events...</div>
            ) : error ? (
                <div className="alert alert-danger">{error}</div>
            ) : events.length === 0 ? (
                <div>No events found.</div>
            ) : (
                <>
                    <div className="event-list">
                        {events.map((event) => (
                            <EventCard key={event._id} event={event} />
                        ))}
                    </div>
                    <div className="pagination">
                        {[...Array(pages).keys()].map((x) => (
                            <button
                                key={x + 1}
                                onClick={() => setPage(x + 1)}
                                className={x + 1 === page ? 'active' : ''}
                            >
                                {x + 1}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default Events;
