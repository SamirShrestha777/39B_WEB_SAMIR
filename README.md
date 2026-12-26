# Hamro Sahar — Snap, share, repair!

**Hamro Sahar** is a civic issue reporting web application designed for residents of Kathmandu Valley. It allows citizens to report local problems such as potholes, damaged streetlights, garbage accumulation and water leaks, while enabling ward administrators to manage and update reported issues.

This project is being developed through iterative sprints. Sprint 1 established backend authentication and report management, Sprint 2 developed the frontend and middleware, Sprint 3 integrated authenticated user experiences, and Sprint 4 aligned the folder structure, added profile management and strengthened CRUD/RBAC; Sprint 5 adds profile pictures, local file uploads, report comments, Ward Announcements, Postman coverage and location refinements.

## Project Overview

- **Frontend:** React, Vite, JavaScript and CSS
- **Backend:** Node.js and Express 5
- **Database:** PostgreSQL
- **Authentication:** JWT with httpOnly cookies
- **Password Security:** bcryptjs
- **Routing:** React Router
- **Map Integration:** Leaflet
- **Version Control:** Git and GitHub

# Sprint 1 — Backend Foundation and Core Functionality

Sprint 1 focused on establishing the backend infrastructure, implementing authentication and developing the core civic issue reporting functionality.

### Features Implemented

- Set up the Node.js and Express 5 backend.
- Configured PostgreSQL database connectivity and database initialisation.
- Implemented user registration and login.
- Added password hashing using bcryptjs.
- Implemented JWT-based authentication using httpOnly cookies.
- Added logout and authenticated user session endpoints.
- Implemented Citizen and Ward Admin roles.
- Developed report creation, retrieval, updating and deletion.
- Added report status management for ward administrators.
- Implemented report filtering by category, status and ward.
- Added nearby report retrieval using geographical coordinates.
- Prepared sample users and Kathmandu Valley report data for development.

### Backend API

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a citizen |
| POST | `/api/auth/login` | Authenticate a user |
| POST | `/api/auth/logout` | Log out and clear the cookie |
| GET | `/api/auth/me` | Retrieve the authenticated user |
| PUT | `/api/auth/me` | Update the authenticated user’s public profile fields |
| GET | `/api/reports` | Retrieve reports with filters |
| GET | `/api/reports/nearby` | Retrieve nearby reports |
| GET | `/api/reports/mine` | Retrieve the user's reports |
| GET | `/api/reports/:id` | Retrieve a specific report |
| POST | `/api/reports` | Create a report |
| PUT | `/api/reports/:id` | Update an owned pending report |
| PATCH | `/api/reports/:id/status` | Update report status as a Ward Admin |
| DELETE | `/api/reports/:id` | Delete or withdraw a report |

# Sprint 2 — Backend Middleware and Frontend Development

Sprint 2 focused on improving backend organisation and security while developing the React frontend and its main user-facing pages.

### Backend Middleware

Middleware was organised under `backend/src/middleware/`.

| File | Purpose |
|---|---|
| `authMiddleware.js` | Authentication, optional authentication and role authorisation |
| `cors.js` | Configures allowed frontend origins and credentialed requests |
| `logger.js` | Logs incoming HTTP requests |
| `notFound.js` | Handles undefined API routes |
| `errorHandler.js` | Centralised API error handling |
| `securityHeaders.js` | Adds security-related HTTP response headers |

### Frontend Features

- Developed the React and Vite frontend structure.
- Created the Hamro Sahar landing page.
- Implemented the Login page.
- Developed the Registration page with form validation.
- Added required Terms and Conditions acknowledgement during registration.
- Created a Terms and Conditions page.
- Implemented a frontend-only Forgot Password demonstration.
- Added reusable navigation and footer components.
- Created reusable UI components such as buttons, cards, form fields and feedback messages.
- Integrated Hamro Sahar branding and logo assets.
- Organised frontend pages, components, API modules, context, controllers, hooks, routes and utilities. The Sprint 4 folder-structure update is documented below.

### Frontend Structure

