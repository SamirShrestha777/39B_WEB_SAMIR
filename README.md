# Hamro Sahar - Snap, share, repair!

Civic issue reporting web app for the Kathmandu Valley (ST5007CEM Web Development).
Residents report problems (potholes, street lights, garbage, water leaks) with a map pin,
and ward admins turn them into work orders.

## Sprint 1 - Authentication, Map and Report CRUD

Backend: Node.js, Express 5, PostgreSQL (`pg`), JWT in an httpOnly cookie, bcryptjs.

### Run it

```bash
cd backend
npm install
cp .env.example .env      # then fill in DB_PASSWORD and JWT_SECRET
npm run dev               # creates the database and tables on first start
npm run seed              # optional: sample admin, citizens and Kathmandu reports
```

Generate a JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Seed logins (development only): `admin@hamrosahar.test / Admin12345` (ward admin),
`sita@hamrosahar.test / Citizen12345` (citizen).

### API

| Method | Route | Who | What |
|---|---|---|---|
| POST | /api/auth/register | public | Create a citizen account |
| POST | /api/auth/login | public | Log in, sets the cookie |
| POST | /api/auth/logout | public | Clears the cookie |
| GET | /api/auth/me | logged in | Current user |
| GET | /api/reports | public | List reports. Filters: `category`, `status`, `ward_no`, `limit`, `offset` |
| GET | /api/reports/nearby | public | Map. `lat`, `lng`, `radius_km` (default 2, max 20) plus the same filters, closest first |
| GET | /api/reports/mine | logged in | My reports |
| GET | /api/reports/:id | public | One report (hidden ones only for owner / admin) |
| POST | /api/reports | logged in | Create a report |
| PUT | /api/reports/:id | owner | Edit own report while it is Pending |
| PATCH | /api/reports/:id/status | ward admin | Pending / In Progress / Resolved |
| DELETE | /api/reports/:id | owner or admin | Owners can withdraw only while Pending |

`0.0-Notes/api-tests.http` has a ready request for each route (VS Code REST Client).

### Folder structure

```
backend/
  server.js
  src/
    config/       db.js, initDb.js
    controllers/  authController.js, reportController.js
    data/         seedReports.js
    middleware/   auth.js, cors.js, errorHandler.js, logger.js, notFound.js
    models/       userModel.js, reportModel.js
    routes/       authRoutes.js, reportRoutes.js
    scripts/      seedData.js, showUsers.js, showReports.js, resetDb.js
    utils/        AppError.js, token.js, validator.js
```

### Not in Sprint 1 yet

Photo upload (Sprint 2, `photo_url` column is ready), upvotes and filters UI (Sprint 2),
work orders (Sprint 3, `order_id` gets its foreign key then), verification and flag moderation (Sprint 4).
