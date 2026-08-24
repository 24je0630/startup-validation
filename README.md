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

## Current Development Stage
**Stage 1** - Project Architecture and Initial Setup Completed.
