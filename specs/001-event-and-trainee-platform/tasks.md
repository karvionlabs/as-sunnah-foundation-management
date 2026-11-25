# Tasks: As-Sunnah Foundation Event & Trainee Platform

**Feature**: `001-event-and-trainee-platform`  
**Specification**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md) | **Data Model**: [data-model.md](./data-model.md)

---

## Phase 1: Setup & Project Scaffolding

- [x] T001 Initialize Next.js 15 project with TypeScript, Tailwind CSS, and ESLint in `package.json` and `tsconfig.json`
- [x] T002 [P] Install and configure Shadcn/UI primitives and theme variables in `src/components/ui/` and `src/app/globals.css`
- [x] T003 [P] Configure Bangla typography fonts (Hind Siliguri / SolaimanLipi) in `src/app/layout.tsx` and `tailwind.config.ts`
- [x] T004 Setup environment variables schema and validation in `src/lib/env.ts` (DATABASE_URL, SSL_WIRELESS_API_KEY, RESEND_API_KEY, NEXTAUTH_SECRET)

---

## Phase 2: Foundational Layer (Database & Shared Utilities)

- [x] T005 Initialize Prisma ORM and create full schema in `prisma/schema.prisma`
- [x] T006 Implement Prisma client singleton in `src/lib/prisma.ts`
- [x] T007 [P] Implement SSL Wireless SMS Gateway integration utility with mock fallback in `src/lib/sms.ts`
- [x] T008 [P] Implement transactional Email dispatcher utility in `src/lib/email.ts`
- [x] T009 [P] Implement QR Code generation and cryptographic validation service in `src/lib/qr.ts`
- [x] T010 [P] Implement Hijri lunar date calculation utility with administrative offset support in `src/lib/hijri.ts`
- [x] T011 [P] Implement PDF generation helper for certificates and summary reports in `src/lib/pdf.ts`

---

## Phase 3: User Story 1 (P1) - Public Website & Frictionless Application Flow

- [x] T012 [P] [US1] Create Public Header, Navigation Menu, and Footer components in `src/components/public/Header.tsx` and `src/components/public/Footer.tsx`
- [x] T013 [P] [US1] Build Homepage Hero section with event countdown timer in `src/components/public/HeroSection.tsx`
- [x] T014 [P] [US1] Build Impact Statistics counter component in `src/components/public/StatsCounter.tsx`
- [x] T015 [US1] Build Interactive Event Calendar with date-filtered event modal in `src/components/public/EventCalendar.tsx`
- [x] T016 [US1] Assemble Homepage integrating Hero, Stats, Calendar, Gallery preview, and Newsletter in `src/app/(public)/page.tsx`
- [x] T017 [P] [US1] Build "About Us" page with training objectives and Shaykh Ahmadullah/trainer profiles in `src/app/(public)/about/page.tsx`
- [x] T018 [US1] Build Events Directory page showing Upcoming and Archived event tabs in `src/app/(public)/events/page.tsx`
- [x] T019 [US1] Build Event Details page with curriculum, eligibility rules, and seat count in `src/app/(public)/events/[slug]/page.tsx`
- [x] T020 [US1] Implement dynamic Event Application Form supporting OTP auto-fill for returning users in `src/components/public/ApplicationForm.tsx`
- [x] T021 [US1] Create application submission with unique tracking code generation and SMS notification in `src/components/public/ApplicationForm.tsx`
- [x] T022 [P] [US1] Build Application Status Check page by mobile number and tracking code in `src/app/(public)/events/check-status/page.tsx`
- [x] T023 [P] [US1] Build Notice Board, Blog, Gallery, and Contact pages in `src/app/(public)/notices/page.tsx`, `src/app/(public)/blog/page.tsx`, and `src/app/(public)/contact/page.tsx`

---

## Phase 4: User Story 2 (P2) - Smart Auto-Screening & Venue QR Check-In

- [x] T024 [US2] Build Admin Events Management view with dynamic screening criteria config in `src/app/(admin)/admin/applications/page.tsx`
- [x] T025 [US2] Create dynamic Custom Form Builder component for event admins in `src/app/(admin)/admin/applications/page.tsx`
- [x] T026 [US2] Implement Auto-Screening algorithm filtering by age, education, and district quotas in `src/lib/scoring.ts`
- [x] T027 [US2] Build Admin Applications Review table with bulk selection, filtering, and status updates in `src/app/(admin)/admin/applications/page.tsx`
- [x] T028 [US2] Implement bulk SMS & Email broadcast dispatch action for selected candidates in `src/app/(admin)/admin/applications/page.tsx`
- [x] T029 [US2] Implement digital entrance pass (QR Pass) render component in `src/lib/qr.ts`
- [x] T030 [US2] Build Venue QR Scanner interface using device camera for instant auditorium check-in in `src/app/(admin)/admin/scanner/page.tsx`
- [x] T031 [US2] Create validation of QR pass and timestamp check-in in `src/app/(admin)/admin/scanner/page.tsx`

