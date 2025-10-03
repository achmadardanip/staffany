# Overview

This is a workforce management application focused on shift scheduling, built as a full-stack web application. The system allows users to manage shifts with features including clash detection, week-based publishing, and comprehensive shift CRUD operations. The application implements business logic to prevent scheduling conflicts while providing flexibility for authorized overrides.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Technology Stack

**Frontend:**
- React with TypeScript for the UI framework
- Vite as the build tool and development server
- Wouter for client-side routing
- Redux Toolkit for global state management
- TanStack Query (React Query) for server state management
- Shadcn UI components built on Radix UI primitives
- Tailwind CSS for styling with custom theme variables

**Backend:**
- Express.js as the HTTP server framework
- TypeScript for type safety across the stack
- Drizzle ORM for database operations
- Neon serverless PostgreSQL as the database provider
- Session-based architecture using connect-pg-simple

## Database Design

The schema uses PostgreSQL with three main tables:

**Users Table:** Basic authentication with username/password fields

**Shifts Table:** Core entity with fields for name, date, start time, end time, and timestamps. Shifts can span past midnight but cannot exceed 24 hours from start time.

**Weeks Table:** Tracks weekly publishing status with start/end dates, published flag, and publish timestamp. A week runs Monday through Sunday.

## API Architecture

RESTful API endpoints organized around shifts and weeks:
- GET `/api/shifts` - Retrieves shifts for a date range
- POST `/api/shifts` - Creates new shifts with optional clash override via query parameter
- PUT `/api/shifts/:id` - Updates existing shifts with clash validation
- DELETE `/api/shifts/:id` - Removes shifts (blocked if week is published)
- Week publishing endpoints for status checks and publishing operations

## Business Logic Implementation

**Clash Detection:** The system validates that new/updated shifts don't overlap with existing shifts. A shift ending at the exact moment another begins is not considered a clash. The logic accounts for shifts spanning midnight by checking both the primary date and next-day conflicts.

**Clash Override:** When a clash is detected, the API returns a 409 status with details about the conflicting shift. Users can bypass this by adding `?ignoreClash=true` to the request.

**Week Publishing:** Shifts are organized into week-long periods (Monday-Sunday). Once published, a week becomes immutable - no shifts can be created, edited, or deleted within that timeframe.

**Date Validation:** Shifts can extend past midnight but the end time cannot reach or exceed the start time on the following day (max 23:59 duration).

## State Management Strategy

The application uses a hybrid approach:
- Redux for shift data and week status (used for form state and local UI state)
- React Query for API communication and server state caching
- URL parameters for preserving week selection across navigation/refresh

## Frontend Architecture

**Component Organization:**
- Layout components (Header, Sidebar) provide navigation structure
- Shift-specific components (WeekPicker, ShiftTable, AddShiftForm, ClashModal) handle core functionality
- Reusable Shadcn UI components in the ui directory
- Type definitions separated into dedicated types directory

**Routing:** Wouter provides lightweight client-side routing with URL state management for week selection

**Form Handling:** React Hook Form with Zod validation ensures type-safe form submissions matching backend schema

## External Dependencies

**Neon Database:** Serverless PostgreSQL provider using WebSocket connections for database access. The connection is configured through the `@neondatabase/serverless` package with WebSocket support via the `ws` package.

**Drizzle ORM:** Type-safe database toolkit with schema defined in shared directory, enabling type sharing between frontend and backend. Migrations stored in `/migrations` directory.

**Shadcn UI:** Component library built on Radix UI primitives, configured for the "new-york" style with Tailwind integration and custom color theming.

**Replit Development Tools:** Integration with Replit-specific plugins for development (cartographer, dev-banner, runtime error overlay) enabled only in development mode.

## Monorepo Structure

The codebase follows a client-server monorepo pattern:
- `/client` - React frontend application
- `/server` - Express backend API
- `/shared` - Shared TypeScript types and Drizzle schema
- Path aliases configured for clean imports (@, @shared, @assets)

## Build and Deployment

Development uses tsx for TypeScript execution. Production build involves:
1. Vite builds the frontend to `/dist/public`
2. esbuild bundles the server to `/dist` as ESM modules
3. Single Node.js process serves both static files and API endpoints