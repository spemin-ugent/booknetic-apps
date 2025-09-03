# Business Name Generator Application

## Overview

This is a full-stack business name generator application built with a modern web stack. The application helps entrepreneurs, designers, and business consultants generate creative, memorable business names using AI-powered suggestions. Users can specify their business type, desired tone, and optional keywords to receive personalized name suggestions with taglines.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js for REST API
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **AI Integration**: OpenAI API for business name generation
- **Development**: tsx for TypeScript execution in development

### Build and Deployment Strategy
- **Development**: Vite dev server for frontend, tsx for backend hot reload
- **Production Build**: Vite builds frontend to `dist/public`, esbuild bundles backend to `dist/index.js`
- **Serving**: Express serves static files in production

## Key Components

### Core Features
1. **Business Name Generation**: AI-powered name suggestions using OpenAI GPT-4o
2. **Customizable Parameters**: Business type selection, tone/style preferences, optional keywords
3. **Interactive UI**: Clean, mobile-optimized interface with copy-to-clipboard functionality
4. **Request Tracking**: Storage of generation requests and results

### UI Components
- **Selection Interface**: Business type cards with emojis, tone selection buttons
- **Input Fields**: Optional keyword input with validation
- **Results Display**: Generated names with taglines in card layout
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints

### API Endpoints
- `POST /api/generate-names`: Generates business names based on user input

## Data Flow

1. **User Input**: User selects business type, tone, and optional keyword
2. **Validation**: Client-side validation using Zod schemas
3. **API Request**: TanStack Query sends validated data to backend
4. **AI Processing**: Backend formats prompt and calls OpenAI API
5. **Data Storage**: Request and results stored using in-memory storage (development)
6. **Response**: Generated names with taglines returned to frontend
7. **UI Update**: Results displayed in interactive cards with copy functionality

## External Dependencies

### AI Integration
- **OpenAI API**: GPT-4o model for creative business name generation
- **API Key**: Environment variable `OPENAI_API_KEY` required

### Database
- **Neon Database**: Serverless PostgreSQL for production
- **Drizzle Kit**: Database migrations and schema management
- **Environment**: `DATABASE_URL` required for database connection

### UI Libraries
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **Class Variance Authority**: Type-safe variant styles

### Development Tools
- **TypeScript**: Type safety across full stack
- **ESLint/Prettier**: Code quality and formatting
- **Vite Plugins**: Development error overlay, Replit integration

## Deployment Strategy

### Development Environment
- Frontend served by Vite dev server with HMR
- Backend runs with tsx for TypeScript hot reload
- Database migrations applied with `npm run db:push`

### Production Build
1. **Frontend**: Vite builds optimized bundle to `dist/public`
2. **Backend**: esbuild bundles server code to `dist/index.js`
3. **Static Serving**: Express serves frontend files in production
4. **Environment**: Production mode detected via `NODE_ENV=production`

### Database Setup
- Drizzle schema defined in `shared/schema.ts`
- PostgreSQL dialect with UUID primary keys
- Migrations stored in `./migrations` directory
- Current implementation uses in-memory storage for development

### Key Configuration Files
- `drizzle.config.ts`: Database configuration
- `vite.config.ts`: Frontend build configuration
- `tsconfig.json`: TypeScript configuration with path aliases
- `tailwind.config.ts`: Styling configuration
- `components.json`: Shadcn/ui component configuration

The application follows a monorepo structure with shared types and schemas, enabling type safety across the full stack while maintaining clear separation of concerns between frontend, backend, and shared utilities.