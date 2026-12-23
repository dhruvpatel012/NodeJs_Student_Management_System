# Student Management System REST API

Keeping track of student records, courses, fees, and profile photos across spreadsheets quickly becomes hard to maintain. This REST API gives schools and training institutes a single, admin-protected backend to handle daily student operations cleanly and securely.
## Features
- Admin login with JWT and bcrypt password hashing
- Registration allowed for the first admin only
- Protected student CRUD operations
- Image upload (JPG, PNG, WEBP, max 2 MB)
- Student image is removed when the student is deleted

## Tech Stack
Node.js, Express, MongoDB (Mongoose), JWT, bcryptjs, Multer, dotenv

## Project Structure
```text
backend/
├── config/        # database and upload setup
├── controllers/   # business logic
├── middleware/    # JWT protection
├── models/        # Mongoose schemas
├── routes/        # API routes
├── uploads/       # student images
└── server.js      # entry point
```

## Getting Started

**Requirements:** Node.js, npm and MongoDB (local or Atlas)

```bash
cd backend
npm install
cp .env.example .env    # Command Prompt: copy .env.example .env
npm run server
```

The server runs at `http://localhost:5000`.

## Environment Variables
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=1d
```

## API Endpoints

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| GET | `/` | No | Health check |
| POST | `/api/admin/register` | No | Register first admin |
| POST | `/api/admin/login` | No | Login and get token |
| GET | `/api/admin/dashboard` | Yes | Admin dashboard |
| POST | `/api/students` | Yes | Add student |
| GET | `/api/students` | Yes | Get all students |
| GET | `/api/students/:id` | Yes | Get one student |
| PUT | `/api/students/:id` | Yes | Update student |
| DELETE | `/api/students/:id` | Yes | Delete student |

## Usage

1. Register the first admin with `name`, `email` and `password` (min 6 characters).
2. Log in and copy the token.
3. Send the token with protected requests:
   ```text
   Authorization: Bearer <token>
   ```

To add a student, send `multipart/form-data`:

| Field | Required |
| --- | --- |
| `name`, `email`, `mobile`, `course` | Yes |
| `fees`, `address`, `image` | No |

## Error Response
```json
{ "success": false, "message": "Error description" }
```

## Notes
- Register your admin before deploying.
- Uploaded images are publicly accessible by URL.
- Image replacement on update is not supported yet.