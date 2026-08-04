# Lumière Beauty Lounge

A full-stack web application for a premium beauty lounge: users browse
treatments across categories (Face, Nails, Body, Hair), create an account,
and book/manage real appointments through a multi-step booking flow and a
personal dashboard. The repo is a monorepo with a `frontend/` (React/Vite)
app and a `backend/` (Express + MySQL) API.

Built for **CSCI426: Advanced Web Programming — Project Phase 1**.

## Features

- **5+ pages** with client-side routing: Home, About, Services, Contact,
  Booking, Login, Sign Up, and a protected Dashboard.
- **Real authentication** — signup/login backed by MySQL, JWTs, and bcrypt
  password hashing. Logged-out visitors are redirected to `/login` when they
  try to book or view the dashboard.
- **Dynamic booking flow** — a 4-step interactive process (Choose Category →
  Select Service → Pick Date & Time → Confirm) that creates a real booking
  via the API, with a live summary sidebar and a working calendar.
- **My Bookings dashboard** — upcoming vs. past/cancelled appointments, with
  reschedule/cancel actions locked once an appointment is within 24 hours
  (enforced server-side), and delete for history cleanup.
- **Interactive service filtering** by category on the Services page, backed
  by the live services catalog.
- **Controlled contact form** with basic validation.
- **Fully responsive** — mobile hamburger drawer, fluid grids, and mobile-scaled
  typography.
- Cohesive design system (deep bronze-gold, blush, and sage palette; Libre Caslon
  Text + Inter typography) driven by a custom Tailwind config.

## Tech Stack

**Frontend**
- **React 18** (functional components + hooks) + **Vite**
- **React Router v6** (client-side routing, incl. a `ProtectedRoute` guard)
- **Axios**, via a central instance (`src/api/axios.js`) that attaches the
  JWT to every request and logs the user out on a `401`
- **Tailwind CSS** (utility-first styling with custom design tokens)

**Backend**
- **Node.js + Express**, organized MVC-style (`config/`, `controllers/`,
  `middleware/`, `routes/`)
- **MySQL** (via `mysql2/promise`) — `users`, `services`, `bookings` tables
- **JWT** auth (`jsonwebtoken`) + **bcryptjs** password hashing
- **express-validator** for request validation, plus a central error handler

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- A MySQL server with the `lumiere_db` database (see `backend/.env.example`
  for the expected connection variables)

### Setup

```bash
# Backend
cd backend
npm install
cp .env.example .env   # fill in DB_*, JWT_SECRET
npm run dev             # starts on http://localhost:4000

# Frontend (separate terminal)
cd frontend
npm install
cp .env.example .env    # VITE_API_URL should point at the backend + /api
npm run dev              # starts on http://localhost:5173
```

### Build for production

```bash
cd frontend
npm run build      # outputs to frontend/dist
npm run preview    # preview the production build locally
```

## Project Structure

```
lumiere/
├── frontend/
│   ├── index.html
│   ├── tailwind.config.js  # design tokens (colors, fonts, spacing)
│   ├── vite.config.js
│   ├── vercel.json         # SPA rewrite for Vercel
│   ├── .env.example        # VITE_API_URL
│   ├── public/
│   │   └── _redirects      # SPA rewrite for Netlify
│   └── src/
│       ├── main.jsx        # entry + router + AuthProvider
│       ├── App.jsx         # routes + layout shell
│       ├── index.css       # Tailwind + component classes
│       ├── api/axios.js    # central axios instance + interceptors
│       ├── services/api.js # named API call wrappers
│       ├── context/AuthContext.jsx  # user/token state, login/signup/logout
│       ├── hooks/useServices.js     # fetches the live services catalog
│       ├── data/services.js         # categories, staff, hours, time slots
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Footer.jsx
│       │   ├── ServiceCard.jsx
│       │   ├── PageHeader.jsx
│       │   ├── ScrollToTop.jsx
│       │   └── ProtectedRoute.jsx   # redirects to /login when logged out
│       └── pages/
│           ├── Home.jsx
│           ├── About.jsx
│           ├── Services.jsx
│           ├── Contact.jsx
│           ├── Booking.jsx  # dynamic multi-step flow, posts a real booking
│           ├── Login.jsx
│           ├── Signup.jsx
│           └── Dashboard.jsx # "My Bookings" — upcoming/past, reschedule/cancel/delete
└── backend/
    ├── package.json
    ├── .env.example         # DB_*, JWT_SECRET
    ├── server.js            # app entry point, mounts routes + error handler
    ├── config/db.js         # MySQL pool
    ├── controllers/
    │   ├── authController.js      # signup, login
    │   ├── servicesController.js  # list, get by id
    │   └── bookingsController.js  # create, list, reschedule, cancel, delete
    ├── middleware/
    │   ├── auth.js          # verifyToken, isAdmin
    │   ├── validate.js      # express-validator error collector
    │   └── errorHandler.js  # central error handler
    └── routes/
        ├── authRoutes.js
        ├── servicesRoutes.js
        └── bookingsRoutes.js
```

## Deployment

The frontend is a static SPA and deploys to Vercel or Netlify with zero config
(set the project root/base directory to `frontend`):

- **Vercel:** import the repo → root directory `frontend` → framework preset
  "Vite" → deploy. `frontend/vercel.json` handles route rewrites. Set
  `VITE_API_URL` to the deployed backend's URL (with `/api`).
- **Netlify:** base directory `frontend`, build command `npm run build`,
  publish directory `frontend/dist`. The `public/_redirects` file handles
  route rewrites.

The backend (`backend/`) is an Express + MySQL API and deploys separately
(e.g. Render, Railway, Fly.io) — point it at a hosted MySQL instance and set
`DB_*`/`JWT_SECRET` in the host's environment variables.

## Screenshots

> Add screenshots of the UI here before submission.

| Home | Services | Booking |
|------|----------|---------|
| _screenshot_ | _screenshot_ | _screenshot_ |

## Notes

- Images use free-license Unsplash URLs and can be swapped for your own assets.
- The contact form still simulates submission on the client (no backend
  endpoint for it yet); auth, services, and bookings are all backed by the
  real API and database.
