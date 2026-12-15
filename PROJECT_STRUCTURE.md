# Hamro Sahar — Project Folder Structure (Sprint 4)

The structure below follows the frontend and backend organisation demonstrated in `WEBDEV_39BATCH_FULL`, adapted to Hamro Sahar's reports, maps, Citizens and Ward Administrators. The reference archive contains a directory named ` context` with an accidental leading space; this project correctly uses `context`.

```text
39B_WEB_SAMIR/
├── 0.0-Notes/
│   ├── Notes.md
│   └── api-tests.http
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js
│   │   │   └── initDb.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── reportController.js
│   │   ├── data/
│   │   │   └── seedReports.js
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   ├── authMiddleware.test.js
│   │   │   ├── cors.js
│   │   │   ├── errorHandler.js
│   │   │   ├── logger.js
│   │   │   ├── notFound.js
│   │   │   └── securityHeaders.js
│   │   ├── models/
│   │   │   ├── reportModel.js
│   │   │   └── userModel.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── reportRoutes.js
│   │   ├── scripts/
│   │   │   ├── resetDb.js
│   │   │   ├── seedData.js
│   │   │   ├── showReports.js
│   │   │   └── showUsers.js
│   │   └── utils/
│   │       ├── AppError.js
│   │       ├── token.js
│   │       ├── validator.js
│   │       └── validator.test.js
│   ├── .env.example
│   ├── README.md
│   ├── package-lock.json
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   ├── hamro-sahar-logo.webp
│   │   └── hamro-sahar-mark.svg
│   ├── src/
│   │   ├── api/
│   │   │   ├── auth.js
│   │   │   ├── client.js
│   │   │   └── reports.js
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   │   └── AuthPageLayout.jsx
│   │   │   ├── landing/
│   │   │   │   ├── CommunityCta.jsx
│   │   │   │   ├── Features.jsx
│   │   │   │   ├── Hero.jsx
│   │   │   │   └── HowItWorksSteps.jsx
│   │   │   ├── layout/
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── Layout.jsx
│   │   │   │   ├── Navbar.jsx
│   │   │   │   └── ScrollToTop.jsx
│   │   │   ├── reports/
│   │   │   │   ├── EditReportDialog.jsx
│   │   │   │   ├── ReportCard.jsx
│   │   │   │   └── ReportMap.jsx
│   │   │   └── ui/
│   │   │       ├── AccountSummary.jsx
│   │   │       ├── Button.jsx
│   │   │       ├── Card.jsx
│   │   │       ├── Feedback.jsx
│   │   │       ├── FormField.jsx
│   │   │       └── StatusBadge.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── reportController.js
│   │   ├── hooks/
│   │   │   └── useAuth.js
│   │   ├── pages/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EditProfile.jsx
│   │   │   ├── ForgotPassword.jsx
│   │   │   ├── HowItWorks.jsx
│   │   │   ├── Landing.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── MyReports.jsx
│   │   │   ├── NotFound.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── ReportDetails.jsx
│   │   │   ├── ReportIssue.jsx
│   │   │   └── TermsAndConditions.jsx
│   │   ├── routes/
│   │   │   ├── AppRoutes.jsx
│   │   │   ├── GuestRoute.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── utils/
│   │   │   ├── authValidators.js
│   │   │   ├── authValidators.test.js
│   │   │   ├── formatters.js
│   │   │   ├── geolocation.js
│   │   │   ├── reportHelpers.js
│   │   │   └── validators.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── README.md
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   └── vite.config.js
├── .gitignore
├── PROJECT_STRUCTURE.md
├── README.md
└── SPRINT_4_IMPLEMENTATION.md
```

## Why these folders exist

| Folder | Responsibility |
|---|---|
| `api/` | Sends HTTP requests to the Express backend. |
| `components/auth/` | Reusable authentication page layout and auth-specific UI. |
| `components/landing/` | Landing page sections. |
| `components/layout/` | Shared navigation, footer and page layout. |
| `components/reports/` | Report cards, report map and report editing dialog. |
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
