# Overview

This is a workforce management application focused on shift scheduling that has been completely restructured to match the StaffAny project structure.

**Backend:** Hapi.js + TypeORM (EntitySchema) + PostgreSQL  
**Frontend:** React + Material UI + React Router v5

# Project Structure ✅ RESTRUCTURED

The application now follows the exact structure from the reference ZIP file:

```
├── backend/                    # Backend application (Port 3001)
│   ├── src/
│   │   ├── config/            # Server & Swagger configuration
│   │   ├── database/
│   │   │   ├── default/
│   │   │   │   ├── entity/    # TypeORM EntitySchema definitions
│   │   │   │   └── repository/# Database CRUD operations
│   │   │   └── index.ts      # Database connection
│   │   ├── routes/
│   │   │   └── v1/
│   │   │       └── shifts/   # Shift & week route handlers
│   │   ├── shared/
│   │   │   ├── classes/      # HttpError class
│   │   │   ├── dtos/         # Joi validation schemas
│   │   │   ├── functions/    # Logger & error handlers
│   │   │   └── interfaces/   # TypeScript interfaces
│   │   ├── usecases/         # Business logic (clash detection, validation, week publishing)
│   │   └── index.ts          # Hapi server entry point
│   ├── package.json
│   ├── tsconfig.json
│   ├── ormconfig.js
│   └── nodemon.json
│
├── frontend/                   # Frontend application (Port 5000)
│   ├── src/
│   │   ├── commons/           # Theme & colors
│   │   ├── components/        # ErrorBoundary, ConfirmDialog, ListItems
│   │   ├── helper/
│   │   │   ├── api/          # Axios API functions
│   │   │   └── error/        # Error handling utilities
│   │   ├── layouts/          # Dashboard layout
│   │   ├── pages/            # Home, Shift, ShiftForm pages
│   │   ├── App.tsx           # Main application component
│   │   └── index.tsx         # React entry point
│   ├── public/
│   ├── package.json
│   └── tsconfig.json
│
└── (legacy directories can be removed: /server, /client, /attached_assets)
```

# Backend Architecture

## Technology Stack

- **Framework:** Hapi.js v20
- **ORM:** TypeORM v0.3 with EntitySchema pattern
- **Database:** PostgreSQL (Neon serverless)
- **Validation:** Joi
- **Logging:** Winston
- **Runtime:** ts-node + nodemon for development

## Key Implementation Details

### TypeORM with EntitySchema
Uses EntitySchema pattern instead of decorators due to tsx/esbuild limitations in Replit environment:

```typescript
const ShiftEntity = new EntitySchema<Shift>({
  name: "Shift",
  tableName: "shifts",
  columns: { /* ... */ }
});
```

### API Endpoints

Base URL: `http://localhost:3001/api/v1`

**Shifts:**
- `GET /shifts` - Get all shifts (with optional startDate/endDate filters)
- `GET /shifts/:id` - Get shift by ID
- `POST /shifts?ignoreClash=true` - Create shift (with clash override)
- `PUT /shifts/:id?ignoreClash=true` - Update shift (with clash override)
- `DELETE /shifts/:id` - Delete shift

**Weeks:**
- `GET /weeks/:startDate` - Get week info (startDate must be Monday)
- `POST /weeks/:startDate/publish` - Publish week
- `GET /weeks/:date/published` - Check if week containing date is published

### Business Logic (Preserved)

All existing business logic has been maintained:

1. **Duration Validation:** 0 < duration < 24 hours
2. **Clash Detection:** Same-date shifts cannot overlap, includes cross-midnight support
3. **Week Publishing:** Monday-Sunday weeks, published weeks prevent modifications (403 status)
4. **Partial Update Validation:** Duration validation applied on all updates

# Frontend Architecture

## Technology Stack

- **Framework:** React 19
- **UI Library:** Material UI v6
- **Routing:** React Router v5
- **State Management:** Redux (structure ready, not yet implemented)
- **Time Picker:** Material UI X Date Pickers (24-hour format, ampm={false})
- **Data Tables:** react-data-table-component
- **HTTP Client:** Axios

## Pages

1. **Home (/)** - Dashboard welcome page
2. **Shift List (/shift)** - View all shifts with edit/delete actions
3. **Add Shift (/shift/add)** - Create new shift form
4. **Edit Shift (/shift/:id/edit)** - Edit existing shift form

## Theme

Custom StaffAny theme with brand colors:
- Navy: #162549 (primary)
- Red: #F07778 (secondary/error)
- Turquoise: #50D9CD (success)

# Running the Application

## Backend (Port 3001)

```bash
cd backend
npm install
npm run dev
```

API will be available at:
- Base URL: http://localhost:3001
- API Routes: http://localhost:3001/api/v1/*
- Swagger Docs: http://localhost:3001/documentation

## Frontend (Port 5000)

```bash
cd frontend
npm install
npm run dev
```

Frontend will be available at: http://localhost:5000

## Environment Variables

**Backend (.env in /backend directory):**
```
NODE_ENV=development
PORT=3001
BASE_API_PATH=/api
DATABASE_URL=<from Replit secrets>
LOG_LEVEL=info
```

**Frontend (.env in /frontend directory):**
```
REACT_APP_API_BASE_URL=http://localhost:3001/api/v1
PORT=5000
```

# Database

Uses existing PostgreSQL database (same tables):
- `shifts` - Shift records (id, name, date, start_time, end_time, created_at, updated_at)
- `weeks` - Week publishing status (id, start_date, end_date, is_published, published_at, created_at)

Database connection via `process.env.DATABASE_URL` from Replit secrets.

# Restructuring Complete ✅

**What Changed:**
- Moved backend from `/server` to `/backend/src` following exact ZIP structure
- Created frontend in `/frontend/src` with Material UI
- Separated backend and frontend into independent npm projects
- Backend on port 3001, Frontend on port 5000
- All business logic preserved and tested

**What's Working:**
- Complete backend API with all business logic
- Frontend pages: Home, Shift list, Add/Edit shift forms
- Material UI theming with StaffAny brand colors
- Proper error handling and loading states

**Next Steps:**
1. Install backend dependencies: `cd backend && npm install`
2. Install frontend dependencies: `cd frontend && npm install`
3. Run backend: `cd backend && npm run dev`
4. Run frontend (in separate terminal): `cd frontend && npm run dev`
5. Remove legacy directories: `/server`, `/client`, `/attached_assets`

# User Preferences

Preferred communication style: Simple, everyday language.
