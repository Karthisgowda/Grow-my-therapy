# replit.md

## Overview

This is a professional therapy practice website for "Dr. Maya Reynolds, PsyD" - a trauma-informed psychology practice. The application is a full-stack web app built with React on the frontend and Express on the backend, featuring a contact form that stores inquiries in a PostgreSQL database. The site has a calming, nature-inspired aesthetic with sage green and earth tone colors.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with custom sage green/earth tone color palette
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for smooth scroll and reveal effects
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite

The frontend lives in `client/` with the entry point at `client/src/main.tsx`. Path aliases are configured: `@/` maps to `client/src/` and `@shared/` maps to `shared/`.

### Backend Architecture
- **Framework**: Express 5 (ES modules)
- **Runtime**: Node.js with tsx for TypeScript execution
- **API Pattern**: RESTful endpoints defined in `shared/routes.ts` with Zod schemas for validation
- **Database ORM**: Drizzle ORM with PostgreSQL

The server entry point is `server/index.ts`. Routes are registered in `server/routes.ts`. The storage layer in `server/storage.ts` provides a clean interface for database operations.

### Data Storage
- **Database**: PostgreSQL (connection via `DATABASE_URL` environment variable)
- **Schema Location**: `shared/schema.ts` using Drizzle ORM table definitions
- **Migrations**: Generated to `./migrations` directory via `drizzle-kit push`

Current schema includes:
- `inquiries` table: stores contact form submissions (id, name, email, message, createdAt)

### Shared Code Pattern
The `shared/` directory contains code used by both frontend and backend:
- `schema.ts`: Database table definitions and Zod insert schemas
- `routes.ts`: API route definitions with input/output schemas for type-safe API calls

### Build Process
- Development: `npm run dev` runs the Express server with Vite middleware for HMR
- Production: `npm run build` compiles the client with Vite and bundles the server with esbuild
- Database: `npm run db:push` applies schema changes to PostgreSQL

## External Dependencies

### Database
- **PostgreSQL**: Primary database, requires `DATABASE_URL` environment variable

### UI/Component Libraries
- **Radix UI**: Headless UI primitives for accessible components
- **shadcn/ui**: Pre-built component library configured in `components.json`
- **Lucide React**: Icon library

### Fonts
- Google Fonts: Inter (sans-serif), Lora (serif), Fira Code, Geist Mono

### Replit-specific Plugins
- `@replit/vite-plugin-runtime-error-modal`: Runtime error overlay
- `@replit/vite-plugin-cartographer`: Development tooling
- `@replit/vite-plugin-dev-banner`: Development banner