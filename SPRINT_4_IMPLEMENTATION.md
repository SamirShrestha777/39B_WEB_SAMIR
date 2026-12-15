# Hamro Sahar — Sprint 4 Implementation Notes

## What was updated

- Reorganised the React frontend to follow the 39B teaching reference: `api`, `hooks`, `components/auth`, `components/reports`, `routes/GuestRoute.jsx`, and `routes/ProtectedRoute.jsx`.
- Retained `context` for the authentication provider and `controllers` for project-specific application logic.
- Moved API modules from `services` to `api` and moved report/auth helpers into `utils`.
- Renamed backend `middleware/auth.js` to `middleware/authMiddleware.js` to match the reference naming.
- Added `/profile` and `/profile/edit` pages for Citizen and Ward Admin accounts.
- Added authenticated `PUT /api/auth/me` with server-side validation and duplicate-email handling.
- Added password confirmation to citizen registration.
- Added an Admin dashboard delete control; the backend still enforces role permissions.
- Added Node.js built-in tests for authentication validation and role middleware.
- Explicitly formats dates in `Asia/Kathmandu`.

## Existing report CRUD verified by source inspection

| Operation | Endpoint | Permission |
|---|---|---|
| Create | `POST /api/reports` | Any signed-in user |
| Read list | `GET /api/reports` | Public; visible reports only |
| Read own | `GET /api/reports/mine` | Signed-in user; own reports |
| Read one | `GET /api/reports/:id` | Public if visible; owner/admin can see hidden report |
| Update content | `PUT /api/reports/:id` | Owner only, while Pending |
| Update status | `PATCH /api/reports/:id/status` | Ward Admin only |
| Delete | `DELETE /api/reports/:id` | Owner while Pending, or Ward Admin |

## Important notes

- Profile editing does not allow a client to change `role`, `user_id`, `created_at`, or `password_hash`.
- Ward Admin accounts remain separately provisioned; public registration still creates Citizens only.
- Forgot Password remains a frontend-only demonstration.
- The database is PostgreSQL and the existing JWT httpOnly cookie authentication is retained.

## Automated verification

The frontend validation suite contains 5 passing tests. The backend suite contains 9 passing tests, including validation and Ward Admin role-middleware checks. Run them with `npm test` from each respective project folder.

The HTTP/database integration has not been exercised in this environment because it requires the developer's configured PostgreSQL database and `.env` credentials.

## Manual verification checklist

1. Register a Citizen with valid data; mismatched passwords should be rejected.
2. Log in with an invalid email format or missing password; client validation should stop submission.
3. As a Citizen, create a report, view it in My Reports, edit it while Pending, and withdraw it while Pending.
4. Attempt to edit/delete another Citizen's report through the API; the backend should reject the request.
5. Log in as Ward Admin, open `/admin`, change a report status, and delete a report.
6. Open `/admin` as a Citizen; the route should redirect to the Citizen dashboard.
7. Visit `/profile` and `/profile/edit` as either role and update only the current account's profile fields.
8. Attempt to update another user's ID, role, or password through the profile endpoint; those properties are not accepted or updated.

## Run commands

From the project root, use separate terminals:

```bash
cd backend
npm install
npm run dev
```

```bash
cd frontend
npm install
npm run dev
```

The backend needs a configured local `backend/.env` and PostgreSQL. The frontend needs `frontend/.env` with `VITE_API_BASE_URL=http://localhost:8000`.
