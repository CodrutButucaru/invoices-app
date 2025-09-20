# Invoices App

A full-stack demo application for managing invoices, built with:

- **Backend**: [NestJS](https://nestjs.com/) + [Prisma ORM](https://www.prisma.io/) + [PostgreSQL](https://www.postgresql.org/)
- **Frontend**: [React](https://react.dev/) + [Vite](https://vitejs.dev/) + [Redux Toolkit](https://redux-toolkit.js.org/) + [TailwindCSS](https://tailwindcss.com/)
- **Tests**: Jest (unit tests), Playwright (E2E)

# Features

- JWT-based authentication (`/login`)
- Invoice listing (`/invoices`)
- Invoice details (`/invoices/:id`)
- Search and filtering
- Pagination
- Request logging middleware
- Pagination middleware
- Global exception handling
- Modern UI with React + Tailwind
- Unit tests (Jest)
- End-to-end tests (Playwright)


# Demo seeded user:

Email: test@example.com
Password: password123


# Setup

### 1. Prerequisites
- Node.js >= 18
- npm or yarn
- Docker (for PostgreSQL)

### 2. Backend (NestJS + Prisma)

1. Go to the **server** folder:
    cd server

2. Create a .env file based on .env.example:

    DATABASE_URL="postgresql://postgres:postgres@localhost:5432/invoices"
    JWT_SECRET="supersecret"
    PORT=3000

3. Start PostgreSQL using Docker:

    docker-compose up -d

4. Run migrations and seed data:

    npx prisma migrate dev
    npx prisma db seed

5. Start the backend server:

    npm run start:dev

API will be available at: http://localhost:3000


### 3. Frontend (React + Vite)

1. Go to the client folder:
    cd client

2. Install dependencies:
    npm install

3. Start the development server:
    npm run dev

Frontend will be available at: http://localhost:5173


### 4. Testing

1. Backend unit tests (Jest):
    cd server
    npm run test

2. Frontend end-to-end tests (Playwright):
    cd client
    npm run e2e


### 5. Project Structure:

invoices-app/
│
├── client/            # React + Vite frontend
│   ├── src/
│   │   ├── features/  # Redux slices
│   │   ├── routes/    # Protected routes
│   │   ├── pages/     # Pages (Invoices, Login, etc.)
│   │   ├── lib/       # API client and utils
│   │   └── components # Reusable components
│   └── tests/         # Playwright tests
│
├── server/            # NestJS backend
│   ├── src/
│   │   ├── auth/      # Authentication (JWT)
│   │   ├── invoices/  # Invoices module
│   │   ├── common/    # Middleware and filters
│   │   └── prisma/    # Prisma service
│   └── prisma/        # Schema and seed
│
└── README.md


### 6. Bonus Features Implemented:

- Pagination middleware
- Logging middleware
- Global exception handling
- Unit tests (Jest)
- E2E tests (Playwright)