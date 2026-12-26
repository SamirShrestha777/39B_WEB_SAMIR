# Hamro Sahar backend

Express 5 + PostgreSQL backend for the Hamro Sahar academic project. Authentication uses bcrypt password hashes and a JWT in an httpOnly cookie.

## Middleware (Sprint 2)

Middleware is applied in `server.js` before API routes:

1. `securityHeaders` — sets basic browser response security headers.
2. `cors` — checks the configured `CLIENT_URL`, allows credentialed requests and handles OPTIONS preflight requests.
3. `logger` — logs request method and URL.
4. `express.json` — parses JSON request bodies with a 1 MB limit.
5. `cookieParser` — exposes the httpOnly JWT cookie to authentication middleware.

Route middleware is implemented in `src/middleware/authMiddleware.js`:
- `requireAuth` — requires a valid session and loads `req.user`.
- `optionalAuth` — loads a valid user when available but does not reject public requests.
- `requireRole` — authorizes a role such as `ward_admin` after `requireAuth`.

Final middleware:
- `notFound` returns a JSON 404 for unknown API routes.
- `errorHandler` converts validation, database and unexpected errors into JSON responses.

## Setup

```powershell
npm install
Copy-Item .env.example .env
```

Set your PostgreSQL credentials, `JWT_SECRET`, `PORT=8000` and `CLIENT_URL=http://localhost:5173` in `.env`. Start the API:

```powershell
npm test
npm run dev
```

Optional local seed data:

```powershell
npm run seed
```

Seed accounts for local development only:
- Ward Admin: `admin@hamrosahar.test` / `Admin12345`
- Citizen: `sita@hamrosahar.test` / `Citizen12345`
- Citizen: `ram@hamrosahar.test` / `Citizen12345`

## Backend status in the browser console

The frontend automatically checks whether this backend is reachable by requesting the existing root route (`GET /`) when the application loads. Open the browser Developer Tools with **F12** and select **Console** to see `Server Status: HEALTHY` or `Server Status: UNHEALTHY`, along with an expandable status object. No `/api/health` endpoint is required.
## Auth API

| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create a Citizen account |
| POST | `/api/auth/login` | Public | Verify credentials and set JWT cookie |
| POST | `/api/auth/logout` | Public | Clear the JWT cookie |
| GET | `/api/auth/me` | Authenticated | Return the current public user, including `created_at` |
| PUT | `/api/auth/me` | Authenticated | Update the current user’s name, email and optional ward number |

The login response includes `user_id`, `full_name`, `email`, `role`, `ward_no` and `created_at` for the dashboard. The protected `/api/auth/me` response returns the same public user fields. The PUT endpoint updates only the authenticated user identified by the session; it never accepts a client-supplied user ID, role or password.

See `../0.0-Notes/api-tests.http` for examples of the report endpoints.


## Sprint 4 — Report RBAC and Profile Management

Report CRUD remains available through `reportRoutes.js`. Citizens can create reports, retrieve public reports and their own reports, edit their own Pending reports, and withdraw their own Pending reports. Ward Administrators can change report status and delete reports. These restrictions are enforced in the backend controller and `authMiddleware.js`, not just in the React interface.

The new profile endpoint is `PUT /api/auth/me`. It is protected by `requireAuth` and permits only `full_name`, `email` and `ward_no`. Validation is performed in `utils/validator.js`; the model query uses an allow-listed set of public fields. Role and password changes are not accepted by this route.


## Sprint 5 — Local File Uploads, Comments and Announcements

### Local upload storage

The upload root is `backend/uploads/`. `src/config/paths.js` defines the path, `src/middleware/upload.js` parses the multipart request and writes generated filenames, and `src/middleware/checkFileSignature.js` checks the actual image signature. The allowed image types are JPEG, PNG and WebP. Profile images are limited to 2 MB; report and announcement images are limited to 5 MB. Uploaded files are served by Express under `/uploads/`. The database stores relative paths such as `avatars/<filename>.png`, not the binary image data.

The multipart parser uses the Node.js Web Request `FormData` parser, so run this backend on Node.js 20 or later. Uploaded files are local to the backend machine; do not commit real uploaded files.

### Profile picture rules

- New Citizen registration requires the multipart field `avatar`.
- Ward Admin accounts are provisioned separately; their `avatar_path` is nullable, so an Admin can have no picture.
- `PUT /api/profile/avatar` replaces the authenticated user's picture.
- `DELETE /api/profile/avatar` removes it and returns an initials fallback in the frontend.
- The profile model stores only the relative upload path in `users.avatar_path`.

### Additional CRUD

- Comments use `report_comments`; a comment includes `commenter_avatar_path` and `commenter_role` in read responses. Authors can edit their own comments; authors and Ward Admins can delete comments.
- Ward Announcements use `ward_announcements`. Only Ward Admins can manage them; the public list returns published notices. Announcement images are optional.
- Reports accept an optional multipart `photo` file on create and pending-report update.

### Sprint 5 APIs

| Method | Route | Access |
|---|---|---|
| PUT | `/api/profile/avatar` | Authenticated |
| DELETE | `/api/profile/avatar` | Authenticated |
| GET | `/api/comments/reports/:reportId` | Public for visible reports |
| POST | `/api/comments/reports/:reportId` | Authenticated |
| PUT | `/api/comments/:commentId` | Comment author |
| DELETE | `/api/comments/:commentId` | Author or Ward Admin |
| GET | `/api/announcements` | Public |
| GET | `/api/announcements/manage` | Ward Admin |
| POST | `/api/announcements` | Ward Admin |
| PUT | `/api/announcements/:id` | Ward Admin |
| DELETE | `/api/announcements/:id` | Ward Admin |

See `../postman/Hamro-Sahar-Sprint-5.postman_collection.json` for the Postman collection. Run it against a configured local database and select local files in multipart fields where requested.
