# Overview

This is a workforce management application focused on shift scheduling. The application has been successfully migrated to use:

**Backend:** Hapi.js + TypeORM + PostgreSQL
**Frontend:** React (Vite-based, in /client directory)

# Migration Status - COMPLETED ✅

The backend has been successfully migrated from Express to Hapi.js and from Drizzle ORM to TypeORM.

**Current Structure:**
- `/server` - Hapi.js backend with TypeORM (running on port 5000)
- `/client` - Vite React frontend (needs Vite integration with Hapi)
- `/backend` - Development code (can be removed)
- `/frontend` - Material UI prototype (can be removed)

# Backend Architecture (Hapi.js + TypeORM)

## Technology Stack

- **Framework:** Hapi.js (replaced Express)
- **ORM:** TypeORM with EntitySchema (ES modules compatible)
- **Database:** PostgreSQL (Neon serverless)
- **Validation:** Joi
- **Logging:** Winston
- **Runtime:** tsx (ES modules)

## Directory Structure

```
server/
├── database/
│   ├── default/
│   │   ├── entity/        # TypeORM EntitySchema (no decorators)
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

## Key Implementation Details

### TypeORM with ES Modules
Due to Replit's ES modules + tsx environment, TypeORM decorators don't work (tsx/esbuild doesn't support `emitDecoratorMetadata`). Solution: **EntitySchema pattern** instead of class decorators.

```typescript
// Entity definition (not a class)
export const ShiftEntity = new EntitySchema<Shift>({
  name: "Shift",
  tableName: "shifts",
  columns: { /* ... */ }
});

// Usage in repository
const repository = AppDataSource.getRepository(ShiftEntity);
```

### ES Module Imports
All imports require `.js` extensions for ES modules:
```typescript
import { dbConnection } from "./database/index.js";
import createRoutes from "./routes/index.js";
```

## API Endpoints

All endpoints are prefixed with `/api/v1`

**Shifts:**
- `GET /shifts` - Get shifts with optional filter (startDate, endDate)
- `GET /shifts/:id` - Get shift by ID
- `POST /shifts?ignoreClash=true` - Create shift (with clash override)
- `PUT /shifts/:id?ignoreClash=true` - Update shift (with clash override)
- `DELETE /shifts/:id` - Delete shift

**Weeks:**
- `GET /weeks/:startDate` - Get week info (startDate must be Monday)
- `POST /weeks/:startDate/publish` - Publish week
- `GET /weeks/:date/published` - Check if week containing date is published

## Business Logic (Preserved)

All existing business logic has been maintained:

1. **Duration Validation:** 0 < duration < 24 hours
2. **Clash Detection:** Same-date shifts cannot overlap, includes cross-midnight support
3. **Week Publishing:** Monday-Sunday weeks, published weeks prevent modifications (403 status)
4. **Partial Update Validation:** Duration validation applied on all updates

## Test Results

All functionality verified:
- ✅ Create shifts (201)
- ✅ Get shifts (200)
- ✅ Update shifts (200)
- ✅ Delete shifts (200)
- ✅ Clash detection (409)
- ✅ Clash override with ?ignoreClash=true (201)
- ✅ Duration validation (400 for invalid)
- ✅ Cross-midnight shifts (201)
- ✅ Week publishing (200)
- ✅ Published week immutability (403)

# Frontend Architecture

Currently using the original Vite React frontend in `/client`. Integration with Hapi needs additional work:
- Frontend serving via Vite middleware requires adaptation for Hapi
- Alternative: Use h2o2 proxy or separate Vite dev server

Material UI prototype exists in `/frontend` but is not integrated.

# Running the Application

**Current Setup:**
```
npm run dev  # Starts Hapi.js backend on port 5000
```

The backend API is fully functional at:
- Base URL: http://localhost:5000
- API Routes: http://localhost:5000/api/v1/*
- Swagger Docs: http://localhost:5000/documentation

**Frontend Integration:** TBD (requires Vite middleware adaptation for Hapi)

# Database

Uses existing PostgreSQL database with TypeORM:
- `users` - Authentication
- `shifts` - Shift records (id, name, date, start_time, end_time, created_at, updated_at)
- `weeks` - Week publishing status (id, start_date, end_date, is_published, published_at, created_at)

Database connection via `process.env.DATABASE_URL`
Auto-synchronization disabled (schema already exists)

# User Preferences

Preferred communication style: Simple, everyday language.

# Migration Notes

**Challenges Solved:**
1. TypeORM decorators incompatible with tsx → Used EntitySchema pattern
2. ES modules require .js extensions → Updated all imports
3. Joi imports with ES modules → Changed from `import * as Joi` to `import Joi`
4. Entity constructor usage → Changed from `new Shift()` to plain objects

**Next Steps:**
- Integrate Vite frontend serving with Hapi (or use proxy)
- Remove /backend and /frontend development directories
- Implement Material UI frontend if desired
