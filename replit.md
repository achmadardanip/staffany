# Overview

This is a workforce management application focused on shift scheduling. The application has been migrated to use:

**Backend:** Hapi.js + TypeORM + PostgreSQL
**Frontend:** React + Material UI + Redux + React Router (v5)

# Migration Status

The app structure has been reorganized into:
- `/backend` - Hapi.js backend with TypeORM
- `/frontend` - React frontend with Material UI
- `/server` and `/client` - Legacy code (can be removed after testing)

# Backend Architecture (New - Hapi.js + TypeORM)

## Technology Stack

- **Framework:** Hapi.js (replaces Express)
- **ORM:** TypeORM (replaces Drizzle)
- **Database:** PostgreSQL (Neon serverless)
- **Validation:** Joi
- **Logging:** Winston

## Directory Structure

```
backend/src/
├── database/
│   ├── default/
│   │   ├── entity/        # TypeORM entities
│   │   └── repository/    # Database repositories
│   └── index.ts          # Database connection
├── routes/
│   └── v1/
│       └── shifts/       # Shift & week route handlers
├── usecases/             # Business logic layer
├── shared/
│   ├── dtos/            # Joi validation schemas
│   ├── functions/       # Helper functions
│   └── interfaces/      # TypeScript interfaces
└── index.ts              # Hapi server entry point
```

## API Endpoints

All endpoints are prefixed with `/api/v1`

**Shifts:**
- `GET /shifts` - Get shifts with filter (startDate, endDate)
- `GET /shifts/:id` - Get shift by ID
- `POST /shifts` - Create shift (supports ?ignoreClash=true)
- `PUT /shifts/:id` - Update shift (supports ?ignoreClash=true)
- `DELETE /shifts/:id` - Delete shift

**Weeks:**
- `GET /weeks/:startDate` - Get week info
- `POST /weeks/:startDate/publish` - Publish week
- `GET /weeks/:date/published` - Check if week is published

# Frontend Architecture (New - Material UI)

## Technology Stack

- **Framework:** React 19
- **UI Library:** Material UI v6
- **Routing:** React Router v5
- **State:** Redux
- **Time Picker:** Material UI X Date Pickers (24-hour format, ampm={false})
- **Data Tables:** react-data-table-component

## Directory Structure

```
frontend/src/
├── components/         # Reusable components
├── pages/             # Page components
├── layouts/           # Layout components
├── helper/
│   ├── api/          # API client functions
│   └── error/        # Error handling
└── commons/          # Theme & colors
```

## Key Features

1. **Shift CRUD Operations** - Material UI forms with validation
2. **Clash Detection** - Server-side validation with override capability
3. **Week Publishing** - Monday-Sunday weeks with immutable published weeks
4. **Material UI Time Picker** - 24-hour format (ampm={false})

# Business Logic (Maintained)

All existing business logic has been preserved:

1. **Duration Validation:** 0 < duration < 24 hours
2. **Clash Detection:** Cross-midnight support with timestamp normalization
3. **Week Publishing:** Published weeks prevent modifications (403 status)
4. **Partial Update Validation:** Duration validation on all updates

# Running the Application

**Backend (Port 3001):**
```
cd backend
npm run dev
```

**Frontend (Port 5000):**
```
cd frontend
npm start
```

Or use the workspace dev script (TBD).

# Database

Uses the existing PostgreSQL database with TypeORM. Tables remain the same:
- `users` - Authentication
- `shifts` - Shift records
- `weeks` - Week publishing status

# User Preferences

Preferred communication style: Simple, everyday language.
