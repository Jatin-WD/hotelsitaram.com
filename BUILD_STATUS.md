# Build Status

## Completed
- Next.js App Router, strict TypeScript, Tailwind v4 and environment template.
- Premium responsive public homepage shell with configurable-looking theme tokens, hero, booking search presentation, experience, room presentation and footer.
- Initial normalized Prisma/MySQL foundation for users, guests, categories, rooms, bookings, booking rooms, availability blocks and settings.
- Prisma client singleton utility.
- Responsive admin shell and database-aware dashboard placeholders that avoid fabricated metrics.
- Three-step property setup UI collecting property identity, stay preferences and room distribution.
- Zod-validated `/api/setup` endpoint with transactional settings, category and individual-room creation.
- Setup UI now submits to the endpoint and surfaces database/validation errors.
- First-admin provisioning with bcrypt password hashing and persistent login sessions.
- Protected admin layout, login/logout endpoints and server-side availability search.
- Transactional room holds and booking creation with guest upsert and historical pricing capture.
- Public `/booking` search page connected to the live availability endpoint.
- Protected admin room inventory screen and `/api/admin/rooms` GET/POST operations with role checks.
- Protected reservations screen and `/api/admin/reservations` listing/offline-booking operations using the central inventory transaction.
- Reservation status transition endpoint supporting confirm, check-in, check-out, cancellation and no-show with authorization and closed-state guards.
- Payment and invoice schema entities plus protected payment history/manual payment recording screen and API.
- Deterministic invoice generation endpoint and protected invoice listing screen with stored subtotal, tax and total values.
- Housekeeping records and protected room-readiness workflow with separate CLEAN/DIRTY/CLEANING/INSPECTION/READY/MAINTENANCE states.
- Super-admin staff provisioning screen/API with role-restricted account creation and bcrypt password hashing.
- Database-derived reports endpoint and protected analytics screen separating booking revenue, collected payments and occupancy calculations.
- Server-only Razorpay order creation and HMAC signature verification endpoints with pending/paid payment reconciliation.
- Protected two-week reservation calendar view using live room assignment and booking status data.
- Playwright smoke suite covering homepage branding, rooms route/navigation and unauthenticated admin redirect; 3/3 tests passing.
- README deployment/onboarding documentation and `test:e2e` package script added.
- Required public legal routes added for privacy, terms, cancellation and refunds; final approved legal copy remains property-owned configuration.
- Database-backed structured CMS pages with protected create/list/update APIs, draft/published state and SEO fields.
- Protected guest directory with contact details and reservation history for reception and repeat-guest operations.
- Safe Prisma seed entrypoint added; it verifies database connectivity without inserting fabricated production data.
- Public booking flow now connects search results to room-specific temporary holds and guest booking creation, returning a booking reference.

## Pending
- Configure a real MySQL database and run the first Prisma migration; no production data is fabricated.
- Finish granular RBAC, full room/category CRUD, reception booking creation UI and CMS/media editing.
- Add browser payment checkout, Razorpay webhook/idempotency, refunds, email notifications and invoice download.
- Add SEO sitemap/robots, dynamic public settings, final legal/property copy and Hostinger deployment verification.

## Decisions
- Monetary values are integer minor units in the schema.
- Check-in/check-out fields are modeled for inclusive/exclusive date-range logic.
- Room inventory is individual-room based; categories are not assumed to have fixed quantities.
- Public branding is centralized in CSS variables as the first step toward the admin theme manager.

## Known limitations
- The workspace began empty; no production property data, photographs, prices or credentials were available, so the homepage uses clearly generic labels and stock photography.
- This is the foundation phase and is not yet production-ready or deployed.

## Latest verification
- `npm run build` passes with 50 routes, including `/booking` and `/manage-booking`.
- Playwright Chromium smoke suite previously passed 3/3: homepage, rooms route and unauthenticated admin redirect.
- Public header booking CTA now routes to `/booking`; guest lookup is available at `/manage-booking`.
- Razorpay webhook endpoint added with HMAC signature validation, idempotent payment lookup and booking confirmation on captured payment.
- Fresh local browser run passed 3/3 after the webhook/navigation changes.
- SEO metadata routes added: `/robots.txt` and `/sitemap.xml`, using `NEXT_PUBLIC_SITE_URL`.
- Nearby attractions public page added and linked from the public header/sitemap, with CMS-safe configuration placeholders rather than fabricated local claims.
- Admin walk-in/telephone booking form added at `/admin/reservations/new`, using the central inventory transaction API.
- Custom public 404 page added with recovery links to the homepage and booking flow.
- Global runtime error boundary added with safe retry handling for unexpected page failures.
- Dedicated `/booking/confirmation` and `/booking/failure` pages added for explicit booking outcome states.
- Dynamic database-backed room detail route added at `/rooms/[slug]`, including capacity, active inventory and configured nightly price.
- Prisma migration diff validated successfully from an empty MySQL state; applying a real migration still requires the deployment `DATABASE_URL`.
