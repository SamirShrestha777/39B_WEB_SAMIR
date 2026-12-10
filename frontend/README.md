# Hamro Sahar frontend

React + Vite frontend for the Hamro Sahar civic issue reporting project.

## Sprint 2 and Sprint 3 submission work

- Responsive landing page and shared `Layout`, `Navbar` and `Footer`.
- Login and citizen registration pages.
- Frontend-only Forgot Password page at `/forgot-password`, linked from Login; it validates email format and shows a demo confirmation without sending an email.
- Hamro Sahar logo used in navigation, footer and browser favicon.
- Terms and Conditions route, footer link and registration acknowledgement.
- Frontend folder structure separated into layout, landing, UI, pages, context, controllers, models, routes, services and utilities.
- Login, registration, logout and session restoration connected to the existing Express API.
- Protected dashboard with name, role, email and account creation timestamp, plus the issue map.

## Install and run

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Default API URL:

```env
VITE_API_BASE_URL=http://localhost:8000
```

The backend must be running and configured with `CLIENT_URL=http://localhost:5173` to allow credentialed browser requests.

## Authentication flow

1. Register sends `full_name`, `email`, `password`, and optional `ward_no` to `POST /api/auth/register`.
2. The backend creates a Citizen account. The user is redirected to Login because the registration endpoint does not automatically sign users in.
3. Login sends email and password to `POST /api/auth/login`; the backend sets an httpOnly JWT cookie and returns the public user fields including `created_at`.
4. On app startup, the authentication context calls `GET /api/auth/me` to restore an existing session.
5. Logout calls `POST /api/auth/logout` and clears the server cookie.

The browser stores and sends the cookie. JavaScript never reads the httpOnly cookie.

## Password visibility

The reusable `components/ui/FormField.jsx` automatically adds an accessible show/hide eye control whenever it is rendered with `type="password"`. Login and registration use the same component, with independent visibility state for each field.
