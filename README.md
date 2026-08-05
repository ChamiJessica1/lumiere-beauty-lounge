# Lumière Beauty Lounge

A full-stack web application for a premium beauty lounge. Users browse
treatments across categories (Face, Nails, Body, Hair), create an account,
and book/manage real appointments through a multi-step booking flow and a
personal dashboard. Admins manage the service catalog and every booking's
status from a dedicated admin dashboard. The repo is a monorepo with a
`frontend/` (React/Vite) app and a `backend/` (Express + MySQL) API.

Built for **CSCI426: Advanced Web Programming — Project Phase 1**.

## Features

- **Client-side routing** across Home, About, Services, Contact, Booking,
  Login, Sign Up, a protected Dashboard, and an admin-only Admin panel.
- **Real authentication** — signup/login backed by MySQL, JWTs, and bcrypt
  password hashing. Logged-out visitors are redirected to `/login` when they
  try to book or view the dashboard; non-admins are redirected away from
  `/admin`.
- **Dynamic booking flow** — a 4-step interactive process (Choose Category →
  Select Service → Pick Date & Time → Confirm) that creates a real booking
  via the API, with a live summary sidebar and a working calendar.
- **My Bookings dashboard** — upcoming vs. past/cancelled appointments, with
  reschedule/cancel actions locked once an appointment is within 24 hours
  (enforced server-side), and delete for history cleanup.
- **Admin dashboard** — a standalone `/admin` view (own layout, no site
  navbar/footer) for viewing every booking with inline status updates
  (pending/confirmed/cancelled/completed) and full CRUD on the services
  catalog. Access is gated server-side (`isAdmin` middleware) and
  client-side (`AdminRoute`).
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
- **React Router v6** (client-side routing, incl. `ProtectedRoute` and
  `AdminRoute` guards)
- **Axios**, via a central instance (`src/api/axios.js`) that attaches the
  JWT to every request and logs the user out on a `401`
- **Tailwind CSS** (utility-first styling with custom design tokens)

**Backend**
- **Node.js + Express**, organized MVC-style (`config/`, `controllers/`,
  `middleware/`, `routes/`)
- **MySQL** (via `mysql2/promise`) — `users`, `services`, `bookings` tables
- **JWT** auth (`jsonwebtoken`) + **bcryptjs** password hashing, with
  role-based access control (`verifyToken` / `isAdmin` middleware)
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
│       │   ├── SiteLayout.jsx       # navbar/footer shell for public routes
│       │   ├── ServiceCard.jsx
│       │   ├── PageHeader.jsx
│       │   ├── ScrollToTop.jsx
│       │   ├── ProtectedRoute.jsx   # redirects to /login when logged out
│       │   └── AdminRoute.jsx       # redirects non-admins away from /admin
│       └── pages/
│           ├── Home.jsx
│           ├── About.jsx
│           ├── Services.jsx
│           ├── Contact.jsx
│           ├── Booking.jsx  # dynamic multi-step flow, posts a real booking
│           ├── Login.jsx
│           ├── Signup.jsx
│           ├── Dashboard.jsx # "My Bookings" — upcoming/past, reschedule/cancel/delete
│           └── Admin.jsx     # all bookings + status control, services CRUD
└── backend/
    ├── package.json
    ├── .env.example         # DB_*, JWT_SECRET
    ├── server.js            # app entry point, mounts routes + error handler
    ├── config/db.js         # MySQL pool
    ├── controllers/
    │   ├── authController.js      # signup, login
    │   ├── servicesController.js  # list, get by id, create/update/delete (admin)
    │   ├── bookingsController.js  # create, list, reschedule, cancel, delete
    │   └── adminController.js     # all bookings, update booking status
    ├── middleware/
    │   ├── auth.js          # verifyToken, isAdmin
    │   ├── validate.js      # express-validator error collector
    │   └── errorHandler.js  # central error handler
    └── routes/
        ├── authRoutes.js
        ├── servicesRoutes.js
        ├── bookingsRoutes.js
        └── adminRoutes.js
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

### Public site

| Home |
|:---:|
| ![Home page](docs/screenshots/home.png) |

### Booking flow

| Category | Service |
|:---:|:---:|
| ![Choose a category](docs/screenshots/booking-category.png) | ![Select a service](docs/screenshots/booking-service.png) |

| Date & Time | Review & Confirm |
|:---:|:---:|
| ![Pick date and time](docs/screenshots/booking-datetime.png) | ![Review and confirm](docs/screenshots/booking-confirm.png) |

| Confirmation |
|:---:|
| ![Booking confirmed](docs/screenshots/booking-success.png) |

### Dashboard & Admin

| My Bookings | Admin panel |
|:---:|:---:|
| ![User dashboard](docs/screenshots/dashboard.png) | ![Admin dashboard](docs/screenshots/admin-dashboard.png) |

## Notes

- Images use free-license Unsplash URLs and can be swapped for your own assets.
- The contact form still simulates submission on the client (no backend
  endpoint for it yet); auth, services, and bookings are all backed by the
  real API and database.
