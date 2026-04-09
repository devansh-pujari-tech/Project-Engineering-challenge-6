# Dev Confessions API - Refactored

A clean, minimal Node.js Express API for anonymous developer confessions.

## Refactor Summary
This project has been refactored to follow the MVC (Model-View-Controller) design pattern, decouple business logic from routing, and centralize configuration using environment variables.

### Key Moves:
1. **Audit**: Identified messy code, non-descriptive variables, and monolithic functions.
2. **Variable Renaming**: Meaningless names like `d`, `x`, `arr` were replaced with `confessionData`, `lastConfessionId`, `sortedConfessions`, etc.
3. **Function Splitting**: The `handleAll` monolithic function was broken into single-responsibility helpers.
4. **MVC Structure**: Code organized into `routes/`, `controllers/`, and `services/`.
5. **Environment Variables**: Sensitive tokens and ports moved to `.env`.
6. **Documentation**: Added `AUDIT.md` and `CHANGES.md`.

## Live Deployment
[Live URL Placeholder]

## Getting Started
1. Clone the repo.
2. Run `npm install`.
3. Create a `.env` file based on `.env.example`.
4. Run `npm start` or `npm run dev`.

## Endpoints

- GET /api/v1/confessions
- POST /api/v1/confessions
- GET /api/v1/confessions/:id
- GET /api/v1/confessions/category/:cat
- DELETE /api/v1/confessions/:id

npm install && npm start

## Port: 3000
