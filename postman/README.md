# Postman API Testing — Hamro Sahar Sprint 5

## Import

1. Open Postman.
2. Import `Hamro-Sahar-Sprint-5.postman_collection.json`.
3. Import `Hamro-Sahar-Local.postman_environment.json`.
4. Select the **Hamro Sahar Local** environment.
5. The imported environment is prefilled with the local seed accounts (`sita@hamrosahar.test` and `admin@hamrosahar.test`). Change them if your local seed accounts differ.
6. The registration request uses Postman's `{{$randomEmail}}` dynamic value so repeated runs do not fail due to a duplicate email.
7. Set `baseUrl` to `http://localhost:8000` unless the backend runs elsewhere.

## Recommended test order

1. Backend root and API information.
2. Register a new Citizen using **Body → form-data** and select a local file for `avatar`. Profile picture is mandatory for new Citizen registration.
3. Log in as the Citizen, then test `GET /api/auth/me`, profile update, avatar replace and avatar delete.
4. Test report list, nearby search, my reports, single report read, create with optional `photo`, update an owned Pending report, and delete.
5. Test comments list/create/update/delete. The create response automatically saves `commentId` in collection variables.
6. Log in as the Ward Admin before testing report status changes and announcement management. This replaces the Citizen cookie for the same Postman host.
7. Test published announcements, Admin management list, create, update and delete. The create response automatically saves `announcementId`.
8. Log out.

## File uploads

For any form-data request, choose **File** in the Type column and browse to a local JPEG, PNG or WebP image. Postman must send the multipart boundary automatically; do not manually set `Content-Type` for multipart requests.

- Citizen profile picture: field `avatar`, max 2 MB.
- Report evidence: field `photo`, optional, max 5 MB.
- Announcement image: field `image`, optional, max 5 MB.

The backend stores file bytes on local disk in `backend/uploads/`; the database stores relative paths. The server serves those files under `/uploads/`.

## Role and access checks

- Protected endpoints require a valid login cookie.
- Citizen can edit only their own Pending reports and own comments.
- Ward Admin can update report status, delete reports and manage announcements.
- Public announcement retrieval returns only published announcements.
- Public registration can create Citizens only; Admin accounts are provisioned separately.

## Postman cookie behavior

Postman automatically stores the `token` httpOnly cookie from the login response for the same `baseUrl`. When switching from Citizen to Admin, run the relevant Login request again. Use different Postman workspaces/collections or log in again when repeating tests under another role.
