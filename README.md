# Startup Validation Platform

**Validate your startup idea before you build it.**

## Project Description
A platform designed to help founders validate their startup ideas by presenting them to a community, gathering feedback, and analyzing validation metrics. 

## Technology Stack
- **Frontend**: React, Vite, Tailwind CSS, React Router, Axios, Lucide React
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL (Prisma ORM planned)

## Current Project Structure
```
startup-validation/
├── client/              # React frontend application
├── server/              # Express backend application
├── prisma/              # Prisma schema and migrations (placeholder)
├── .env.example         # Example environment variables
├── .gitignore           # Git ignore rules
├── docker-compose.yml   # Docker compose configuration
└── README.md            # This documentation
```

## Database Setup
This project uses PostgreSQL and Prisma ORM.

1. Create a PostgreSQL database locally or on a cloud provider.
2. Update the `.env` file in the root with your credentials:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/startup_validation?schema=public"
```
3. Generate the Prisma Client:
```bash
cd server
npx prisma generate
```
4. Create and run migrations:
```bash
cd server
npx prisma migrate dev --name initial_schema
```
5. Seed the database with sample data:
```bash
cd server
npx prisma db seed
```

## How to Install Dependencies
**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd client
npm install
```

## How to Run Backend
```bash
cd server
npm run dev
```
The backend server runs on `http://localhost:5001` by default.

## How to Run Frontend
```bash
cd client
npm run dev
```
The frontend server runs on `http://localhost:5173` by default.

## Health-Check Endpoint
You can verify the backend is running by navigating to:
`http://localhost:5001/api/health`

## Authentication & Authorization
Stage 3 adds robust authentication and authorization using JWT, bcrypt, and Zod.
- **Registration**: `POST /api/auth/register` (name, username, email, password)
- **Login**: `POST /api/auth/login` (email/username, password)
- **Current User**: `GET /api/auth/me`
- **Logout**: `POST /api/auth/logout`

Environment Variables Required:
```env
JWT_SECRET=your-development-secret
```
Frontend state is managed by `AuthContext` and restricts access to `/dashboard` and `/profile`.

## Current Development Stage
**Stage 3** - Authentication and Authorization Completed.
