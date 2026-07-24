# Car Rental Management Project

A modern car rental booking app built with React and Vite. It features a searchable catalog, vehicle details, checkout booking flow, booking confirmation, and a dashboard for reservation history and saved favorites.

## Key Features

- Search and filter cars by category, fuel type, transmission, seating, availability, and price
- Vehicle detail pages with gallery, specs, amenities, and favorite bookmarking
- Booking checkout with validation, cost breakdown, and reservation confirmation
- Dashboard with booking history, wishlist, and user session state
- Login / signup flows and guest access for quick entry
- Dark mode and localStorage persistence for user preferences, favorites, bookings, and session data

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4
- React Router DOM 7
- Framer Motion
- Lucide React icons
- Oxc linting

## Project Structure

- `src/main.jsx` — application entry point
- `src/App.jsx` — main layout and route definitions
- `src/context/AppContext.jsx` — app state management with localStorage synchronization
- `src/pages/` — page-level features including `Home`, `Cars`, `CarDetails`, `Booking`, `BookingSuccess`, `Dashboard`, `Login`, `Signup`, `About`, `Contact`, and `NotFound`
- `src/components/` — reusable UI components such as `Navbar`, `Footer`, `Breadcrumbs`, and scroll helpers
- `src/data/cars.json` — demo car catalog data

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Notes

- This is a front-end demo app and does not include a backend API.
- Booking, authentication, and favorites are simulated in the browser using `localStorage`.
- The `Dashboard` page will show data only after login or guest access.