```text
frontend/
└── src/
    ├── api/
    │   ├── auth.js
    │   ├── client.js
    │   └── reports.js
    ├── components/
    │   ├── auth/
    │   ├── landing/
    │   ├── layout/
    │   ├── reports/
    │   └── ui/
    ├── context/
    │   └── AuthContext.jsx
    ├── controllers/
    ├── hooks/
    │   └── useAuth.js
    ├── pages/
    ├── routes/
    │   ├── AppRoutes.jsx
    │   ├── GuestRoute.jsx
    │   └── ProtectedRoute.jsx
    ├── utils/
    ├── App.jsx
    ├── main.jsx
    └── index.css
```

# Sprint 3 — Authentication Integration and Dashboard Development

Sprint 3 focused on connecting the React frontend to the existing backend APIs and implementing authenticated user experiences.

### Authentication Integration

- Connected Login to `POST /api/auth/login`.
- Connected Registration to `POST /api/auth/register`.
- Implemented session restoration using `GET /api/auth/me`.
- Integrated Logout using `POST /api/auth/logout`.
- Implemented global authentication state management.
- Added protected routes for authenticated users.
- Implemented role-based access for Citizens and Ward Admins.
- Configured credentialed frontend API requests to support JWT httpOnly cookies.

### Dashboard Development

- Created the authenticated Citizen dashboard.
- Implemented a Ward Admin dashboard.
- Displayed the signed-in user's full name, email and role.
- Added account creation date and time.
- Implemented role-based navigation after login.
- Integrated the existing issue map and report filters into the dashboard.

### Report Management Integration

- Connected frontend report screens to existing backend report endpoints.
- Created reusable report cards and status badges.
- Implemented report submission and personal report management pages.
- Added individual report detail pages.
- Integrated Leaflet-based interactive report mapping.
- Added browser geolocation functionality.
- Organised report-related frontend API modules, controllers, helper functions and utilities.


# Sprint 4 — Folder Structure, Profile Management and CRUD/RBAC Completion

Sprint 4 aligns the project structure with the Web Development 39B class reference while retaining Hamro Sahar's existing React/Express/PostgreSQL implementation.

### Frontend Structure Updates

- Moved frontend API communication into `frontend/src/api/` (`client.js`, `auth.js`, and `reports.js`) to match the class reference.
- Added `frontend/src/hooks/useAuth.js` as the shared authentication hook while retaining `context/AuthContext.jsx` as the provider.
- Added separate `GuestRoute` and `ProtectedRoute` components under `frontend/src/routes/`.
- Organised report-specific components under `components/reports/` and authentication layout components under `components/auth/`.
- Moved authentication validation and report helper definitions into `frontend/src/utils/`.
- Retained project-specific controllers because the existing pages use them to keep application logic separate from presentation.

### Profile Management

- Added a profile page for both Citizens and Ward Administrators.
- Added an Edit Profile page for a user's own name, email address and optional ward number.
- Added authenticated `PUT /api/auth/me` for updating the currently signed-in user's profile.
- Backend validation checks name, email and ward number; duplicate email addresses are rejected.
- The API only updates public profile fields. Users cannot change their role, user ID, account creation date or password through this endpoint.

### Report CRUD and RBAC

The application already contains a complete report CRUD flow, so Sprint 4 retains and demonstrates it rather than creating a duplicate module:

| CRUD operation | Frontend | Backend endpoint |
|---|---|---|
| Create | Report submission page | `POST /api/reports` |
| Retrieve | Dashboard, My Reports, report details and admin queue | `GET /api/reports`, `/mine`, and `/:id` |
| Update | Edit a Citizen's own Pending report; Ward Admin changes status | `PUT /api/reports/:id`, `PATCH /api/reports/:id/status` |
| Delete | Withdraw own Pending report; Ward Admin can delete reports from the admin queue | `DELETE /api/reports/:id` |

RBAC is enforced on the backend, not only by hiding frontend controls:

- Report creation requires an authenticated account.
- Citizens can edit or withdraw only their own reports while the status is Pending.
- Ward Administrators can update report status and delete reports.
- Only Ward Administrators can access the `/admin` page and the status-update endpoint.
- The profile update endpoint always uses the authenticated user's ID; it does not accept a target user ID from the client.

### Authentication Validation