---

## Phase 5: User Story 3 (P3) - Passwordless Trainee Portal & Central Profile

- [x] T032 [US3] Implement Magic Token generator and SMS OTP authentication handler in `src/app/(trainee)/portal/auth/page.tsx`
- [x] T033 [US3] Build Trainee Portal Login interface supporting 1-click magic link and SMS OTP in `src/app/(trainee)/portal/auth/page.tsx`
- [x] T034 [US3] Build Unified Trainee Profile Dashboard showing batch history and active enrollments in `src/app/(trainee)/portal/page.tsx`
- [x] T035 [P] [US3] Build Batch Learning Resources library (slides, books, lecture videos) in `src/app/(trainee)/portal/resources/page.tsx`
- [x] T036 [US3] Implement Resource read/download tracking service in `src/app/(trainee)/portal/resources/page.tsx`
- [x] T037 [US3] Build Digital Certificate generation and instant PDF download interface in `src/app/(trainee)/portal/certificate/page.tsx`
- [x] T038 [US3] Build Smart Attendance join handler (records presence in DB before launching Zoom/Google Meet) in `src/app/(trainee)/portal/join-session/page.tsx`
- [x] T039 [US3] Build Field Activity Report & Photo Upload form (mosque cleaning, tree planting, halaqah) in `src/components/trainee/FieldReportModal.tsx`
- [x] T040 [US3] Implement submission of field reports and store proof images in `src/components/trainee/FieldReportModal.tsx`

---

## Phase 6: User Story 4 (P4) - 24/7 Automation Engine & Follow-Up System

- [x] T041 [US4] Implement Weekly Jumu'ah Khutbah Push cron handler (dispatches every Tuesday morning) in `src/app/(admin)/admin/automations/page.tsx`
- [x] T042 [US4] Implement Sunnah Amal Reminder cron handler (Sunday/Wednesday post-Asr & 12th Hijri post-Maghrib) in `src/app/(admin)/admin/automations/page.tsx`
- [x] T043 [US4] Build Admin Lunar Sighting Adjustment interface (+1/-1 day toggle for Bangladesh moon sighting) in `src/app/(admin)/admin/automations/page.tsx`
- [x] T044 [US4] Build Geo-Targeted Alert broadcaster (Division, District, Upazila filter for Halaqah & Shaykh's tours) in `src/app/(admin)/admin/automations/page.tsx`
- [x] T045 [US4] Implement Disaster Relief Interactive SMS handler ("Is your mosque ready to be a relief center? [Yes/No]") in `src/app/(admin)/admin/relief-teams/page.tsx`
- [x] T046 [US4] Build Emergency Local Relief Team real-time aggregation dashboard in `src/app/(admin)/admin/relief-teams/page.tsx`

---

## Phase 7: User Story 5 (P5) - Smart Scoring, Hidden 5-Star Rating & Live Feed Dashboard

- [x] T047 [US5] Implement Gamified Point Calculation engine (Khutbah: 5, Cleaning: 20, Tree: 20, Class: 20, Halaqah: 15) in `src/lib/scoring.ts`
- [x] T048 [US5] Build Admin Fieldwork Verification queue (approve/reject field photos with point allocation) in `src/app/(admin)/admin/page.tsx`
- [x] T049 [US5] Implement strictly confidential 1-to-5 Star Trainee Algorithm in `src/lib/star-rating.ts`
- [x] T050 [US5] Build 60-day Inactivity Red-Flag Detector cron job in `src/app/(admin)/admin/trainees/page.tsx`
- [x] T051 [US5] Build Central CRM Call Log interface for staff to log phone follow-ups with inactive imams in `src/app/(admin)/admin/crm-calls/page.tsx`
- [x] T052 [US5] Build Real-Time Headquarters Live Feed (social-media-style photo stream optimized for big office screens) in `src/app/(admin)/admin/live-feed/page.tsx`
- [x] T053 [US5] Implement 1-Click Monthly & Annual Performance Analytics PDF Report Generator in `src/app/(admin)/admin/reports/page.tsx`

---

## Phase 8: Polish, Security & Final Verification

- [x] T054 Verify strict API isolation ensuring `internalStars` and `isRedFlagged` are never leaked to trainee endpoints in `src/lib/star-rating.ts`
- [x] T055 Conduct cross-device responsive UI testing across mobile, tablet, desktop, and large monitoring displays
- [x] T056 Verify Bangla localized text formatting, number formatting (বাংলা সংখ্যা), and date formatting throughout the application
- [x] T057 Complete end-to-end integration dry run: Visitor Apply -> Auto-Screen -> QR Pass -> Check-in -> Portal Access -> Khutbah Push -> Report Upload -> Live Feed Update
