import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs'; // For hashing password of dummy user
import User from '../models/User.js';
import Event from '../models/Event.js';
import connectDB from '../config/db.js';

dotenv.config();
connectDB(); // Connect to MongoDB

const seedEvents = async () => {
    try {
        await User.deleteMany();
        await Event.deleteMany();

        console.log('Old data destroyed.');

        // Create a dummy user to be the organizer
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password123', salt);

        const dummyUser = await User.create({
            name: 'Event Organizer',
            email: 'organizer@example.com',
            password: hashedPassword,
        });

        const events = [
            {
                title: 'Tech Innovations Summit 2026',
                description: 'A global summit on the latest technology innovations and trends.',
                date: new Date('2026-03-15T09:00:00Z'),
                location: 'San Francisco, CA',
                category: 'Conference',
                totalSeats: 200,
                organizer: dummyUser._id,
            },
            {
                title: 'Web Development Workshop: React Hooks',
                description: 'An intensive workshop on mastering React Hooks for modern web applications.',
                date: new Date('2026-04-10T10:00:00Z'),
                location: 'Online',
                category: 'Workshop',
                totalSeats: 50,
                organizer: dummyUser._id,
            },
            {
                title: 'AI & Machine Learning Meetup',
                description: 'Monthly meetup for AI and ML enthusiasts. This month: Generative AI.',
                date: new Date('2026-03-20T18:30:00Z'),
                location: 'New York, NY',
                category: 'Meetup',
                totalSeats: 75,
                organizer: dummyUser._id,
            },
            {
                title: 'Cybersecurity Webinar: Staying Safe Online',
                description: 'Learn best practices for cybersecurity in a remote work environment.',
                date: new Date('2026-05-01T14:00:00Z'),
                location: 'Online',
                category: 'Webinar',
                totalSeats: 300,
                organizer: dummyUser._id,
            },
            {
                title: 'Digital Marketing Conference 2026',
                description: 'Explore the future of digital marketing with industry leaders.',
                date: new Date('2026-06-05T09:00:00Z'),
                location: 'London, UK',
                category: 'Conference',
                totalSeats: 150,
                organizer: dummyUser._id,
            },
            {
                title: 'Mobile App Design Workshop',
                description: 'Hands-on workshop to design user-friendly mobile applications.',
                date: new Date('2026-04-25T10:00:00Z'),
                location: 'Berlin, Germany',
                category: 'Workshop',
                totalSeats: 40,
                organizer: dummyUser._id,
            },
            {
                title: 'Data Science Practitioners Meetup',
                description: 'Networking and knowledge sharing for data scientists.',
                date: new Date('2026-04-15T19:00:00Z'),
                location: 'Seattle, WA',
                category: 'Meetup',
                totalSeats: 60,
                organizer: dummyUser._id,
            },
            {
                title: 'Cloud Computing Fundamentals Webinar',
                description: 'An introduction to AWS, Azure, and Google Cloud Platform.',
                date: new Date('2026-05-10T11:00:00Z'),
                location: 'Online',
                category: 'Webinar',
                totalSeats: 250,
                organizer: dummyUser._id,
            },
            {
                title: 'Blockchain & Crypto Summit',
                description: 'Delving into the future of decentralized technologies.',
                date: new Date('2026-07-20T09:00:00Z'),
                location: 'Dubai, UAE',
                category: 'Conference',
                totalSeats: 180,
                organizer: dummyUser._id,
            },
            {
                title: 'JavaScript ESNext Features Workshop',
                description: 'Master the latest features in JavaScript for better code.',
                date: new Date('2026-05-30T09:30:00Z'),
                location: 'Online',
                category: 'Workshop',
                totalSeats: 70,
                organizer: dummyUser._id,
            },
            {
                title: 'Product Management Forum',
                description: 'Discussions on product strategy and roadmap development.',
                date: new Date('2026-08-12T10:00:00Z'),
                location: 'Austin, TX',
                category: 'Other',
                totalSeats: 90,
                organizer: dummyUser._id,
            },
            {
                title: 'UX/UI Design Trends Webinar',
                description: 'Explore the latest trends in user experience and interface design.',
                date: new Date('2026-06-18T15:00:00Z'),
                location: 'Online',
                category: 'Webinar',
                totalSeats: 200,
                organizer: dummyUser._id,
            },
            {
                title: 'DevOps & Kubernetes Conference',
                description: 'Scaling applications with containerization and continuous delivery.',
                date: new Date('2026-09-01T09:00:00Z'),
                location: 'Amsterdam, Netherlands',
                category: 'Conference',
                totalSeats: 220,
                organizer: dummyUser._id,
            },
            {
                title: 'Python for Data Analysis Workshop',
                description: 'Hands-on training for data manipulation and analysis using Python.',
                date: new Date('2026-07-10T09:00:00Z'),
                location: 'Online',
                category: 'Workshop',
                totalSeats: 80,
                organizer: dummyUser._id,
            },
            {
                title: 'Frontend Frameworks Comparison Meetup',
                description: 'A debate and discussion on React vs Vue vs Angular.',
                date: new Date('2026-06-22T18:00:00Z'),
                location: 'Boston, MA',
                category: 'Meetup',
                totalSeats: 55,
                organizer: dummyUser._id,
            },
            {
                title: 'E-commerce Strategies Summit',
                description: 'Unlock growth for your online business.',
                date: new Date('2026-10-01T09:00:00Z'),
                location: 'Sydney, Australia',
                category: 'Conference',
                totalSeats: 170,
                organizer: dummyUser._id,
            },
            {
                title: 'Backend API Development with Node.js',
                description: 'Build robust RESTful APIs using Node.js and Express.',
                date: new Date('2026-08-20T10:00:00Z'),
                location: 'Online',
                category: 'Workshop',
                totalSeats: 65,
                organizer: dummyUser._id,
            },
            {
                title: 'IoT & Edge Computing Webinar',
                description: 'Exploring the future of connected devices.',
                date: new Date('2026-09-15T14:00:00Z'),
                location: 'Online',
                category: 'Webinar',
                totalSeats: 190,
                organizer: dummyUser._id,
            },
            {
                title: 'Game Development Expo',
                description: 'Showcase of indie games and workshops on game design.',
                date: new Date('2026-11-05T10:00:00Z'),
                location: 'Los Angeles, CA',
                category: 'Other',
                totalSeats: 250,
                organizer: dummyUser._id,
            },
            {
                title: 'Past Event Example',
                description: 'This event happened in the past and should not be shown as upcoming.',
                date: new Date('2025-01-01T10:00:00Z'),
                location: 'Pastville, P.A.',
                category: 'Other',
                totalSeats: 100,
                organizer: dummyUser._id,
            },
        ];

        await Event.insertMany(events.map(event => ({ ...event, availableSeats: event.totalSeats })));

        console.log('Data seeded successfully!');
        process.exit();
    } catch (error) {
        console.error(`Error seeding data: ${error.message}`);
        process.exit(1);
    }
};

seedEvents();