- Login and registration perform frontend validation before submitting requests.
- Registration checks name length, email format, password length, password confirmation and ward number.
- Backend validation repeats important checks before database writes.
- The public registration endpoint continues to create Citizen accounts only.
- Added automated validation and RBAC checks using Node.js built-in tests (`npm test` in both frontend and backend folders).

# Important Technical Implementation Notes

The supplied Sprint 1 backend uses **Express 5 and PostgreSQL**, with JWT authentication through httpOnly cookies. Although an earlier project specification described Supabase as a target technology, this implementation uses the existing backend and database rather than replacing them.

Public registration creates Citizen accounts. Ward Admin accounts are provisioned separately through backend development data.

The registration page sends these backend fields as multipart form data:

- `full_name`
- `email`
- `password`
- `ward_no` (optional)
- `avatar` (required JPEG, PNG or WebP profile picture, maximum 2 MB)

The login response includes `created_at`, and the authenticated user endpoint returns the account information required by the dashboard.

Dashboard dates are formatted using the `Asia/Kathmandu` time zone.

# Application Routes

| Route | Page | Access |
|---|---|---|
| `/` | Landing | Public |
| `/how-it-works` | How It Works | Public |
| `/login` | Login | Public |
| `/register` | Register | Public |
| `/forgot-password` | Forgot Password Demo | Public |
| `/terms-and-conditions` | Terms and Conditions | Public |
| `/announcements` | Community Announcements | Public |
| `/dashboard` | Citizen Dashboard | Signed in |
| `/report/new` | Create a Report | Signed in |
| `/my-reports` | My Reports | Signed in |
| `/profile` | User Profile | Signed in |
| `/profile/edit` | Edit User Profile | Signed in |
| `/reports/:id` | Report Details | Public |
| `/admin` | Ward Admin Dashboard | Ward Admin |
| `/admin/announcements` | Manage Ward Announcements | Ward Admin |

# Running the Project Locally

## Prerequisites

- Node.js and npm
- PostgreSQL
- Git

## 1. Backend Setup

Open a terminal at the project root:

```bash
cd backend
npm install
```

Create a local environment file:

```bash
cp .env.example .env
```

On Windows PowerShell, use:

```powershell
Copy-Item .env.example .env
```

Configure the PostgreSQL credentials and JWT secret in `backend/.env`. Keep this file private and never commit it.

Set the frontend origin:

```env
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

The backend initialises the database and tables on startup when the configured PostgreSQL account has the required permissions.

### Optional Development Seed Data

To create sample users and report records, open another backend terminal:

```bash
cd backend
npm run seed
```

Development login accounts:

| Role | Email | Password |
|---|---|---|
| Ward Admin | `admin@hamrosahar.test` | `Admin12345` |
| Citizen | `sita@hamrosahar.test` | `Citizen12345` |
| Citizen | `ram@hamrosahar.test` | `Citizen12345` |

These accounts are for local development and demonstration only.

## 2. Frontend Setup

Open a separate terminal at the project root:

```bash
cd frontend
npm install
```

Create `frontend/.env` using `frontend/.env.example` and configure:

```env
VITE_API_BASE_URL=http://localhost:8000
```

Start the frontend:

```bash
npm run dev
```

Open the Vite development URL:

`http://localhost:5173`

Ensure that the backend `CLIENT_URL` matches the frontend origin exactly.

## Authentication and Security

- Passwords are hashed before storage.
- JWT authentication uses httpOnly cookies.
- Frontend API requests use `credentials: "include"`.
- The authentication cookie is not accessed directly through JavaScript.
- Protected routes restrict access to authenticated users.
- Role-based authorisation separates Citizen and Ward Admin functionality.
- Environment files containing secrets must remain private.

# Sprint 5 — Profile Pictures, Uploads and Community Features

Sprint 5 extends the application with local image storage, additional CRUD features and improved community interaction.

### Profile Picture Management

- New Citizen registration requires a profile picture (JPEG, PNG or WebP, maximum 2 MB).
- Ward Admin profile pictures are optional because Admin accounts are provisioned separately.
- Signed-in users can replace or remove their profile picture from `/profile`.
- Profile pictures appear in the navigation, account overview, report cards, report details, map popups and report comments.

### Local File Storage

