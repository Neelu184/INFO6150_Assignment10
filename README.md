# INFO6150 Assignment 10: Admin & Employee Portal (CareerConnect)

Full-stack app with role-based access (admin / employee), Redux Toolkit state
management, and Material UI.

## Tech stack
- **Backend:** Node.js, Express, MongoDB (Mongoose), Swagger
- **Frontend:** React (Vite), Redux Toolkit, React Router, Material UI, Axios

## Features
- `POST /user/create` requires `type` (`admin` or `employee`); invalid values are rejected
- `GET /users` returns all users without passwords
- Login returns the user's `type`; routes are restricted by role
- **Admin:** Employees table (`/employees`), Add Job form (`/add-job`, calls `POST /create/job`)
- **Employee:** Home, About, Companies, Contact, and Jobs (`/jobs`, fetched from `GET /jobs`)
- Login required for every route
- Loading spinners and pagination (6 jobs per page)

## Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env     # then edit values if needed
node seedUsers.js        # creates the test admin and employee
npm run dev              # http://localhost:3000 (Swagger docs at /api-docs)
```

### Frontend
```bash
cd frontend
npm install
npm run dev              # http://localhost:5173
```

MongoDB must be running locally (default: `mongodb://127.0.0.1:27017`).

## Test accounts (created by `seedUsers.js`)
| Role | Email | Password |
|---|---|---|
| Admin | admin@example.com | Admin@1234 |
| Employee | employee@example.com | Employee@1234 |

## Project structure
```
backend/   controllers, models, routes, middleware, config
frontend/  src/store (Redux slices), src/pages, src/components, src/utils
```