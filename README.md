# NEXORA — Full-stack SaaS starter

Includes the React/Vite frontend, Express API, MongoDB/Mongoose models, JWT authentication, and project CRUD.

## Requirements
- Node.js 20.19+ (or a current Node.js LTS) and npm
- MongoDB locally, MongoDB Atlas, or Docker Desktop

## Setup (Windows PowerShell)
1. Extract this ZIP and open the `NEXORA_SaaS_Starter` folder in VS Code.
2. Install frontend packages: `npm.cmd install`
3. Install backend packages: `npm.cmd --prefix server install`
4. Copy `server/.env.example` to `server/.env`. Keep the example values for local MongoDB. Change `JWT_SECRET` to a long random secret.
5. Start MongoDB using Docker Desktop: `docker compose up -d` (or use your MongoDB Atlas connection string as `MONGODB_URI` in `server/.env`).
6. Start both frontend and backend from the project root: `npm.cmd run dev`
7. Open `http://localhost:5173`. API health: `http://localhost:5000/api/health`.

## Features connected
- Signup and login API with bcrypt password hashing and JWT authentication
- Authenticated `/api/auth/me` endpoint
- User-owned project create, list, update and delete endpoints
- Dashboard reads and writes projects through the API
- Helmet security headers, CORS and API rate limiting

## Notes
The database is not embedded in the ZIP. MongoDB must be running locally through Docker or provided by MongoDB Atlas. Payments, email delivery, invitations, and production deployment are not yet integrated; do not present them as active features. Before production, configure HTTPS, a strong JWT secret, backups, monitoring, and stricter deployment CORS settings.
