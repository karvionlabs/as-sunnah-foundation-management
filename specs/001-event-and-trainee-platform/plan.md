# Implementation Plan: As-Sunnah Foundation Event Management & Follow-up Platform

**Branch**: `001-event-and-trainee-platform` | **Date**: 2026-11-18 | **Spec**: [spec.md](./spec.md)

---

## Summary
The As-Sunnah Foundation Event & Trainee Platform is a unified Next.js (TypeScript) web platform featuring three tightly integrated tiers:
1. **Tier 1 (Public Website & Passwordless Trainee Portal)**: Bangla-first UI built with Tailwind CSS & Shadcn/UI, offering event registration without pre-signup, OTP autofill, dynamic form responses, and a passwordless Magic Link portal for verified imams and trainees.
2. **Tier 2 (Background Automation Engine)**: 24/7 background scheduler powering weekly topical Jumu'ah khutbah delivery, lunar-adjusted Sunnah fasting reminders, automated Zoom/Meet attendance logging, geo-targeted alerts, and two-way disaster relief mobilization.
3. **Tier 3 (Admin Live Operations & Monitoring Portal)**: Headquarters mission-control featuring a real-time social-media fieldwork photo feed, hidden 1-to-5 star trainee evaluation, 60-day red flag CRM call log, and 1-click monthly/annual PDF reports.

---

## Technical Context

- **Language/Runtime**: TypeScript 5.x / Node.js 20+ / Next.js 15+ (App Router, Server Actions, Route Handlers).
- **Styling & UI Library**: Tailwind CSS v3/v4, Shadcn/UI (Radix primitives), Lucide React, Framer Motion.
- **Font & Typography**: Hind Siliguri / SolaimanLipi (Bangla-first typography).
- **Database**: PostgreSQL 16+ via Supabase (Row Level Security enabled).
- **ORM & Data Access**: Prisma ORM with connection pooling (`DATABASE_URL` + `DIRECT_URL`).
- **File & Media Storage**: Supabase Storage / S3-compatible bucket (event banners, khutbah PDFs, fieldwork proof photos).
- **Communication & Gateways**:
  - SMS: SSL Wireless SMS Gateway API (Bangladesh localized transactional & OTP messages).
  - Email: Resend / SendGrid API.
  - QR Code: `qrcode` / `@zxing/browser` for venue pass generation and instant auditorium check-in scanning.
- **Scheduling & Automation**: Supabase pg_cron / Next.js Cron Route Handlers (`/api/cron/...`) secured with Bearer token authentication.
- **PDF Report & Certificate Generation**: `@react-pdf/renderer` or `jspdf` / Puppeteer serverless for high-res certificates and analytics reports.

---

## Constitution Check

- **I. Three-Tier Integrity**: PASS. System cleanly separated into `(public)`, `(trainee)`, `(admin)`, with background jobs in `src/lib/automation`.
- **II. Passwordless & Frictionless UX**: PASS. MagicToken schema + SSL Wireless OTP verification replaces traditional passwords for field imams.
- **III. Confidentiality of Internal Ratings**: PASS. `internalStars` and `isRedFlagged` exist only in `TraineeProfile` and are strictly excluded from all public/trainee DTOs and API responses.
- **IV. Offline-First & Resilient Automation**: PASS. Lunar sync contains manual `dayOffset` toggle (+1/-1 day) for Bangladesh moon sighting accuracy. SMS dispatch incorporates retry queues.
- **V. Type Safety**: PASS. Complete end-to-end TypeScript with Prisma client and Zod validation schemas.

---

## Project Structure

```text
├── .specify/
│   ├── memory/constitution.md
│   └── templates/
├── prisma/
│   └── schema.prisma             # Comprehensive database schema
├── public/
│   ├── fonts/                    # SolaimanLipi / Hind Siliguri
│   └── images/
├── src/
│   ├── app/
│   │   ├── (public)/             # Tier 1: Public Website
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx          # Home (Hero, Stats, Calendar, Gallery preview)
│   │   │   ├── about/            # Objectives & Trainer profiles
│   │   │   ├── events/
│   │   │   │   ├── page.tsx      # Upcoming & Past archive
│   │   │   │   ├── [slug]/       # Event details & direct apply form
│   │   │   │   └── check-status/ # Application status check
│   │   │   ├── notices/          # Event announcements
│   │   │   ├── blog/             # Educational & social articles
│   │   │   ├── gallery/          # Photo & video album
│   │   │   └── contact/          # Inquiries & address
│   │   ├── (trainee)/            # Tier 1: Passwordless Trainee Portal
│   │   │   ├── portal/
│   │   │   │   ├── auth/         # Magic link handler & OTP login
│   │   │   │   ├── page.tsx      # Trainee dashboard
│   │   │   │   ├── resources/    # Khutbah PDFs, slides, lecture videos
│   │   │   │   ├── certificate/  # Digital certificate PDF download
│   │   │   │   ├── join-session/ # One-click auto-attendance & zoom launcher
│   │   │   │   └── report/       # Field activity report & photo submission
│   │   ├── (admin)/              # Tier 3: Admin & Live Monitoring Portal
│   │   │   ├── admin/
│   │   │   │   ├── login/
│   │   │   │   ├── page.tsx      # Central command dashboard
│   │   │   │   ├── live-feed/    # Real-time social-media fieldwork photo stream
│   │   │   │   ├── events/       # Event CRUD & custom dynamic form builder
│   │   │   │   ├── applications/ # Auto-screening, shortlisting & bulk SMS dispatch
│   │   │   │   ├── scanner/      # Venue QR pass scanner for auditorium entry
│   │   │   │   ├── trainees/     # Trainee database, 1-5 secret stars & red-flags
│   │   │   │   ├── crm-calls/    # Red-flag inactive phone follow-up call logs
│   │   │   │   ├── automations/  # Cron schedules, moon sighting adjustment (+1/-1)
│   │   │   │   └── reports/      # 1-Click monthly & annual PDF export
│   │   └── api/                  # Tier 2: Backend Automation & Webhooks
│   │       ├── auth/magic/
│   │       ├── cron/
│   │       │   ├── khutbah-push/
│   │       │   ├── amal-reminders/
│   │       │   ├── monthly-reports/
│   │       │   └── inactivity-check/
│   │       ├── webhooks/sms/
│   │       └── qr/verify/
│   ├── components/
│   │   ├── ui/                   # Shadcn UI primitives (button, dialog, card, etc.)
│   │   ├── public/               # Public layout, header, footer, event calendar
│   │   ├── trainee/              # Trainee cards, activity upload modal
│   │   └── admin/                # Live feed card, stats charts, star rating badge
│   ├── lib/
│   │   ├── prisma.ts             # Prisma client singleton
│   │   ├── sms.ts                # SSL Wireless SMS integration client
│   │   ├── email.ts              # Resend/SendGrid client
│   │   ├── qr.ts                 # QR Pass generator and validator
│   │   ├── hijri.ts              # Lunar calendar calculations with offset
│   │   └── pdf.ts                # PDF report & certificate generation
│   └── types/                    # Zod schemas & shared TypeScript types
└── specs/
    └── 001-event-and-trainee-platform/
        ├── spec.md
        ├── plan.md
        ├── data-model.md
        └── tasks.md
```
