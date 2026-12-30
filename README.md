# Hamro Sahar — Snap, share, repair!

A civic issue reporting web app for Kathmandu Valley. Citizens report problems such as potholes, broken street lights, garbage and water leaks. Ward administrators update their status and publish announcements.

> Student project. Not affiliated with any government office.

## Tech stack

| Part | Tools |
|---|---|
| Frontend | React, Vite, JavaScript, CSS, React Router, Leaflet, Lottie |
| Backend | Node.js, Express 5, Multer, Nodemailer |
| Database | PostgreSQL |
| Authentication | JWT in httpOnly cookies, bcryptjs, Google Sign-In |

## Sprint history

| Sprint | Delivered |
|---|---|
| 1 | Backend, registration and login, report CRUD, nearby search, ward admin status updates |
| 2 | Middleware, React frontend, landing, login and register pages, terms |
| 3 | Frontend connected to authenticated user features |
| 4 | Folder structure alignment, profile management, stronger CRUD and role access |
| 5 | Profile pictures, photo uploads and cropping, report comments, ward announcements, location fixes, Postman collection |
| 6 | Dark mode, animations, UI polish, class folder structure, password reset by email, Google login |

## Folder structure

```text
backend/
  server.js
  src/  config/ controllers/ data/ middleware/ models/ routes/ scripts/ utils/
frontend/
  src/  api/ assets/ components/ context/ hooks/ pages/ routes/ utils/
postman/
0.0-Notes/
```

## Setup

Requirements: Node.js (a current LTS version) and PostgreSQL.

`backend/.env`

```env
PORT=8000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your-database-password
DB_NAME=hamro_sahar
JWT_SECRET=a-long-random-string
CLIENT_URL=http://localhost:5173
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=your-gmail-app-password
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
```

`frontend/.env`

```env
VITE_API_BASE_URL=http://localhost:8000
VITE_GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
```

Run each part in its own terminal:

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

Open `http://localhost:5173`. The database and tables are created when the backend starts.

Optional: `npm run seed` in `backend` adds sample data for local use only. Run tests there with `npm test`.

## Roles

- **Citizen:** reports issues, comments, and manages their own reports and profile.
- **Ward admin:** updates report status and manages announcements. Promote an account in the database:

```sql
UPDATE users SET role = 'ward_admin' WHERE email = 'admin@example.com';
```

## API

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register`, `/login`, `/google`, `/logout` | Public |
| POST | `/api/auth/forgot-password`, `/reset-password` | Public |
| GET, PUT | `/api/auth/me` | Signed in |
| PUT, DELETE | `/api/profile/avatar` | Signed in |
| GET | `/api/reports`, `/nearby`, `/:id` | Public |
| GET | `/api/reports/mine` | Signed in |
| POST, PUT, DELETE | `/api/reports`, `/:id` | Signed in |
| PATCH | `/api/reports/:id/status` | Ward admin |
| GET, POST | `/api/comments/reports/:reportId` | Read public, write signed in |
| PUT, DELETE | `/api/comments/:commentId` | Signed in |
| GET | `/api/announcements` | Public |
| GET | `/api/announcements/manage` | Ward admin |
| POST, PUT, DELETE | `/api/announcements`, `/:id` | Ward admin |

## Known limitations

- Registration does not verify email addresses.
- Existing sessions stay signed in after a password reset.
- Uploads are stored on the backend disk, so they need cloud storage before deployment to Vercel.
- Current location depends on the device's location service. A manual map pin is available.
