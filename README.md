# StartupConnect

**Where Ideas Meet Investment.** A frontend-only React app connecting entrepreneurs with investors — no backend, all data lives in `localStorage`.

## Local setup

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Demo accounts

The Login page has "As Founder" / "As Investor" quick-fill buttons, or use these directly:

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