Uploaded files are stored on the backend machine under `backend/uploads/` in separate `avatars`, `reports` and `announcements` folders. PostgreSQL stores only the relative file path. Express serves the files through `/uploads/...`. The upload middleware checks allowed MIME types, file size and image file signatures. Uploaded files are excluded from Git; only `backend/uploads/.gitkeep` is tracked.

This is local server-side disk storage for the academic/local development setup. It is not browser `localStorage`. A production deployment should use persistent storage or an object-storage service because ephemeral hosting filesystems may be cleared on redeployment.

### Additional CRUD Features

- Report comments: authenticated users can add comments, edit their own comments and delete their own comments; Ward Admins can also remove comments for moderation. Comment records include the author's profile picture path.
- Ward announcements: Ward Admins can create, retrieve, update and delete announcements, optionally attach an image, and publish or save drafts. Citizens can view published announcements.
- Report evidence: Citizens can attach an image when submitting a report and replace it while editing an eligible Pending report.

### Current Location and Responsive UI

- Improved browser geolocation with high-accuracy detection and a lower-accuracy retry.
- Clear messages for permission denial, unavailable location, timeout and insecure origins.
- The dashboard map shows the detected current location; the report form can use the location to set its selected pin. Manual map selection remains available.
- Added responsive layouts for profile picture controls, report photos, comments and announcements, with wider desktop content areas.

### API Testing

A Postman collection and local environment are included in `postman/`. Import `Hamro-Sahar-Sprint-5.postman_collection.json` and `Hamro-Sahar-Local.postman_environment.json` to test authentication, profile pictures, reports, comments and announcements. For multipart requests, select the local image file in the corresponding File field. Postman retains the JWT cookie for the same API host; log in as the relevant role before protected requests.

The Postman collection is provided for testing. The requests still need to be run against the user's configured local PostgreSQL database and development accounts before claiming full end-to-end API verification.

### Not Yet Implemented

- Report upvoting and duplicate-report detection.
- Work order creation and contractor assignment.
- Formal repair verification and resident voting.
- Advanced analytics and municipal system integrations.

The Forgot Password page is a frontend demonstration only. It validates the email address and displays a confirmation message; it does not send an email or call a password-reset backend endpoint.

The Terms and Conditions page provides guidance for this academic prototype. Hamro Sahar is not officially affiliated with a government office, and submitting a report through the application does not automatically notify government authorities.

---

**Hamro Sahar — Snap, share, repair!**  
*Developed as part of the ST5007CEM Web Development module.*

## Backend status in the browser console

When the frontend starts, it automatically checks whether the backend is reachable by requesting the existing backend root route (`/`). Open the browser Developer Tools with **F12** and select **Console** to see either `Server Status: HEALTHY` or `Server Status: UNHEALTHY`, together with an expandable status object. This does not require opening or creating an `/api/health` endpoint.


## Sprint 5 API Endpoints

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| PUT | `/api/profile/avatar` | Authenticated | Upload or replace current profile picture |
| DELETE | `/api/profile/avatar` | Authenticated | Remove current profile picture |
| POST | `/api/reports` | Authenticated | Create a report; optional multipart `photo` |
| PUT | `/api/reports/:id` | Owner of Pending report | Update report and optionally replace `photo` |
| GET | `/api/comments/reports/:reportId` | Public for visible reports | Retrieve report comments with commenter avatars |
| POST | `/api/comments/reports/:reportId` | Authenticated | Add a comment |
| PUT | `/api/comments/:commentId` | Comment author | Edit own comment |
| DELETE | `/api/comments/:commentId` | Author or Ward Admin | Delete a comment |
| GET | `/api/announcements` | Public | Retrieve published announcements |
| GET | `/api/announcements/manage` | Ward Admin | Retrieve all announcements, including drafts |
| POST | `/api/announcements` | Ward Admin | Create announcement; optional multipart `image` |
| PUT | `/api/announcements/:id` | Ward Admin | Update announcement; optional replacement image |
| DELETE | `/api/announcements/:id` | Ward Admin | Delete announcement |

`POST /api/auth/register` now uses multipart form data and requires an `avatar` file for new Citizen accounts. Ward Admin accounts remain provisioned separately and are not created through public registration.
