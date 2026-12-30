# TECHSACH.IN — Website + Admin Backend

## Project
- `frontend/` — React, Vite, Tailwind CSS and Framer Motion public website.
- `backend/` — Express API, MongoDB models, admin authentication and contact enquiry management.

## 1. Configure backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and set:
- `MONGODB_URI` — MongoDB connection string.
- `JWT_SECRET` — random secret of at least 32 characters.
- `ADMIN_EMAIL` and `ADMIN_PASSWORD` — initial admin credentials.
- `CLIENT_URL` — frontend origin (comma-separated for more than one origin).
- SMTP values are optional. Contact enquiries are stored even when SMTP is not configured.

Start the API:

```bash
npm run dev
```

Health check: `http://localhost:5000/api/health`

On first startup, the server creates the admin account using `ADMIN_EMAIL` and `ADMIN_PASSWORD` if that email does not already exist. Changing the environment password later does not overwrite an existing account's password.

## 2. Configure frontend

```bash
cd frontend
npm install
```

Copy `.env.example` to `.env` and set `VITE_API_URL=http://localhost:5000/api` (or your deployed API URL).

Start the frontend:

```bash
npm run dev
```

Public site: `http://localhost:5173`
Admin login: `http://localhost:5173/admin/login`

## 3. Admin features
- Secure admin login using a bcrypt-hashed password and signed JWT.
- Dashboard counts for total, new, pending and resolved enquiries.
- Search and filter enquiries.
- View contact details and messages.
- Change status: new, pending, replied or resolved.
- Save private admin notes and delete enquiries.

## 4. API routes

Public:
- `POST /api/contact`
- `GET /api/health`

Admin (send `Authorization: Bearer <token>`):
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/contact/admin/stats`
- `GET /api/contact/admin`
- `GET /api/contact/admin/:id`
- `PATCH /api/contact/admin/:id`
- `DELETE /api/contact/admin/:id`

## Security notes
- Never commit `.env` or expose `JWT_SECRET`, SMTP credentials or admin password.
- Use a unique strong admin password and a long random JWT secret.
- Configure production `CLIENT_URL` to your exact frontend domain.
- Use HTTPS in production.
- The project includes rate limiting on login and public contact submission.
