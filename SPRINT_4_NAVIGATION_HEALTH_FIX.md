# Sprint 4 — Navigation and Browser Console Server Status Fix

## Changes made

1. The authenticated navbar now shows a single **Dashboard** link.
   - Citizens are sent to `/dashboard`.
   - Ward Administrators are sent to `/admin`.
   - Guests do not see the Dashboard link.
2. Successful login always redirects users to the dashboard for their role.
3. The `/dashboard` route is now restricted to the `citizen` role. A Ward Admin who opens it directly is redirected to `/admin`.
4. The frontend automatically checks backend availability at startup and prints `HEALTHY` or `UNHEALTHY` in the browser Developer Tools Console.
   - The check uses the existing backend root route (`GET /`).
   - The console also displays an expandable status object with the server URL and response/error details.
   - No dedicated `/api/health` endpoint is used.

## Files changed

- `frontend/src/components/layout/Navbar.jsx`
- `frontend/src/pages/Login.jsx`
- `frontend/src/routes/AppRoutes.jsx`
- `frontend/src/main.jsx`
- `frontend/src/api/client.js`
- `README.md`
- `backend/README.md`

No folders were added, removed, renamed or reorganised.

## How to view backend status

1. Start the backend and frontend normally.
2. Open the Hamro Sahar frontend in the browser.
3. Press **F12** and select the **Console** tab.
4. Look for `[Hamro Sahar] Server Status: HEALTHY` or `UNHEALTHY`. Expand the following status object for details.

The frontend calls the existing backend root route (`GET /`) automatically. There is no `/api/health` route.

## Verification performed

- Backend JavaScript syntax checks: passed.
- Backend validator tests: 7 passed.
- Frontend tests: 5 passed.
- Full backend test suite could not be completed in this packaging environment because the archive does not include installed dependencies (`jsonwebtoken` was unavailable). Run `npm install` in `backend` and then `npm test` locally.
- A full Vite production build was not run because frontend dependencies are not installed in this packaging environment. Run `npm install` in `frontend` and then `npm run build` locally.
