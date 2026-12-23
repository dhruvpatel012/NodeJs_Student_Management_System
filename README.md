# Student Management System REST API

A backend REST API for managing student records and administrator authentication, built with Node.js, Express, MongoDB/Mongoose, Multer, JWT, and bcryptjs using a `models / routes / controllers` architecture.

---

## Features & Tech Stack

### Features
- Bootstrap administrator registration (only allowed when no admin exists yet) and login with bcrypt password hashing and JWT authentication.
- Protected administrator dashboard and student CRUD endpoints guarded by Bearer token middleware.
- Full CRUD endpoints for student records (`POST`, `GET`, `PUT`, `DELETE`) with allowlisted update fields and automatic image deletion when a student is deleted.
- Student profile image upload (`multipart/form-data`, field name `image`) with MIME type (`image/jpeg`, `image/png`, `image/webp`) and file size (2 MB) limits, JSON `400` error responses, and automatic cleanup if database insertion fails.
- Automatic `uploads/` folder creation and required environment variable validation at startup, plus static file serving under `/uploads`.

### Tech Stack
- **Runtime:** Node.js (CommonJS)
- **Framework:** Express (`^5.3.0`)
- **Database & ODM:** MongoDB & Mongoose (`^9.13.4`)
- **Authentication:** JSON Web Token (`jsonwebtoken ^9.0.3`), `bcryptjs` (`^3.0.3`)
- **File Uploads:** Multer (`^2.5.0`)
- **Configuration & Dev Tooling:** `dotenv` (`^18.0.10`), `nodemon` (`^3.1.14`)

---

## Folder Structure

```text
NodeJs_Final_Project/
├── README.md
└── backend/
    ├── .env.example
    ├── .gitignore
    ├── package.json
    ├── package-lock.json
    ├── server.js
    ├── config/
    │   ├── db.js
    │   └── multer.js
    ├── controllers/
    │   ├── adminController.js
    │   └── studentController.js
    ├── middleware/
    │   └── authMiddleware.js
    ├── models/
    │   ├── Admin.js
    │   └── Student.js
    ├── routes/
    │   ├── adminRoutes.js
    │   └── studentRoutes.js
    └── uploads/
```

---

## Prerequisites & Installation

### Prerequisites
- Node.js and npm installed
- A running MongoDB instance (local MongoDB or MongoDB Atlas)

### Installation
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in `backend/` using `backend/.env.example` as a template:
   ```bash
   cp .env.example .env
   ```
   The server validates `MONGO_URI` and `JWT_SECRET` at startup and creates `backend/uploads/` automatically if it does not exist.

---

## Environment Variables

Configure the following variables inside `backend/.env` (never commit `.env` to version control):

| Variable | Required | Default | Description | Example Placeholder |
| --- | --- | --- | --- | --- |
| `PORT` | No | `5000` | Port the Express server listens on | `5000` |
| `MONGO_URI` | Yes | — | MongoDB connection string | `mongodb://localhost:27017/student_management` |
| `JWT_SECRET` | Yes | — | Secret key used to sign and verify JWTs | `replace_with_a_strong_random_secret` |
| `JWT_EXPIRES_IN` | No | `1d` | JWT expiration duration passed to `jsonwebtoken` | `1d` |

---

## How to Run

From the `backend/` directory, start the development server using the script defined in `backend/package.json`:

```bash
npm run server
```

This runs `nodemon server.js`.

> **Note:** `backend/package.json` currently defines `"server"` (`nodemon server.js`) and `"test"` (a placeholder that exits with an error because no tests are configured). There is no `"start"` script defined.

Once started, the server listens on `http://localhost:5000` (or the configured `PORT`).

---

## API Reference

All `/api/students` routes and `GET /api/admin/dashboard` require a valid Bearer JWT via the `protect` middleware (`protect` runs before Multer on student uploads).

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/` | Public | Health check message |
| `POST` | `/api/admin/register` | Public (first admin only) | Register the initial administrator (`403` once an admin exists) |
| `POST` | `/api/admin/login` | Public | Authenticate administrator and receive a JWT |
| `GET` | `/api/admin/dashboard` | Protected (Bearer JWT) | Access admin dashboard and decoded token claims |
| `POST` | `/api/students` | Protected (Bearer JWT) | Create a student record (optional `image` upload) |
| `GET` | `/api/students` | Protected (Bearer JWT) | Retrieve all student records |
| `GET` | `/api/students/:id` | Protected (Bearer JWT) | Retrieve a single student record by ID |
| `PUT` | `/api/students/:id` | Protected (Bearer JWT) | Update allowlisted student fields by ID |
| `DELETE` | `/api/students/:id` | Protected (Bearer JWT) | Delete a student record and its stored image by ID |
| `GET` | `/uploads/<filename>` | Public (Static) | Fetch an uploaded student profile image |

---

## Sample Requests & Responses

### 1. Health Check — `GET /`

**Request:**
```bash
curl http://localhost:5000/
```

**Response (`200 OK`, `text/html`):**
```text
Student Management System API Running
```

---

### 2. Register Admin — `POST /api/admin/register`

Only succeeds when no administrator exists in the database; subsequent calls return `403 Forbidden`.

**Request:**
```bash
curl -X POST http://localhost:5000/api/admin/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Admin",
    "email": "alice@example.com",
    "password": "password123"
  }'
