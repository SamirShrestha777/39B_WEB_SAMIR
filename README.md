# Hamro Sahar — Sprint 2 & Sprint 3 Submission

**Hamro Sahar: Snap, share, repair!** is a responsive civic issue reporting application for Kathmandu Valley. This submission extends the supplied Sprint 1 backend with the Sprint 2 assessment deliverables (backend middleware, React frontend structure, landing page, login, registration and Terms and Conditions) and the Sprint 3 deliverables (API-connected login/registration and an authenticated dashboard showing account details).

## What is included

### Sprint 2
- Backend middleware is organised under `backend/src/middleware/`:
  - `cors.js` — allow-listed frontend origin, credentialed cookie requests and OPTIONS preflight handling.
  - `securityHeaders.js` — basic browser security response headers.
  - `auth.js` — authentication, optional authentication and role authorization.
  - `logger.js` — request logging.
  - `notFound.js` — JSON 404 response for unknown API routes.
  - `errorHandler.js` — centralised API error responses.
- React frontend follows the requested component-oriented structure: `components/layout`, `components/landing`, `components/ui`, and `pages`, with context, controller, model, route, service and utility modules kept separate.
- Hamro Sahar landing page.
- Login page.
- Register page with a required Terms and Conditions acknowledgement.
- Terms and Conditions page and footer link.
- Frontend-only Forgot Password page, linked from Login, with email validation and a demo confirmation (no reset email is sent).
- Hamro Sahar logo asset used in the navbar, footer and browser favicon.

### Sprint 3
- Login connects to `POST /api/auth/login`.
- Registration connects to `POST /api/auth/register`.
- Session restoration connects to protected `GET /api/auth/me`.
- Logout connects to `POST /api/auth/logout`.
- Authenticated `/dashboard` displays the signed-in user's full name, role, email and account creation date/time, then shows the existing issue map and filters.
- Ward admins are sent to `/admin` after login; their dashboard also displays the same account summary.
- Authentication uses the backend's existing JWT `httpOnly` cookie. Frontend requests use `credentials: "include"`; the cookie is not read from JavaScript.

## Important source alignment

The uploaded Hamro Sahar Markdown describes a target stack that includes React, Supabase and Leaflet. The supplied Sprint 1 implementation archive contains an Express 5 + PostgreSQL backend with JWT cookies and Leaflet-compatible report APIs. This submission connects to the actual supplied backend API rather than inventing Supabase endpoints or replacing the database.

The existing public registration endpoint creates **Citizen** accounts. Ward Admin accounts remain provisioned separately by the backend/seed data. The registration page sends the exact backend fields: `full_name`, `email`, `password`, and optional `ward_no`.

The backend login response now includes `created_at`. The protected `/api/auth/me` endpoint already returns the public user record including `created_at`. Dates are formatted for the `Asia/Kathmandu` time zone in the dashboard.

## Project structure

```text
Hamro_Sahar_Sprint2_3_Updated/
├── backend/
│   ├── server.js
│   ├── .env.example
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── data/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── scripts/
│       └── utils/
├── frontend/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── components/
│       │   ├── auth/          # auth-specific reusable UI, if needed
│       │   ├── layout/        # Layout, Navbar, Footer, ScrollToTop
│       │   ├── landing/       # landing-page sections
│       │   └── ui/            # reusable UI components and cards
│       ├── context/           # authentication state
│       ├── controllers/       # frontend event/application logic
│       ├── models/            # validation and domain constants
│       ├── pages/             # route-level pages
│       ├── routes/            # React Router configuration
│       ├── services/          # backend API requests
│       ├── utils/             # formatting and browser utilities
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
├── 0.0-Notes/
├── .gitignore
└── README.md
```

## Routes

| Route | Page | Access |
|---|---|---|
| `/` | Landing | Public |
| `/how-it-works` | How It Works | Public |
| `/login` | Login | Public |
| `/forgot-password` | Forgot Password (frontend demo) | Public |
| `/register` | Register | Public |
| `/terms-and-conditions` | Terms and Conditions | Public |
| `/dashboard` | Issue dashboard + account summary | Signed in |
| `/report/new` | Create a report | Signed in |
| `/my-reports` | My reports | Signed in |
| `/reports/:id` | Report detail | Public |
| `/admin` | Ward report management + account summary | Ward Admin |

## Run locally (Windows PowerShell)

### 1. Backend

Open a terminal at the project root:

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Edit `backend/.env` with the PostgreSQL settings on your machine and a long random JWT secret. Keep this file private and do not commit it. Set:

```env
CLIENT_URL=http://localhost:5173
```

Then start the API:

```powershell
npm run dev
```

The backend creates the database/tables on start when the configured PostgreSQL account has permission. To add local demo users and issue records, open a second backend terminal and run:

```powershell
cd backend
npm run seed
```

Development seed accounts (local demo only):
- Ward Admin: `admin@hamrosahar.test` / `Admin12345`
- Citizen: `sita@hamrosahar.test` / `Citizen12345`
- Citizen: `ram@hamrosahar.test` / `Citizen12345`

### 2. Frontend

Open a second terminal at the project root:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Open `http://localhost:5173`.

`frontend/.env` should contain:

```env
VITE_API_BASE_URL=http://localhost:8000
```

The backend `CLIENT_URL` must match the frontend origin exactly. The backend's cookie uses `httpOnly`, `SameSite=Lax` and `secure` in production; local `localhost` development uses HTTP.

## Current API endpoints used by the frontend

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- Existing report endpoints under `/api/reports/*`

## Scope note

This ZIP completes the specified module Sprint 2 and Sprint 3 deliverables for Hamro Sahar. It does not add an email-reset flow, file upload route, upvote endpoints, work-order endpoints, repair-proof storage, citizen verification, flag moderation or analytics APIs. Those remain separate project features from the Hamro Sahar product roadmap and must be implemented in their respective sprints before the frontend can connect to them.

The Terms and Conditions page is project-use guidance for this academic prototype, not legal advice or an official government policy. Hamro Sahar is not officially affiliated with a government office, and submitting a report here does not notify the authorities.

### Forgot password (frontend demo)

The login page links to `/forgot-password`. The page validates the email address and displays a clear demo confirmation. It is frontend-only: no password-reset email is sent and no backend reset endpoint is called.
