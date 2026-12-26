# Hamro Sahar frontend

React + Vite frontend for the Hamro Sahar civic issue reporting project.

## Sprint 2 and Sprint 3 submission work

- Responsive landing page and shared `Layout`, `Navbar` and `Footer`.
- Login and citizen registration pages.
- Frontend-only Forgot Password page at `/forgot-password`, linked from Login; it validates email format and shows a demo confirmation without sending an email.
- Hamro Sahar logo used in navigation, footer and browser favicon.
- Terms and Conditions route, footer link and registration acknowledgement.
- Frontend folder structure follows the 39B class pattern with `api`, `components`, `context`, `controllers`, `hooks`, `pages`, `routes` and `utils`.
- Login, registration, logout and session restoration connected to the existing Express API.
- Protected dashboards with name, role, email and account creation timestamp, plus the issue map.
- `/profile` and `/profile/edit` pages for Citizens and Ward Administrators.
- Report CRUD screens for creating, viewing, editing own Pending reports and withdrawing own Pending reports.
- Separate Guest and Protected route guards, including Ward Admin-only access to `/admin`.

## Install and run

```powershell
npm install
Copy-Item .env.example .env
npm test
npm run dev
```

Default API URL:

```env
VITE_API_BASE_URL=http://localhost:8000
```

The backend must be running and configured with `CLIENT_URL=http://localhost:5173` to allow credentialed browser requests.

## Authentication flow

1. Register validates full name, email, password length, password confirmation, optional ward number and the required Citizen profile picture, then sends `full_name`, `email`, `password`, optional `ward_no` and `avatar` as multipart form data to `POST /api/auth/register`.
2. The backend creates a Citizen account. The user is redirected to Login because the registration endpoint does not automatically sign users in.
3. Login sends email and password to `POST /api/auth/login`; the backend sets an httpOnly JWT cookie and returns the public user fields including `created_at`.
4. On app startup, the authentication context calls `GET /api/auth/me` to restore an existing session.
5. Logout calls `POST /api/auth/logout` and clears the server cookie.

The browser stores and sends the cookie. JavaScript never reads the httpOnly cookie.

## Password visibility

The reusable `components/ui/FormField.jsx` automatically adds an accessible show/hide eye control whenever it is rendered with `type="password"`. Login and registration use the same component, with independent visibility state for each field.


## Profile management (Sprint 4)

- `GET /api/auth/me` loads the current user's public profile.
- `PUT /api/auth/me` updates the signed-in user's full name, email and optional ward number.
- The backend derives the target user from the httpOnly-cookie session, checks validation and rejects an email already used by another account.
- Role, account ID and password cannot be changed through this profile form.

## Folder structure

- `api/` contains `client.js`, `auth.js` and `reports.js`.
- `components/auth/` contains the shared login/registration layout.
- `components/reports/` contains report cards, maps and the edit dialog.
- `context/` owns the authentication provider; `hooks/useAuth.js` exposes the shared hook.
- `routes/` contains `AppRoutes`, `GuestRoute` and `ProtectedRoute`.
- `controllers/` remains as a project-specific layer for validation and API orchestration.
- `utils/` contains validation, report helpers, formatters and geolocation helpers.


## Sprint 5 — Profile Pictures, Comments and Announcements

- Citizen registration requires a profile image; the browser shows a preview and validates type and size before submission.
- Ward Admin profile pictures are optional because Admin accounts are provisioned separately.
- The Profile page provides replace and delete controls through `components/profile/AvatarManager.jsx`.
- `components/profile/Avatar.jsx` is reused in the navbar, account summary/dashboard, report cards, report detail pages, map popups and report comments.
- Report evidence and Ward Announcement images can be uploaded using multipart form data.
- Report details now include a comments area with commenter avatars and author/Admin delete permissions.
- Citizens can view published Ward Announcements; Ward Admins manage announcements at `/admin/announcements`.
- `api/profile.js`, `api/comments.js` and `api/announcements.js` keep API calls separate from pages and components.
- `utils/assets.js` converts backend-relative upload paths into browser URLs.

Uploaded images are stored on the backend disk under `backend/uploads/`, not in browser `localStorage`. The frontend receives a relative path from PostgreSQL and requests the image from the backend static `/uploads/` route.

### Current location

The geolocation helper tries high-accuracy browser location first and retries with lower accuracy when possible. It gives clear messages for permission denial, timeout, unavailable location and non-secure origins. Browsers require HTTPS for geolocation outside localhost. The map can still be set manually.

### API environment

Create `frontend/.env` from `.env.example` and set `VITE_API_BASE_URL=http://localhost:8000`. The browser sends the session cookie with credentialed API requests.
