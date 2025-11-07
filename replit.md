# College Match India - Indian College Admission Recommendation System

## Overview

College Match India is a web-based recommendation system that helps Indian students find the best college matches based on their academic performance and entrance exam scores. The application analyzes student profiles against a database of 500+ Indian colleges (IITs, NITs, IIITs, State, and Private institutions) to provide personalized recommendations with eligibility indicators and fit scores.

The system uses a matching algorithm to calculate fit levels (Safe, Moderate, Reach) based on entrance exam scores (JEE Main, JEE Advanced, NEET, SAT, EAMCET, COMEDK, BITSAT), academic percentages, and student preferences including location, course types, and budget constraints.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript  
**Rationale**: Type safety for complex student profile and college data structures, component reusability for cards and filters

**UI Component System**: shadcn/ui with Radix UI primitives  
**Rationale**: Pre-built accessible components following Material Design principles, consistent with design guidelines emphasizing clarity and information hierarchy

**State Management**: React useState hooks for local component state  
**Rationale**: Simple client-side only application without complex global state requirements

**Styling**: Tailwind CSS with custom design tokens  
**Rationale**: Utility-first approach matches design guidelines' spacing system (2, 4, 6, 8, 12, 16 units) and responsive breakpoints. Custom CSS variables support light/dark theme switching.

**Routing**: Client-side view switching via state  
**Rationale**: Single-page application with four main views (Home, Profile, Recommendations, CollegeDetail) managed through view state rather than URL routing

**Key Design Patterns**:
- Progressive disclosure: Multi-step profile form reveals complexity gradually
- Mobile-first responsive design with breakpoint-specific layouts
- Card-based information architecture for college listings
- Filter sidebar with accordion components for scannable options

### Backend Architecture

**Server Framework**: Express.js  
**Rationale**: Lightweight Node.js server for serving static frontend assets and potential future API endpoints

**Development Environment**: Vite dev server with HMR  
**Rationale**: Fast development experience with hot module replacement, optimized for React development

**Build System**: Vite for frontend bundling, esbuild for server bundling  
**Rationale**: Fast build times and modern ESM support

**Storage Interface**: In-memory storage with IStorage interface abstraction  
**Rationale**: Currently uses MemStorage for user data; interface allows easy migration to database-backed storage without changing business logic

**Data Layer**: Static college data in TypeScript modules  
**Rationale**: College information is relatively static; importing directly from `collegeData.ts` provides type safety and compile-time validation

### Matching Algorithm

**Location**: Client-side computation in `matchingAlgorithm.ts`  
**Rationale**: Lightweight calculation suitable for browser execution; no sensitive data or complex computation requiring server resources

**Fit Calculation Logic**:
- Compares student exam scores against college cutoffs
- Applies filters for budget, location, and course preferences
- Generates fit score (0-100) and categorizes as Safe/Moderate/Reach
- Sorts recommendations by fit score

### Type System

**Schema Definition**: Zod validation with Drizzle ORM schema integration  
**Rationale**: Runtime validation with compile-time type inference; Drizzle provides PostgreSQL schema definitions even though database is not currently used

**Shared Types**: Common types in `shared/schema.ts`  
**Rationale**: Type definitions shared between client and server prevent drift and ensure consistency

### Theme System

**Implementation**: CSS variables with class-based theme switching  
**Rationale**: Supports light/dark modes via `.dark` class on document root; theme persisted to localStorage

**Color System**: HSL-based semantic color tokens  
**Rationale**: Flexible color manipulation and consistent theming across components; semantic naming (primary, secondary, destructive) rather than color-specific names

## External Dependencies

### UI Component Libraries
- **@radix-ui/react-\***: Unstyled accessible component primitives (accordion, dialog, dropdown, popover, select, slider, tabs, toast, etc.)
- **shadcn/ui**: Pre-styled components built on Radix UI following Material Design aesthetics
- **lucide-react**: Icon library for consistent iconography

### Data Fetching & State
- **@tanstack/react-query**: Configured but not actively used; infrastructure in place for future server-side data fetching
- **react-hook-form** & **@hookform/resolvers**: Form state management for complex student profile form with validation

### Styling & Utilities
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe component variant management
- **clsx** & **tailwind-merge**: Conditional class name utilities

### Database (Configured but Not Active)
- **drizzle-orm**: TypeScript ORM for PostgreSQL
- **@neondatabase/serverless**: Neon serverless PostgreSQL driver
- **drizzle-zod**: Integration between Drizzle schemas and Zod validation

**Note**: Database configuration exists (`drizzle.config.ts`, schema definitions) but application currently uses in-memory storage. Database can be provisioned and integrated without major architectural changes.

### Typography
- **Google Fonts**: Inter (primary) and Space Grotesk (headings) loaded via CDN

### Development Tools
- **Vite**: Build tool and dev server
- **TypeScript**: Type checking and compilation
- **esbuild**: Fast JavaScript bundler for server code
- **@replit/vite-plugin-\***: Replit-specific development enhancements (error overlay, cartographer, dev banner)

### Utility Libraries
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation
- **cmdk**: Command menu component (imported but not visibly used in current implementation)