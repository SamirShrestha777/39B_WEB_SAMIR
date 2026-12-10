# Hamro Sahar — Snap, share, repair!

Hamro Sahar is a responsive civic issue reporting web application for Kathmandu Valley. It provides a platform for residents to report local problems such as potholes, damaged streetlights, garbage accumulation and water leaks.

## Sprint 2 — Backend Middleware and Frontend Development

Sprint 2 focuses on establishing the frontend structure, implementing the main public-facing pages and organising backend middleware to improve security, request handling and application structure.

### Technologies Used

- **Frontend:** React, Vite, JavaScript and CSS
- **Backend:** Node.js and Express 5
- **Database:** PostgreSQL
- **Authentication foundation:** JWT and httpOnly cookies
- **Development tools:** Git and GitHub

### Sprint 2 Deliverables

#### Backend Middleware

The backend middleware is organised under `backend/src/middleware/`:

| File | Purpose |
|---|---|
| `auth.js` | Authentication, optional authentication and role-based authorization |
| `cors.js` | Handles allowed frontend origins, credentialed requests and preflight requests |
| `logger.js` | Logs incoming HTTP requests |
| `notFound.js` | Handles requests to undefined API routes |
| `errorHandler.js` | Provides centralised error handling |
| `securityHeaders.js` | Adds basic security-related HTTP response headers |

#### Frontend Development

The React frontend follows a component-based structure to improve maintainability and code organisation.

Implemented pages and components include:

- **Landing Page:** Introduces Hamro Sahar and its purpose.
- **Login Page:** Provides the user interface for account login.
- **Registration Page:** Allows users to enter their registration details and acknowledge the Terms and Conditions.
- **Terms and Conditions:** Displays the application's terms and conditions.
- **Forgot Password:** Provides a frontend demonstration of the password recovery interface. No password reset email is sent.
- **Navigation and Footer:** Provides consistent navigation and branding across the application.
- **Reusable UI Components:** Includes buttons, cards, form fields and feedback components.

#### Frontend Structure

```text
frontend/
  public/
  src/
    components/
      landing/
      layout/
      ui/
    pages/
    services/
    context/
    controllers/
    models/
    routes/
    utils/
    App.jsx
    main.jsx
    index.css
```

### Running the Project

#### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Configure the required database credentials and JWT secret in the `.env` file.

Start the backend:

```bash
npm run dev
```

#### Frontend Setup

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

### Sprint 2 Scope

Sprint 2 establishes the backend middleware foundation and frontend user interface. The login and registration pages provide the frontend foundation; connecting these forms to the backend authentication API is part of Sprint 3.

Advanced features such as upvoting, work orders, report verification and moderation are outside the scope of this sprint.
