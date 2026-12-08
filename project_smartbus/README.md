# SmartBus — Smart Public Transportation, Passenger Distribution & Crowd Management System

SmartBus is a full-stack public transit platform designed to distribute passengers evenly across multiple buses travelling towards the same destination around the same time—reducing overcrowding, respecting legally permitted capacities, and improving passenger comfort.

## Technology Stack
- **Frontend**: React.js (Vite), JavaScript (ES6+), Tailwind CSS, CSS, React Router DOM, Lucide React icons
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose) with automatic memory-sample fallback when a local MongoDB server is offline
- **Real-Time**: Socket.IO

## Project Structure
- `frontend/` — React + Vite application (`Components/`, `Pages/`, `Layouts/`, `Context/`, `Hooks/`, `Services/`)
- `backend/` — Express API, Mongoose models (`models/`), controllers (`controllers/`), routes (`routes/`), Socket.IO handler (`socket/`), Smart Crowd Engine (`services/crowdService.js`), and tests (`tests/`)

## Running Locally

### 1. Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
The API + Socket.IO server runs on `http://localhost:5000`.
When `MONGO_URI` is reachable, collections are seeded automatically on startup (`npm run seed` is also available). If MongoDB is not running locally, the server starts in `memory-sample` mode and reports this in `/api/health`.

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

### 3. Running Tests & Checks
- **Backend Tests**: `cd backend && npm test`
- **Frontend Lint & Build**: `cd frontend && npm run lint && npm run build`

## Sample Role Accounts (Password: `smartbus123`)
- **Passenger**: `passenger@smartbus.in`
- **Conductor**: `conductor@smartbus.in`
- **Driver**: `driver@smartbus.in`
- **Admin**: `admin@smartbus.in`
