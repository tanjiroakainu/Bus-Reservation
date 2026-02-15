# Bus Reservation System

TypeScript + React + Tailwind CSS bus reservation app with **client** and **admin** sections. **VioletCore** purple-based theme (luxury/futuristic). **Developed by Raminder Jangao.** All fares and totals use **Philippine Peso (₱ / PHP)**. **Routes are Philippines only** (e.g. Manila–Baguio, Manila–Naga, Cebu City–Bato); seed data includes multiple buses, routes, and bookings.

## Structure

```
src/
├── admin/           # Admin panel (protected; admin role only)
│   ├── layout/      # AdminLayout
│   └── pages/       # Dashboard, Buses, Routes, Bookings, Bus Occupancy
├── client/          # Public booking app
│   ├── layout/      # ClientLayout
│   └── pages/       # Home, Search, Login, Register, Booking, My Tickets
├── components/      # ProtectedRoute, AdminRoute
├── contexts/        # AuthProvider, DataProvider, useAuth, useData
├── shared/          # Shared types, data, auth, constants
│   ├── types.ts
│   ├── data.ts
│   ├── auth.ts
│   └── constants.ts
├── routes.tsx       # React Router config
├── App.tsx
└── main.tsx
```

## Auth & access

- **Registration** and **login** are required for booking and My Tickets. Unauthenticated users are redirected to `/login`.
- **Admin dashboard** (`/admin/*`) is only accessible to users with the **admin** role. Others are redirected to home.
- **Admin login:** `admin@example.com` or `admin@gmail.com` / `admin123` (demo only).
- Registered users are stored in `localStorage` (no backend). Session persists on refresh.

## Routes

| Path | Description | Access |
|------|-------------|--------|
| `/` | Client home (map, upcoming schedules, seat view) | Public |
| `/search` | Search buses (schedule + passengers/seats, red/green) | Public |
| `/login` | Sign in | Public |
| `/register` | Create account | Public |
| `/booking/:routeId` | Book seats | **Login required** |
| `/my-tickets` | User's bookings (cancel here; cancelled seats become available) | **Login required** |
| `/admin` | Admin dashboard | **Admin only** |
| `/admin/buses` | Manage buses | **Admin only** |
| `/admin/routes` | Manage routes | **Admin only** |
| `/admin/bookings` | View bookings (set status, delete) | **Admin only** |
| `/admin/occupancy` | Bus occupancy (passengers, fully booked or not) | **Admin only** |

## Admin features

- **Buses:** Add, edit, delete. **Green** = Available, **Red** = Not available (toggle in form).
- **Routes:** Add, edit, delete. **Green** = Active, **Red** = Inactive. Select bus from list.
- **Bookings:** View all tickets; set status to **Confirm** (green), **Pending** (amber), or **Cancel** (red); delete.
- **Bus occupancy:** For each route: bus name, route, date/time, passengers count, capacity, and **Available** (green) or **Fully booked** (red).
- **Route map:** Dashboard shows a Philippines map with service city markers (Leaflet + OpenStreetMap).

Data (buses, routes, bookings) is stored in `localStorage` and shared: when a client books, the ticket appears in admin Bookings and updates occupancy.

## Public search & home (no login)

- **Home** and **Search** show each bus trip with:
  - **Schedule:** date and departure – arrival time.
  - **Passengers / seats:** how many seats are booked vs available; **green** = has space, **red** = fully booked.
  - **Seat view:** a row of dots (green = available, red = booked) so anyone can see which seats are taken.
- Non-users can browse and see availability; **Book** requires login.
- **Map:** Home (and admin dashboard) include a **Philippines route map** with markers for served cities (Manila, Baguio, Naga, Cebu City, etc.).
- **Client:** On **My Tickets**, users can **Cancel booking**; cancelled seats immediately show as **available (green)** everywhere.

## Deploy (Vercel)

- `vercel.json` is included: all routes rewrite to `index.html` for client-side routing.
- Build: `npm run build` (output `dist`). Connect the repo to Vercel; it will detect Vite and use the config.

## Commands

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run preview` — preview production build
- `npm run check` — run lint + build (full system check)

## Stack

- **Vite** — build tool
- **React 19** + **TypeScript**
- **Tailwind CSS** (v4)
- **React Router** — client & admin routing