```

**Response (`201 Created`):**
```json
{
  "success": true,
  "message": "Admin registered successfully",
  "data": {
    "id": "65f1a2b3c4d5e6f7a8b9c0d1",
    "name": "Alice Admin",
    "email": "alice@example.com",
    "role": "admin"
  }
}
```

---

### 3. Login Admin — `POST /api/admin/login`

**Request:**
```bash
curl -X POST http://localhost:5000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "alice@example.com",
    "password": "password123"
  }'
```

**Response (`200 OK`):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "<jwt_token>",
  "data": {
    "id": "65f1a2b3c4d5e6f7a8b9c0d1",
    "name": "Alice Admin",
    "email": "alice@example.com",
    "role": "admin"
  }
}
```

---

### 4. Admin Dashboard — `GET /api/admin/dashboard`

**Request:**
```bash
curl http://localhost:5000/api/admin/dashboard \
  -H "Authorization: Bearer <jwt_token>"
```

**Response (`200 OK`):**
```json
{
  "success": true,
  "message": "Welcome to Admin Dashboard",
  "admin": {
    "id": "65f1a2b3c4d5e6f7a8b9c0d1",
    "role": "admin",
    "iat": 1710000000,
    "exp": 1710086400
  }
}
```

---

### 5. Create Student (with Image Upload) — `POST /api/students`

Uses `multipart/form-data` with the file field named **`image`**. Allowed MIME types: `image/jpeg`, `image/png`, `image/webp` (max 2 MB).

**Request:**
```bash
curl -X POST http://localhost:5000/api/students \
  -H "Authorization: Bearer <jwt_token>" \
  -F "name=John Doe" \
  -F "email=john.doe@example.com" \
  -F "mobile=1234567890" \
  -F "course=Computer Science" \
  -F "fees=1500" \
  -F "address=123 Main Street" \
  -F "image=@/path/to/photo.jpg"
```

**Response (`201 Created`):**
```json
{
  "success": true,
  "message": "Student added successfully",
  "data": {
    "_id": "65f1a2b3c4d5e6f7a8b9c0d2",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "mobile": "1234567890",
    "course": "Computer Science",
    "fees": 1500,
    "address": "123 Main Street",
    "image": "uploads/1710000123456-987654321.jpg",
    "status": true,
    "createdAt": "2024-03-10T10:00:00.000Z",
    "updatedAt": "2024-03-10T10:00:00.000Z",
    "__v": 0
  }
}
```

Uploaded images can then be retrieved at `http://localhost:5000/uploads/1710000123456-987654321.jpg`.

---

### 6. Get All Students — `GET /api/students`

**Request:**
```bash
curl http://localhost:5000/api/students \
  -H "Authorization: Bearer <jwt_token>"
```

**Response (`200 OK`):**
```json
{
  "success": true,
  "total": 1,
  "data": [
    {
      "_id": "65f1a2b3c4d5e6f7a8b9c0d2",
      "name": "John Doe",
      "email": "john.doe@example.com",
      "mobile": "1234567890",
      "course": "Computer Science",
      "fees": 1500,
      "address": "123 Main Street",
      "image": "uploads/1710000123456-987654321.jpg",
      "status": true,
      "createdAt": "2024-03-10T10:00:00.000Z",
      "updatedAt": "2024-03-10T10:00:00.000Z",
      "__v": 0
    }
  ]
}
```

---

### 7. Get Single Student — `GET /api/students/:id`

**Request:**
```bash
curl http://localhost:5000/api/students/65f1a2b3c4d5e6f7a8b9c0d2 \
  -H "Authorization: Bearer <jwt_token>"
```

**Response (`200 OK`):**
```json
{
  "success": true,
  "data": {
    "_id": "65f1a2b3c4d5e6f7a8b9c0d2",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "mobile": "1234567890",
    "course": "Computer Science",
    "fees": 1500,
    "address": "123 Main Street",
    "image": "uploads/1710000123456-987654321.jpg",
    "status": true,
    "createdAt": "2024-03-10T10:00:00.000Z",
    "updatedAt": "2024-03-10T10:00:00.000Z",
    "__v": 0
  }
}
```

