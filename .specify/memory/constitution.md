# As-Sunnah Foundation Event & Follow-up Platform Constitution

## Core Principles

### I. Three-Tier Architectural Integrity
The system must be built as an integrated single platform comprising:
1. **Tier 1 (Public Website & Passwordless Trainee Portal)**: High-speed, responsive, Bangla-first UI with passwordless authentication (Magic Link + OTP).
2. **Tier 2 (Automation Engine)**: Unattended 24/7 background scheduler for Jumu'ah khutbah delivery, lunar-synced Amal reminders, automated attendance, scoring, and SMS/push broadcasts.
3. **Tier 3 (Admin & Live Monitoring Portal)**: Real-time social-media-style activity feed, hidden 1-5 star trainee evaluation, red-flag inactivity tracker, and 1-click PDF reporting.

### II. Passwordless & Frictionless Trainee UX
- Trainees (imams, teachers, volunteers) must never be burdened with complex password management.
- Direct authenticated entry via cryptographic Magic Links (SMS/Email via SSL Wireless) and temporary OTP.
- Application for events requires zero pre-registration; returning users autofill via phone number verification.

### III. Data Security & Confidentiality of Internal Ratings
- Internal 1-5 Star Ratings and Red-Flag status are strictly confidential to headquarters admins.
- Trainee-facing APIs and interfaces must NEVER leak internal rating scores, ranks, or admin audit logs.
- Strict Role-Based Access Control (RBAC) enforced at database (Row Level Security) and application middleware levels.

### IV. Offline-First Readiness & Resilient Automation
- Background jobs (khutbah dispatch, lunar reminders, emergency relief surveys) must be idempotent and fault-tolerant.
- Hijri calendar lunar sync must provide manual +1/-1 day administrative override to maintain 100% accuracy with the National Moon Sighting Committee of Bangladesh.
- SMS failure fallback and retry queues for network resilience.

### V. Clean Modular Codebase & Type Safety
- Strictly typed TypeScript throughout Next.js App Router.
- Prisma ORM with Supabase PostgreSQL as the single source of truth.
- Component-driven UI using Tailwind CSS and accessible Shadcn/UI primitives.

## Technology Stack Standards
- **Framework**: Next.js 15+ (App Router, Server Actions, Route Handlers) with TypeScript.
- **Styling & UI**: Tailwind CSS v3/v4, Shadcn/UI, Lucide React, Framer Motion for animations.
- **Database & Storage**: Supabase (PostgreSQL), Prisma ORM, Supabase Storage / S3 for image proof and PDFs.
- **Automation & Scheduling**: Supabase Cron (pg_cron) / Next.js Background Workers / Redis-based Queue.
- **Communication Gateway**: SSL Wireless SMS Gateway API, Resend/SendGrid for transactional email, QR Code generation library.

## Governance
This Constitution defines the foundational architectural constraints for all development phases. Any pull request or schema change must uphold the 3-tier boundary, confidentiality of internal ratings, and frictionless Bangla UX.

**Version**: 1.0.0 | **Ratified**: 2026-11-18 | **Status**: Active
