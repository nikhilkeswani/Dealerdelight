# DealerDelight - Auto Dealership SaaS Platform

## Overview

DealerDelight is a modern SaaS platform designed for auto dealerships, providing an all-in-one solution for website management, inventory display, and customer relationship management. The platform follows a product-led growth model with emphasis on instant trial access, beautiful templates, and self-service conversion.

## Recent Changes

**Homepage Mobile Optimization & Introductory Pricing (October 22, 2025) - COMPLETED ✅**

Implemented comprehensive homepage optimizations reducing mobile scrolling by ~20% and launching €199/month introductory pricing strategy:

1. **Pricing Section Overhaul** - Updated to €199 introductory pricing (regular €249) with transparent messaging including strikethrough regular price, "Launch Special" badge, green savings pill showing "Save €600/year • Lock in forever", and "First 50 dealerships only" scarcity messaging. Reduced features from 10 to 6 key differentiators (Professional templates, Built-in CRM, Unlimited listings, Mobile-responsive, Analytics, Priority support). Decreased card padding from p-12/p-14 to p-8/p-10 and tightened spacing throughout.

2. **Button Height Normalization** - Standardized all 6 CTA buttons across homepage to py-6 for visual consistency (Hero, Instant Preview, Pricing, CTA section, Signup). Tests confirmed consistent ~78px height with ~24px padding across all buttons.

3. **Testimonials Spacing** - Reduced excessive header whitespace from mb-20 to mb-12 for tighter visual rhythm.

4. **Instant Preview Responsiveness** - Made input field responsive (h-14 md:h-16) for better mobile sizing while maintaining desktop standards.

5. **CTA Section Tightening** - Reduced spacing mb-10→mb-8 and normalized button padding.

**Impact:** Mobile homepage now requires ~294px less scrolling (~20% reduction) while maintaining full functionality and desktop UX. Honest pricing strategy positions DealerDelight for first 50 dealerships with lock-in guarantee. All changes architect-reviewed and e2e tested on iPhone 13 and desktop viewports.

**Fake Social Proof Removal (October 19, 2025) - COMPLETED ✅**

Removed all fake vanity metrics and claims from homepage to maintain authenticity and credibility before launch:

1. **SocialProofSection Removed** - Deleted entire component displaying fake metrics ("500+ Active Dealerships", "$50M+ In Sales Generated", "4.9/5 Customer Rating", "Trusted by leading dealerships worldwide").

2. **CTASection Updated** - Changed "Join 500+ dealerships already selling more cars with DealerDelight" to honest messaging "Start selling more cars online with DealerDelight".

**Impact:** Site now positions honestly as new platform. User will add real testimonials next week from actual beta testers. All changes architect-reviewed and e2e tested.

**Phase 1 SEO Quick Wins (October 17, 2025) - COMPLETED ✅**

Implemented 6 critical SEO improvements for better search engine visibility and Ireland/Europe market targeting:

1. **Meta Tags Optimization** - Updated homepage title to "Auto Dealership CRM & Website Software | DealerDelight Ireland" with keywords before brand name. Demo page title shortened to 55 characters: "Dealership Website Templates - Classic, Luxury, Modern". Added Ireland/Europe location targeting keywords.

2. **Mobile SEO** - Added viewport meta tag for mobile-friendly indexing.