---

### 8. Update Student — `PUT /api/students/:id`

Only `name`, `email`, `mobile`, `course`, `fees`, `address`, and `status` are accepted; other fields (such as `image`) are ignored.

**Request:**
```bash
curl -X PUT http://localhost:5000/api/students/65f1a2b3c4d5e6f7a8b9c0d2 \
  -H "Authorization: Bearer <jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "course": "Data Science",
    "fees": 2000,
    "status": true
  }'
```

**Response (`200 OK`):**
```json
{
  "success": true,
  "message": "Student updated successfully",
  "data": {
    "_id": "65f1a2b3c4d5e6f7a8b9c0d2",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "mobile": "1234567890",
    "course": "Data Science",
    "fees": 2000,
    "address": "123 Main Street",
    "image": "uploads/1710000123456-987654321.jpg",
    "status": true,
    "createdAt": "2024-03-10T10:00:00.000Z",
    "updatedAt": "2024-03-10T10:05:00.000Z",
    "__v": 0
  }
}
```

---

### 9. Delete Student — `DELETE /api/students/:id`

Deletes the student record and removes its associated image file from `uploads/` if present.

**Request:**
```bash
curl -X DELETE http://localhost:5000/api/students/65f1a2b3c4d5e6f7a8b9c0d2 \
  -H "Authorization: Bearer <jwt_token>"
```

**Response (`200 OK`):**
```json
{
  "success": true,
  "message": "Student deleted successfully",
  "data": {
    "_id": "65f1a2b3c4d5e6f7a8b9c0d2",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "mobile": "1234567890",
    "course": "Data Science",
    "fees": 2000,
    "address": "123 Main Street",
    "image": "uploads/1710000123456-987654321.jpg",
    "status": true,
    "createdAt": "2024-03-10T10:00:00.000Z",
    "updatedAt": "2024-03-10T10:05:00.000Z",
    "__v": 0
  }
}
```

---

## Authentication Flow

1. **Register (Bootstrap Only):** Send `name`, `email`, and `password` (minimum 6 characters) to `POST /api/admin/register` when no admin exists yet. The server hashes the password with `bcryptjs` (10 salt rounds) and saves the admin with default role `"admin"`. Subsequent calls return `403`.
2. **Login:** Send `email` and `password` to `POST /api/admin/login`. The server queries the stored hash using `.select("+password")`, compares hashes via `bcrypt.compare`, and returns a signed JWT containing `{ id, role }` expiring in `JWT_EXPIRES_IN` (or `"1d"` by default).
3. **Access Protected Routes:** Include the token in the `Authorization` header as a Bearer token:
   ```text
   Authorization: Bearer <jwt_token>
   ```
   The `protect` middleware (`backend/middleware/authMiddleware.js`) verifies the token using `JWT_SECRET` and attaches the decoded payload to `req.admin` across `GET /api/admin/dashboard` and all `/api/students` routes.

---

## Error Format & Status Codes

### Standard JSON Error Format
All controller, authentication middleware, and Multer upload errors return JSON in this structure:

```json
{
  "success": false,
  "message": "Error description"
}
```

### HTTP Status Codes

| Status Code | Meaning | Where Used |
| --- | --- | --- |
| `200` | OK | Health check, admin login, dashboard, get/update/delete student |
| `201` | Created | Initial admin registration, student creation |
| `400` | Bad Request | Missing/invalid registration or login fields, invalid student ObjectId, Mongoose validation errors, Multer file size/type errors |
| `401` | Unauthorized | Invalid login credentials, missing/malformed/invalid/expired Bearer token |
| `403` | Forbidden | Admin registration attempted when an admin account already exists |
| `404` | Not Found | Student record not found for `GET`/`PUT`/`DELETE` by ID |
| `409` | Conflict | Admin email already registered |
| `500` | Internal Server Error | Unexpected server/database errors |

---

## Known Limitations & Future Improvements

- **Image Replacement on Update:** `PUT /api/students/:id` accepts JSON only and does not support uploading a replacement image via Multer.
- **Request Body & Format Validation:** Controllers destructure `req.body` without a schema validator (e.g., `zod` or `express-validator`) for email/mobile formats or missing `Content-Type` headers.
- **Inconsistent Error Status Codes:** `createStudent` and `updateStudent` return `400` for duplicate-email (`11000`) and unexpected DB errors instead of `409`/`500`.
- **Missing Operational Features:** No `"start"` script in `backend/package.json`, no automated tests, no pagination/search on `GET /api/students`, no CORS or security headers (`helmet`), and no rate limiting on auth endpoints.
