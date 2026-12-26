# Hamro Sahar — Project Folder Structure (Sprint 5)

The structure below follows the updated frontend and backend organisation demonstrated in `WEBDEV_39BATCH_FULL`, adapted to Hamro Sahar's reports, maps, Citizens and Ward Administrators. It adds the classroom-style `profile/` components, `RoleRoute.jsx`, `Forbidden.jsx`, backend `config/paths.js`, profile/comment/announcement controllers and routes, upload middleware, and Postman files. The reference archive contains a directory named ` context` with an accidental leading space; this project correctly uses `context`.

```text
39B_WEB_SAMIR/
├── 0.0-Notes/
│   ├── Notes.md
│   └── api-tests.http
├── backend/
│   ├── src/
│   │   ├── config/ (db.js, initDb.js, paths.js)
│   │   ├── controllers/ (authController.js, profileController.js, reportController.js, commentController.js, announcementController.js)
│   │   ├── data/ (seedReports.js)
│   │   ├── middleware/ (authMiddleware.js, upload.js, checkFileSignature.js, cors.js, errorHandler.js, logger.js, notFound.js, securityHeaders.js)
│   │   ├── models/ (userModel.js, reportModel.js, commentModel.js, announcementModel.js)
│   │   ├── routes/ (authRoutes.js, profileRoutes.js, reportRoutes.js, commentRoutes.js, announcementRoutes.js)
│   │   ├── scripts/ (resetDb.js, seedData.js, showReports.js, showUsers.js)
│   │   └── utils/ (AppError.js, files.js, token.js, validator.js)
│   ├── uploads/ (.gitkeep; runtime image files are ignored by Git)
│   ├── .env.example
│   ├── README.md
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/ (Hamro Sahar logo assets)
│   ├── src/
│   │   ├── api/ (auth.js, client.js, reports.js, profile.js, comments.js, announcements.js)
│   │   ├── components/
│   │   │   ├── auth/ (AuthPageLayout.jsx)
│   │   │   ├── landing/ (landing page sections)
│   │   │   ├── layout/ (Navbar.jsx, Footer.jsx, Layout.jsx, ScrollToTop.jsx)
│   │   │   ├── profile/ (Avatar.jsx, AvatarManager.jsx)
│   │   │   ├── reports/ (ReportCard.jsx, ReportMap.jsx, EditReportDialog.jsx, ReportComments.jsx)
│   │   │   ├── announcements/ (AnnouncementCard.jsx)
│   │   │   └── ui/ (Button.jsx, Card.jsx, FormField.jsx, StatusBadge.jsx, AccountSummary.jsx, Feedback.jsx)
│   │   ├── context/ (AuthContext.jsx)
│   │   ├── controllers/ (authentication, reports, comments and announcements)
│   │   ├── hooks/ (useAuth.js)
│   │   ├── pages/ (Citizen, Admin, Profile, Report and Announcement pages; Forbidden.jsx)
│   │   ├── routes/ (AppRoutes.jsx, GuestRoute.jsx, ProtectedRoute.jsx, RoleRoute.jsx)
│   │   ├── utils/ (assets.js, authValidators.js, formatters.js, geolocation.js, reportHelpers.js)
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── README.md
│   ├── package.json
│   └── vite.config.js
├── postman/
│   ├── Hamro-Sahar-Sprint-5.postman_collection.json
│   ├── Hamro-Sahar-Local.postman_environment.json
│   └── README.md
├── .gitignore
├── PROJECT_STRUCTURE.md
├── SPRINT_5_IMPLEMENTATION.md
└── README.md
```

## Why these folders exist

| Folder | Responsibility |
|---|---|
| `api/` | Sends HTTP requests to the Express backend. |
| `components/auth/` | Reusable authentication page layout and auth-specific UI. |
| `components/landing/` | Landing page sections. |
| `components/layout/` | Shared navigation, footer and page layout. |
| `components/reports/` | Report cards, report map, comments and report editing. |
| `components/profile/` | Reusable avatar and profile picture management UI. |
| `components/announcements/` | Ward announcement display components. |
| `components/ui/` | Generic buttons, cards, form fields, status badges and feedback. |
| `context/` | Stores the global authentication provider and session state. |
| `controllers/` | Coordinates validation, API calls and feature-level logic used by pages. |
| `hooks/` | Reusable React hooks such as `useAuth`. |
| `pages/` | Route-level screens, including profile view and edit pages. |
| `routes/` | Application routes and guest/authentication/role guards. |
| `utils/` | Validation, formatting, geolocation and report helper functions. |
| Backend `controllers/` | Handles API request logic and responses. |
| Backend `models/` | Runs PostgreSQL queries and defines database tables. |
| Backend `middleware/` | Authentication, role checks, CORS, logging and error handling. |
| Backend `routes/` | Maps API endpoints to controller functions. |

`controllers/` is retained as a project-specific separation for the existing frontend logic; it does not replace the `api/` folder. Likewise, `context/` contains the provider while `hooks/` exposes its shared hook, keeping responsibilities separate.
