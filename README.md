# Bellcorp Event Management Application

A production-ready, scalable, and modular MERN (MongoDB, Express.js, React, Node.js) Stack application for event management. This project is designed with clean architecture, industry best practices, and is easy to explain for interviews and video walkthroughs.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
  - [Running the Application](#running-the-application)
  - [Seeding Events](#seeding-events)
- [Deployment Instructions](#deployment-instructions)
- [Git Commit Suggestions](#git-commit-suggestions)
- [Interview Explanation Guide](#interview-explanation-guide)
  - [Architecture Explanation Summary](#architecture-explanation-summary)
  - [Database Relationship Explanation](#database-relationship-explanation)
  - [How to Explain This in an Interview](#how-to-explain-this-in-an-interview)
  - [Why This Design Is Scalable](#why-this-design-is-scalable)
  - [Common Interview Questions with Answers](#common-interview-questions-with-answers)
- [Scalability Improvement Suggestions](#scalability-improvement-suggestions)

---

## Features

1.  **Authentication**:
    *   User Registration & Login
    *   JWT token for secure authentication
    *   Protected routes
    *   Password hashing (bcryptjs)
    *   Clean error handling

2.  **Event Management**:
    *   List all events with pagination
    *   Search events by name (regex)
    *   Filter events by category, location, and date
    *   View detailed event information
    *   Dynamic available seats display
    *   Prevention of double registration
    *   Prevention of event overbooking

3.  **User Dashboard**:
    *   View all registered events
    *   Separate display for upcoming and past events
    *   Auto-sorting of events by date

4.  **Performance**:
    *   Efficient data fetching with query parameters for filtering
    *   Mongoose indexing for improved query performance
    *   Use of `lean()` for read-only queries
    *   Clean and optimized API responses

5.  **Security**:
    *   Robust input validation
    *   Middleware for protecting routes
    *   Appropriate HTTP status codes
    *   JWT token expiration handling

6.  **Clean Code Principles**:
    *   Adherence to MVC (Model-View-Controller) pattern
    *   Separation of concerns (no business logic in routes)
    *   Reusable React components
    *   DRY (Don't Repeat Yourself) principle
    *   Modern ES syntax, `async/await` for asynchronous operations
    *   Meaningful comments for complex logic

## Tech Stack

*   **Frontend**: React (Vite)
*   **Backend**: Node.js + Express
*   **Database**: MongoDB (Mongoose ODM)
*   **Authentication**: JWT + bcryptjs
*   **State Management**: React Context API
*   **Styling**: Plain CSS (easily extendable with Tailwind CSS or styled-components)
*   **HTTP Client**: Axios

## Project Structure

```
root/
│
├── server/
│   ├── config/
│   │   └── db.js                 # Database connection
│   ├── controllers/
│   │   ├── authController.js     # User authentication logic (register, login)
│   │   ├── eventController.js    # Event related logic (CRUD for events)
│   │   └── registrationController.js # Event registration logic
│   ├── middleware/
│   │   └── authMiddleware.js     # JWT authentication middleware
│   ├── models/
│   │   ├── User.js               # Mongoose User model
│   │   ├── Event.js              # Mongoose Event model
│   │   └── Registration.js       # Mongoose Registration model
│   ├── routes/
│   │   ├── authRoutes.js         # API routes for authentication
│   │   ├── eventRoutes.js        # API routes for events
│   │   └── registrationRoutes.js # API routes for event registration
│   ├── utils/
│   │   └── seedEvents.js         # Script to seed dummy event data
│   ├── .env.example              # Example environment variables for backend
│   ├── server.js                 # Main Express server application
│   └── package.json              # Backend dependencies and scripts
│
├── client/
│   ├── src/
│   │   ├── api/
│   │   │   └── axiosConfig.js    # Axios instance with JWT interceptor
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Navigation bar
│   │   │   ├── EventCard.jsx     # Reusable component for displaying event summaries
│   │   │   └── ProtectedRoute.jsx# HOC for protecting routes
│   │   ├── context/
│   │   │   └── AuthContext.jsx   # React Context for global authentication state
│   │   ├── pages/
│   │   │   ├── Login.jsx         # Login page
│   │   │   ├── Register.jsx      # Registration page
│   │   │   ├── Events.jsx        # Page to list and filter all events
│   │   │   ├── EventDetails.jsx  # Page to view single event details and register
│   │   │   └── Dashboard.jsx     # User dashboard to view registered events
│   │   ├── App.jsx               # Main React application component (routing)
│   │   └── main.jsx              # React app entry point
│   ├── .env.example              # Example environment variables for frontend
│   └── package.json              # Frontend dependencies and scripts
│
├── README.md                     # Project documentation
└── .gitignore                    # Specifies intentionally untracked files to ignore
```

---

## Setup Instructions

### Prerequisites

*   **Node.js**: Ensure you have Node.js (v18 or higher recommended) and npm installed.
*   **MongoDB**: A running MongoDB instance (local or cloud-hosted like MongoDB Atlas).

### Backend Setup

1.  **Navigate to the server directory**:
    ```bash
    cd bellcorp-event-management/server
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Create `.env` file**:
    Create a file named `.env` in the `server` directory based on `.env.example`.
    ```
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/bellcorp-event-management # Replace with your MongoDB URI
    JWT_SECRET=your_jwt_secret_key # Use a strong, unique secret key
    ```

### Frontend Setup

1.  **Navigate to the client directory**:
    ```bash
    cd bellcorp-event-management/client
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Create `.env` file**:
    Create a file named `.env` in the `client` directory based on `.env.example`.
    ```
    VITE_BACKEND_URL=http://localhost:5000/api # Replace with your backend API URL in production
    ```

### Running the Application

1.  **Start the Backend**:
    From the `server` directory:
    ```bash
    npm run dev
    ```
    The server will run on `http://localhost:5000`.

2.  **Start the Frontend**:
    From the `client` directory:
    ```bash
    npm run dev
    ```
    The React application will usually open in your browser at `http://localhost:5173` (or another available port).

### Seeding Events

You can populate your database with dummy event data using the seed script.
From the `server` directory:
```bash
npm run seed
```
This will delete existing `Users` and `Events` and create a dummy organizer user (`organizer@example.com`, password `password123`) and 20 sample events.

---

## Deployment Instructions

This application is set up to be easily deployable to Render (for the backend) and Vercel (for the frontend).

#### Backend (Render)

1.  **Create a new Web Service on Render**:
    *   Go to [Render Dashboard](https://dashboard.render.com/) and click "New Web Service".
    *   Connect your Git repository (GitHub, GitLab, Bitbucket).
    *   **Root Directory**: Set to `server/`.
    *   **Name**: Choose a unique name for your service (e.g., `bellcorp-events-api`).
    *   **Region**: Select a region close to your users.
    *   **Branch**: `main` or your primary branch.
    *   **Build Command**: `npm install`
    *   **Start Command**: `npm start`
    *   **Environment Variables**: Add your `MONGO_URI` and `JWT_SECRET` variables from your `.env` file. These should be protected in Render's environment settings.
    *   **Health Check Path**: `/` (or `/api/events` for a more specific check).
    *   Click "Create Web Service". Render will automatically deploy your backend.

2.  **Update Frontend `VITE_BACKEND_URL`**:
    Once your Render backend is deployed, copy the generated URL (e.g., `https://bellcorp-events-api.onrender.com`). You will need to update your frontend's `VITE_BACKEND_URL` environment variable with this URL.

#### Frontend (Vercel)

1.  **Create a new Project on Vercel**:
    *   Go to [Vercel Dashboard](https://vercel.com/dashboard) and click "New Project".
    *   Connect your Git repository.
    *   **Root Directory**: Set to `client/`.
    *   **Framework Preset**: Vercel should auto-detect "Vite".
    *   **Build Settings**: You might need to override the build command and output directory if Vercel doesn't detect Vite correctly:
        *   **Build Command**: `npm run build`
        *   **Output Directory**: `dist`
    *   **Environment Variables**: Add `VITE_BACKEND_URL` and set its value to the URL of your deployed Render backend (e.g., `https://bellcorp-events-api.onrender.com/api`).
    *   Click "Deploy". Vercel will build and deploy your React application.

---

### Git Commit Suggestions

Consistent and descriptive commit messages are crucial for maintainability and collaboration. Here's a suggested structure:

*   **feat**: (new feature)
    *   `feat: Implement user registration and login`
    *   `feat: Add event search and filter functionality`
    *   `feat: Integrate user dashboard with upcoming/past events`
*   **fix**: (bug fix)
    *   `fix: Resolve event overbooking issue with transactions`
    *   `fix: Correct password mismatch error during registration`
*   **docs**: (documentation changes)
    *   `docs: Update README with deployment instructions`
    *   `docs: Add API endpoint descriptions`
*   **style**: (formatting, missing semicolons, etc.; no code change)
    *   `style: Format codebase with Prettier`
    *   `style: Adjust component indentation`
*   **refactor**: (refactoring production code, e.g., renaming a variable)
    *   `refactor: Improve AuthContext logic for better readability`
    *   `refactor: Extract event filtering logic into a helper function`
*   **test**: (adding missing tests, refactoring tests; no production code change)
    *   `test: Add unit tests for auth controller`
*   **chore**: (maintainance, e.g., updating dependencies)
    *   `chore: Update frontend dependencies`
    *   `chore: Configure Nodemon for server restarts`
    *   `chore: Add .env.example files`

- Include token expiration handling
```

---

## Interview Explanation Guide

This section is designed to help you articulate the design and architectural choices of this project during interviews or video walkthroughs.

### Architecture Explanation Summary

This is a MERN stack application adhering to a **Clean Architecture** and **MVC (Model-View-Controller)** pattern on the backend, while the frontend utilizes a **component-based architecture** with React.

*   **Frontend (Client)**:
    *   Developed with **React (Vite)** for a fast development experience and optimized builds.
    *   Utilizes **React Router DOM** for declarative routing.
    *   **Context API (`AuthContext`)** is used for global state management, specifically for user authentication status, avoiding prop drilling and making authentication logic centralized and reusable.
    *   **Axios** is configured with an interceptor to automatically attach JWT tokens to outgoing requests, streamlining authenticated API calls.
    *   Components are designed to be **reusable** (`EventCard`, `Navbar`, `ProtectedRoute`), promoting modularity and maintainability.
    *   Pages (`Login`, `Register`, `Events`, `EventDetails`, `Dashboard`) encapsulate specific functionalities and user flows.

*   **Backend (Server)**:
    *   Built with **Node.js and Express.js** for a lightweight and efficient API.
    *   Follows **MVC pattern**:
        *   **Models** (`User`, `Event`, `Registration`) define the data schemas and interactions with MongoDB using Mongoose. They include schema validations and pre-save hooks (e.g., for password hashing).
        *   **Controllers** (`authController`, `eventController`, `registrationController`) contain the core business logic, processing requests, interacting with models, and preparing responses. This ensures "no business logic inside routes."
        *   **Routes** (`authRoutes`, `eventRoutes`, `registrationRoutes`) define the API endpoints and delegate requests to the appropriate controller functions.
    *   **Middleware (`authMiddleware`)** centralizes cross-cutting concerns like JWT authentication and authorization, protecting routes effectively.
    *   **MongoDB (Mongoose)** serves as the NoSQL database, offering flexibility and scalability.
    *   **JWT (JSON Web Tokens)** are used for stateless authentication, enhancing scalability by removing server-side session storage.
    *   **Bcryptjs** ensures secure password hashing.
    *   **Environment variables (`dotenv`)** are used for sensitive configurations, promoting security and ease of deployment across environments.

### Database Relationship Explanation

The application uses three main models with the following relationships in a MongoDB (NoSQL) environment, which often involves embedding or referencing documents:

1.  **User Model**: Represents application users.
    *   Fields: `name`, `email`, `password`, `createdAt`.
    *   `email` is `unique` for identification.
    *   `password` is stored as a hashed value using `bcryptjs`.

2.  **Event Model**: Represents an event in the system.
    *   Fields: `title`, `description`, `date`, `location`, `category`, `totalSeats`, `availableSeats`, `organizer`, `createdAt`.
    *   `organizer`: A `mongoose.Schema.Types.ObjectId` reference to the `User` model, indicating which user created/organized the event. This is a **one-to-many** relationship (one user can organize many events).
    *   `totalSeats` and `availableSeats` manage capacity.
    *   Indexes are defined on `title`, `description`, `location`, `category`, and `date` to optimize search and filtering queries.

3.  **Registration Model**: Links a user to an event they have registered for.
    *   Fields: `user`, `event`, `registrationDate`.
    *   `user`: A `mongoose.Schema.Types.ObjectId` reference to the `User` model.
    *   `event`: A `mongoose.Schema.Types.ObjectId` reference to the `Event` model.
    *   This creates a **many-to-many** relationship between `Users` and `Events` (a user can register for many events, and an event can have many registrations).
    *   A unique compound index `{ user: 1, event: 1 }` prevents a user from registering for the same event multiple times.

### How to Explain This in an Interview

When explaining this project, emphasize your understanding of full-stack development, architectural patterns, and best practices:

*   **Start with the "Why"**: "I built this event management application to demonstrate a production-ready MERN stack, focusing on clean architecture, scalability, and security."
*   **High-Level Overview**: "The frontend is a React application built with Vite for performance, managing global state with Context API and routing. The backend is an Express.js API, following MVC, connected to MongoDB, and secured with JWT authentication."
*   **Dive into Key Features/Challenges**:
    *   **Authentication**: Explain JWT flow, bcrypt hashing, protected routes via middleware.
    *   **Event Management**: Discuss search/filter (query parameters, Mongoose indexing), pagination, and the atomicity for managing `availableSeats` and preventing double-booking using transactions.
    *   **User Dashboard**: How user-specific data is fetched and categorized.
*   **Architectural Decisions**:
    *   **Clean Architecture/MVC**: Explain separation of concerns (models, controllers, routes, middleware) and why it's beneficial (testability, maintainability, scalability).
    *   **Stateless Authentication (JWT)**: Why it's good for scalability (no server-side sessions).
    *   **Database Design**: Discuss the schema, relationships (one-to-many, many-to-many), and indexing for performance.
*   **Best Practices**: Mention input validation, error handling, environment variables, modern JS features (`async/await`), and modular code.
*   **Deployment**: Briefly touch upon how it's set up for deployment on platforms like Render and Vercel, demonstrating an understanding of the full SDLC.
*   **Scalability/Performance**: Reference `lean()` for read operations, database indexing, and efficient API design.

### Why This Design Is Scalable

1.  **Stateless Backend with JWT**: Each request carries its authentication token, eliminating the need for server-side session storage. This makes horizontal scaling (adding more server instances) straightforward, as any server can handle any request.
2.  **Modular Architecture (MVC)**:
    *   **Separation of Concerns**: Allows different parts of the application to be developed, tested, and scaled independently. For example, you can optimize a controller without affecting the model or routing layer.
    *   **Microservices Potential**: The well-defined boundaries between features (e.g., `auth`, `events`, `registrations`) make it easier to refactor into microservices if scaling demands it in the future.
3.  **MongoDB (NoSQL)**:
    *   **Horizontal Scalability**: MongoDB is designed for horizontal scaling through sharding, allowing it to handle large volumes of data and traffic by distributing data across multiple servers.
    *   **Flexible Schema**: Adapts well to evolving data requirements without complex migrations.
4.  **Database Indexing and `lean()`**:
    *   **Indexing**: Critical fields like `title`, `description`, `location`, `category`, and `date` in the `Event` model are indexed, drastically speeding up query performance for searches and filters.
    *   **`lean()` Queries**: For read-only operations where Mongoose document tracking is not needed, `lean()` significantly reduces memory overhead and improves query speed.
5.  **Efficient API Design**:
    *   **Pagination**: Prevents overwhelming the server and client with large datasets, fetching only what's necessary.
    *   **Query Parameters**: For search and filtering, allowing the client to request specific data efficiently.
    *   **Optimistic Updates (Frontend)**: While not explicitly implemented in basic forms here, a scalable frontend would leverage optimistic UI updates to enhance perceived performance.
6.  **Containerization Ready**: The clear separation between frontend and backend makes it ideal for deployment in containers (Docker) and orchestration with Kubernetes, enabling efficient resource management and auto-scaling.

### Common Interview Questions with Answers

1.  **Q: How do you handle authentication in this application?**
    *   **A:** "Authentication is handled using JWT (JSON Web Tokens). When a user logs in, the server generates a JWT, signs it with a secret key, and sends it back to the client. The client stores this token (e.g., in `localStorage`) and includes it in the `Authorization` header of subsequent requests. On the server, a `protect` middleware verifies the token's authenticity and expiration, extracting the user ID to attach to the `req` object, thus protecting routes."

2.  **Q: How do you prevent double registration or overbooking for events?**
    *   **A:** "For double registration, I use a unique compound index on the `user` and `event` fields in the `Registration` schema. This ensures that the database itself prevents a user from having more than one registration for the same event. For overbooking, I employ MongoDB transactions. When a user attempts to register, I atomically decrement the `availableSeats` only if `availableSeats` is greater than 0. If the decrement fails (meaning `availableSeats` was already 0 or less), the transaction is aborted, preventing overbooking. This ensures data consistency even with concurrent requests."

3.  **Q: Explain the folder structure and why you chose it.**
    *   **A:** "The folder structure follows a clear separation of concerns, aligning with Clean Architecture and MVC principles.
        *   **`server/`**: Divided into `config`, `controllers`, `middleware`, `models`, `routes`, `utils` to logically group backend concerns. Controllers handle business logic, models define data, routes define API endpoints, and middleware handles cross-cutting tasks like authentication.
        *   **`client/src/`**: Organized by `api`, `components`, `context`, `pages`. `api` for API calls, `components` for reusable UI elements, `context` for global state, and `pages` for full-page views.
        This modularity makes the codebase easier to navigate, maintain, test, and scale, as changes in one area are less likely to impact others."

4.  **Q: How do you ensure the application is performant?**
    *   **A:** "Performance is addressed at several layers:
        *   **Database**: Using Mongoose indexing on frequently queried fields (`title`, `description`, `location`, `category`, `date`) significantly speeds up read operations. Employing `.lean()` for read-only queries bypasses Mongoose's document overhead, improving response times.
        *   **API**: Implementing pagination and allowing search/filter via query parameters ensures that only necessary data is fetched, reducing payload size and server load.
        *   **Frontend**: React's component-based nature promotes efficient re-renders. Vite provides fast cold starts and optimized builds."

5.  **Q: How would you scale this application further if it experienced high traffic?**
    *   **A:** "For increased traffic, I'd consider:
        *   **Horizontal Scaling**: Deploying multiple instances of the stateless Express backend behind a load balancer.
        *   **Database Sharding**: For MongoDB, implementing sharding to distribute data across multiple clusters, handling larger datasets and higher write/read throughput.
        *   **Caching**: Introducing a caching layer (e.g., Redis) for frequently accessed, less dynamic data (like event listings) to reduce database load.
        *   **CDN**: Using a Content Delivery Network for frontend assets to reduce latency globally.
        *   **Optimizing Queries**: Continuously monitoring and optimizing database queries and indexes.
        *   **Background Jobs**: Moving non-critical, long-running tasks (e.g., sending email notifications) to a separate queue and worker process to free up the main API thread."

---

## Scalability Improvement Suggestions

Here are some suggestions for further improving the scalability of the application:

1.  **Implement a Caching Layer**:
    *   Integrate Redis or Memcached for caching frequently accessed data (e.g., event listings, specific event details) to reduce database load and improve response times.

2.  **Separate Read/Write Concerns (CQRS)**:
    *   For very high-traffic scenarios, consider Command Query Responsibility Segregation, where read operations are handled by optimized read models (possibly materialized views) separate from write operations.

3.  **Message Queues for Asynchronous Tasks**:
    *   Use RabbitMQ or Kafka for handling background tasks like sending email notifications, processing analytical data, or performing complex data aggregations asynchronously. This prevents blocking the main request-response cycle.

4.  **Frontend Performance Optimization**:
    *   **Code Splitting/Lazy Loading**: Use React's `lazy` and `Suspense` to load components only when needed, reducing initial bundle size.
    *   **Image Optimization**: Implement responsive images and optimize image delivery (e.g., using a CDN).
    *   **Virtualization**: For very long lists of events, use libraries like `react-window` or `react-virtualized` to render only visible items, improving performance.

5.  **Advanced Monitoring and Alerting**:
    *   Set up comprehensive monitoring for both frontend (e.g., Web Vitals) and backend (e.g., server load, API response times, database performance) with tools like Prometheus, Grafana, or New Relic. Implement alerts for unusual activity.

6.  **Containerization and Orchestration**:
    *   Containerize the backend and frontend using Docker. Deploying with Kubernetes would enable advanced features like auto-scaling, self-healing, and blue/green deployments.

7.  **Rate Limiting**:
    *   Implement rate limiting on API endpoints (especially authentication and registration) to prevent abuse and protect against DoS attacks.

8.  **Database Connection Pooling**:
    *   Ensure Mongoose's connection pooling is configured optimally for the expected load to manage database connections efficiently.

9.  **Serverless Functions**:
    *   Consider offloading specific, isolated functionalities (e.g., image uploads, PDF generation) to serverless functions (AWS Lambda, Google Cloud Functions) to benefit from auto-scaling and pay-per-use models.

- Include token expiration handling
```
