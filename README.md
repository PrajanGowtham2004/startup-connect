# StartupConnect

**Where Ideas Meet Investment.** A full-stack MERN (MongoDB, Express, React, Node.js) app connecting entrepreneurs with investors.

## Architecture

- **Frontend**: React 19, Vite 8, Tailwind CSS v4, Framer Motion, Recharts, React Router DOM v7
- **Backend**: Node.js, Express, Mongoose, JWT authentication, bcryptjs
- **Database**: MongoDB Atlas (or local MongoDB)

---

## Getting Started

### 1. Configure MongoDB Atlas

Open [server/.env](file:///d:/Projects/startup-connect/server/.env) and paste your MongoDB Atlas connection string:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/startup-connect?retryWrites=true&w=majority
JWT_SECRET=startup_connect_super_secret_jwt_key_2026
```

> **Note on MongoDB Atlas:** Make sure your database user has read/write privileges and your current IP address (or `0.0.0.0/0`) is added to **Network Access** in the Atlas dashboard.

### 2. Seed Initial Demo Data

Populate your MongoDB Atlas database with demo startups, founders, and investors:

```bash
npm run seed
```

### 3. Run Development Servers

Run the backend in one terminal:
```bash
npm run server
```

Run the frontend in another terminal:
```bash
npm run dev
```

Then open `http://localhost:5173`. Requests to `/api/*` are automatically proxied to the backend on port 5000.

---

## Demo Accounts

The Login page has "As Founder" / "As Investor" quick-fill buttons:

| Role | Email | Password |
|---|---|---|
| Entrepreneur | ananya@voltgrid.com | password123 |
| Investor | karthik@northstar.vc | password123 |

Or sign up as a new user — you'll land straight in a role-appropriate dashboard.

## What's implemented

- Auth (login/signup/protected routes) persisted to `localStorage`
- Role-based dashboards for entrepreneurs and investors with charts (Recharts)
- Startup CRUD (create/edit/delete) with a rich multi-section form
- Browse/Explore with search, industry/stage filters, sorting, and pagination
- Startup details page with bookmarking, "I'm Interested" requests, and share
- Investor request inbox (accept/reject) for founders, sent-requests tracker for investors
- Notifications, a simple localStorage-backed messaging/chat UI, profile + settings pages
- Full dark/light theme with persisted preference
- Empty states, loading skeletons, 404 and access-denied pages
- Responsive layout with a collapsible sidebar on mobile

## Notes

- All data (users, startups, bookmarks, requests, notifications, messages) is seeded on first load and stored under the `sc_` prefix in `localStorage`. Clear site data to reset to the seed state.
- Logo/pitch-deck uploads are demo-only (filename is stored, not the file itself).
- Password reset and password change are UI-only, as specified.