3. **Internal Linking Structure** - Fixed all footer links from href="#" to proper anchor links (/#platform-demo, /#templates, /#pricing, /#testimonials, /#instant-preview, /#signup-section).

4. **404 Page Redesign** - Transformed developer-focused 404 into user-friendly page with helpful navigation (Go to Homepage, Go Back buttons) and quick links to Features, Pricing, Demo, Contact.

5. **Image SEO** - Enhanced testimonial alt text from generic names to descriptive context: "Michael Rodriguez, Owner of Elite Auto Sales dealership using DealerDelight CRM".

6. **Sitemap Cleanup** - Removed password-protected /admin page from sitemap.xml.

**Technical Implementation:**
- Server-side meta tag injection via server/meta-tags.ts and server/index.ts middleware
- Client-side title updates for SPA routing using useEffect in demo.tsx
- Section IDs added to all homepage components for anchor navigation
- All changes architect-reviewed and e2e tested with Playwright

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack React Query for server state management
- React Hook Form with Zod for form validation and schema enforcement

**UI Component System:**
- Shadcn/ui component library (New York style variant) with Radix UI primitives
- Tailwind CSS for styling with custom design tokens
- Custom theming system supporting light/dark modes with CSS variables
- Responsive design with mobile-first breakpoints

**Design System:**
- Product-first SaaS landing page approach inspired by modern platforms (Shopify, Stripe, Notion)
- Custom color palette with primary blue, vibrant orange accents, and carefully calibrated neutral grays
- Typography using Inter (body) and Poppins (headings) from Google Fonts CDN
- Consistent spacing primitives and component elevation states (hover-elevate, active-elevate-2)

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript running on Node.js
- ESM module system throughout the codebase
- Custom middleware for request logging and error handling
- Development/production environment configuration

**Development Setup:**
- Vite integration in development mode with HMR (Hot Module Replacement)
- Custom runtime error overlay for development
- Static file serving in production mode
- Replit-specific development tools (cartographer, dev banner) conditionally loaded

**API Structure:**
- RESTful API design with routes prefixed under `/api`
- Centralized route registration through `registerRoutes` function
- Storage interface pattern for data access abstraction
- In-memory storage implementation (MemStorage) as default with interface for future database implementations

### Data Storage Solutions

**Database Configuration:**
- Drizzle ORM configured for PostgreSQL
- Neon serverless PostgreSQL as the target database provider
- Schema-first approach with TypeScript type inference
- Migration system using Drizzle Kit

**Current Schema:**
- Users table: Authentication and user management with UUID primary keys
- Leads table: Customer inquiry and contact form submissions
- Zod schemas for runtime validation aligned with database schema

**Storage Pattern:**
- IStorage interface defining CRUD operations
- MemStorage class providing in-memory implementation for development
- Designed for easy swap to database-backed storage (PostgreSQL via Drizzle ORM)

### Authentication and Authorization

**Admin Dashboard Security:**
- Server-side password authentication using ADMIN_PASSWORD environment variable
- Cryptographically secure session tokens generated with crypto.randomBytes(32)
- In-memory session storage (Set data structure)
- Protected API routes using requireAdmin middleware
- Token-based authentication via Authorization Bearer header
- Automatic token invalidation on 401 responses
- Client-side token storage in localStorage

### Component Architecture

**Page Structure:**
- Home page: Marketing landing page with multiple sections (hero, instant preview generator, social proof, features, pricing, etc.)
- Demo page: Interactive template previews with vehicle inventory displays
- Admin page: Secure dashboard for viewing and managing leads with search/filter and CSV export
- Not Found page: 404 error handling

**Reusable Components:**
- Section-based component organization (HeroSection, InstantPreviewSection, PricingSection, etc.)
- Form components with success states (ContactForm, SignupSection)
- Template showcase components (DemoTemplates with variant support)
- Product-led growth components (InstantPreviewSection with real-time dealership website preview)
- Full shadcn/ui component library for UI primitives

**State Management:**
- Form state managed through React Hook Form
- Server state via TanStack React Query
- Local component state with React hooks
- Toast notifications for user feedback

### Product-Led Growth Features

**Instant Preview Generator:**
- Interactive section positioned immediately after hero for maximum engagement
- Real-time website preview that updates as user types their dealership name
- Features:
  - Single input field for dealership name
  - Live browser mockup showing:
    - Sanitized domain URL (dealershipname.dealerdelight.com)
    - Branded header with dealership logo and name
    - Personalized hero section with welcome message
    - Sample vehicle inventory cards
    - Branded footer
  - Domain sanitization: removes special characters, converts spaces to hyphens, lowercase
  - CTA button that smoothly scrolls to signup form
- Creates immediate "aha moment" - users see their own dealership website in 30 seconds
- No backend required - pure frontend React state for instant performance

## External Dependencies

### Third-Party Services

**Fonts & Assets:**
- Google Fonts CDN for Inter and Poppins typefaces
- Unsplash for stock photography (car images, testimonials)
- Local asset storage in `attached_assets` directory for generated images

**UI Libraries:**
- Radix UI component primitives (30+ components including dialog, dropdown, accordion, etc.)
- Embla Carousel for image carousels
- Lucide React for icon system
- Vaul for drawer components

**Database & ORM:**
- Neon Serverless PostgreSQL for production database
- Drizzle ORM for database queries and migrations
- Connect-pg-simple for PostgreSQL session storage

**Form Management:**
- React Hook Form for form state
- Zod for schema validation
- @hookform/resolvers for Zod integration

**Development Tools:**
- Replit-specific plugins (vite-plugin-runtime-error-modal, cartographer, dev-banner)
- ESBuild for production server bundling
- TypeScript for type checking

**Styling & Utilities:**
- Tailwind CSS with PostCSS and Autoprefixer
- class-variance-authority for component variants
- clsx and tailwind-merge for className management
- date-fns for date formatting

### API Integrations

**Email Notifications (Resend):**
- Integrated Resend for transactional emails
- Sends lead notification emails to business owner when demo requests are submitted
- Requires domain verification to send emails (currently pending user setup)

**SEO & Marketing:**
- Server-side meta tag injection for crawlers (Open Graph, Twitter Cards)
- Dynamic sitemap.xml generation at /sitemap.xml
- Robots.txt configuration at /robots.txt
- JSON-LD structured data (Schema.org SoftwareApplication)

**Database:**
- PostgreSQL with Drizzle ORM for lead storage
- Leads table stores demo request submissions with full contact details

### Build & Deployment

**Scripts:**
- `dev`: Development server with tsx for TypeScript execution
- `build`: Vite build for client + ESBuild bundle for server
- `start`: Production server startup
- `db:push`: Drizzle schema push to database

**Output Structure:**
- Client build output: `dist/public`
- Server build output: `dist/index.js`
- Migrations: `migrations` directory