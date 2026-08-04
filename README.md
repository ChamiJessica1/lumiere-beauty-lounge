# Lumière Beauty Lounge

A responsive web application for a premium beauty lounge, allowing users
to browse treatments across categories (Face, Nails, Body, Hair) and book
appointments through a multi-step booking flow. The repo is a monorepo with
a `frontend/` (React/Vite) app and a `backend/` (Express) API.

Built for **CSCI426: Advanced Web Programming — Project Phase 1**.

## Features

- **5+ pages** with client-side routing: Home, About, Services, Contact, and a
  dynamic Booking page.
- **Dynamic booking flow** — a 4-step interactive process (Choose Category →
  Select Service → Pick Date & Time → Confirm) with a live summary sidebar,
  a working calendar, and availability-aware time slots.
- **Interactive service filtering** by category on the Services page.
- **Controlled contact form** with basic validation.
- **Fully responsive** — mobile hamburger drawer, fluid grids, and mobile-scaled
  typography.
- Cohesive design system (deep bronze-gold, blush, and sage palette; Libre Caslon
  Text + Inter typography) driven by a custom Tailwind config.

## Tech Stack

- **React 18** (functional components + hooks)
- **Vite** (build tool / dev server)
- **React Router v6** (client-side routing)
- **Tailwind CSS** (utility-first styling with custom design tokens)

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Setup

```bash
# 1. Install frontend dependencies
cd frontend
npm install

# 2. Start the development server
npm run dev

# 3. Open the printed local URL (usually http://localhost:5173)
```

To run the backend API:

```bash
cd backend
npm install
npm run dev   # starts on http://localhost:4000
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
│   ├── public/
│   │   └── _redirects      # SPA rewrite for Netlify
│   └── src/
│       ├── main.jsx        # entry + router provider
│       ├── App.jsx         # routes + layout shell
│       ├── index.css       # Tailwind + component classes
│       ├── data/
│       │   └── services.js # services, staff, hours, time slots
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Footer.jsx
│       │   ├── ServiceCard.jsx
│       │   ├── PageHeader.jsx
│       │   └── ScrollToTop.jsx
│       └── pages/
│           ├── Home.jsx
│           ├── About.jsx
│           ├── Services.jsx
│           ├── Contact.jsx
│           └── Booking.jsx # dynamic multi-step flow
└── backend/
    ├── package.json
    └── src/
        └── server.js       # Express app entry point
```

## Deployment

The frontend is a static SPA and deploys to Vercel or Netlify with zero config
(set the project root/base directory to `frontend`):

- **Vercel:** import the repo → root directory `frontend` → framework preset
  "Vite" → deploy. `frontend/vercel.json` handles route rewrites.
- **Netlify:** base directory `frontend`, build command `npm run build`,
  publish directory `frontend/dist`. The `public/_redirects` file handles
  route rewrites.

The backend (`backend/`) is a small Express API and can be deployed separately
(e.g. Render, Railway, Fly.io) or run locally alongside the frontend during
development.

## Screenshots

> Add screenshots of the UI here before submission.

| Home | Services | Booking |
|------|----------|---------|
| _screenshot_ | _screenshot_ | _screenshot_ |

## Notes

- Images use free-license Unsplash URLs and can be swapped for your own assets.
- The contact form and booking confirmation currently simulate submission on
  the client; wiring them to the `backend/` API is a natural next step.
