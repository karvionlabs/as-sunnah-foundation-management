# Feature Specification: As-Sunnah Foundation Event & Trainee Platform

**Feature Branch**: `001-event-and-trainee-platform`  
**Status**: Ready for Planning  
**Target System**: As-Sunnah Foundation Integrated Event Management, Passwordless Trainee Portal & Automation Engine

---

## 1. Overview & Vision
This platform provides an end-to-end digital ecosystem for As-Sunnah Foundation to conduct training programs (Imam Training, Madrasa Management Workshop, Dawah Seminars), automate candidate screening and venue check-in, host a frictionless passwordless trainee portal, run 24/7 background automations (Khutbah delivery, Sunnah reminders, emergency disaster relief team assembly), and monitor national fieldwork on a real-time admin live dashboard.

---

## 2. Core User Stories & Priorities

### P1: Public Website & Frictionless Application Flow
- **US1.1**: As a general visitor or imam, I can browse upcoming events, view schedules on an interactive calendar, read training objectives, and check trainer profiles.
- **US1.2**: As an applicant, I can apply directly without pre-registering an account. If I applied previously, I can enter my mobile number to verify via OTP and auto-fill my previous profile details.
- **US1.3**: As an applicant, I can answer custom event-specific questions dynamically configured by the admin team.
- **US1.4**: As an applicant, upon submission, I receive an on-screen confirmation and SMS with a unique Application Tracking Number.

### P2: Smart Auto-Screening & Venue QR Check-In
- **US2.1**: As an event admin, I can define screening criteria (age limits, educational qualifications, district quotas, prior attendance status) to filter thousands of applications automatically.
- **US2.2**: As an event admin, I can review shortlisted candidates, approve/reject with notes, and trigger bulk SMS (via SSL Wireless) and Email broadcasts.
- **US2.3**: As an accepted trainee, I receive a digital invitation with an encrypted QR Pass.
- **US2.4**: As a venue coordinator at As-Sunnah Auditorium, I can scan trainee QR passes with a camera/scanner to confirm attendance instantaneously.

### P3: Passwordless Trainee Portal & Centralized Profile
- **US3.1**: As a verified trainee, upon course completion, I receive a Smart Magic Link and OTP to access my portal with zero password memorization.
- **US3.2**: As a trainee, my single mobile number maps to a unified central profile preserving records across multiple batches/events.
- **US3.3**: As a trainee, I can access batch-specific learning resources (lecture slides, book PDFs, recorded lecture videos, contemporary articles).
- **US3.4**: As a trainee, I can generate and download my verified Digital Completion Certificate as a high-resolution PDF.
- **US3.5**: As a trainee, I can join online skill workshops (Zoom/Google Meet) via a smart attendance link that records my presence before launching the meeting.
- **US3.6**: As a trainee, I can upload field activity reports (photos and brief descriptions of mosque cleaning, tree plantation, halaqahs) directly from my phone.

### P4: 24/7 Automation Engine (Invisible Digital Worker)
- **US4.1 (Jumu'ah Khutbah Push)**: Every Tuesday morning, the system dispatches topical Jumu'ah khutbah PDFs to imams via SMS/Portal notifications and tracks download/read receipts.
- **US4.2 (Sunnah Amal Reminders)**:
  - Weekly: Sunday & Wednesday post-Asr reminders for Monday & Thursday voluntary fasting.
  - Monthly: 12th Hijri post-Maghrib reminders for Ayyam al-Beed fasting (13th, 14th, 15th), equipped with an admin +/- 1 day moon sighting adjustment toggle.
  - Seasonal: Push alerts for Dhul Hijjah first decade, Ashura, and Ramadan preparation.
- **US4.3 (Geo-Targeted Alerts)**: System filters imams by Division, District, Upazila, and Union:
  - Dawat-us-Sunnah Halaqah local announcements.
  - Shaykh Ahmadullah's tour notifications restricted strictly to the visited district.
- **US4.4 (Disaster Relief Local Team Mobilization)**: During national crises (e.g., floods), the system sends automated two-way interactive SMS to local imams asking: *"Is your mosque ready to be an As-Sunnah relief center? [Yes/No]"*. Replying "Yes" instantaneously aggregates them into an active "Local Relief Team" with contact and GIS data.

### P5: Gamified Smart Scoring, Hidden 5-Star Rating & Headquarter Live Feed
- **US5.1 (Point Engine)**: System credits points automatically upon activity verification (Khutbah: 5 pts, Cleaning: 20 pts, Tree Planting: 20 pts, Online Session: 20 pts, Halaqah: 15 pts).
- **US5.2 (Hidden 5-Star Rating)**: Admins view trainees dynamically rated from 1 to 5 stars based on accumulated points and consistency. Trainees NEVER see their internal star ranking.
- **US5.3 (Red-Flag Inactive Tracking)**: Trainees inactive for 60 consecutive days are automatically flagged with a Red Flag on the dashboard. Central staff log phone follow-up outcomes directly into the CRM Call Log.
- **US5.4 (Live Fieldwork Feed)**: Headquarters display monitors stream incoming fieldwork photos and milestones in a real-time social-media feed format.
- **US5.5 (1-Click Comprehensive Reporting)**: Admins export complete monthly/annual performance analytics as a structured PDF report without manual data entry.

---

## 3. Success Criteria & Measurable Indicators
- **SC1**: 100% passwordless authentication for all field trainees via Magic Link / SMS OTP.
- **SC2**: Zero latency QR scan verification at the physical auditorium entrance (<500ms per pass).
- **SC3**: At least 60% regular active engagement on portal/automations and 50% khutbah delivery rate among certified imams.
- **SC4**: Strict zero-leakage guarantee of internal 5-star ratings and admin red flags to the trainee client.
