# Data Model & Schema Blueprint: As-Sunnah Foundation Platform

**Database Engine**: Supabase (PostgreSQL 16+)  
**ORM**: Prisma ORM  
**Architecture**: Relational with JSONB flexibility for dynamic forms & screening filters.

---

## 1. Prisma Schema Definition (`prisma/schema.prisma`)

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}

generator client {
  provider = "prisma-client-js"
}

enum Role {
  SUPER_ADMIN
  EVENT_MANAGER
  STAFF
  TRAINEE_IMAM
  VOLUNTEER
}

enum ApplicationStatus {
  PENDING
  SCREENED_ELIGIBLE
  SCREENED_INELIGIBLE
  SELECTED
  REJECTED
  CANCELLED
}

enum ActivityType {
  KHUTBAH_DELIVERY
  CLEANING_CAMPAIGN
  TREE_PLANTATION
  ONLINE_CLASS
  HALAQAH_SESSION
  OTHER_COMMUNITY_WORK
}

enum ActivityStatus {
  PENDING
  APPROVED
  REJECTED
}

enum SessionType {
  VENUE_IN_PERSON
  VIRTUAL_ZOOM
  VIRTUAL_MEET
}

// -----------------------------------------------------
// 1. Core User & Central Trainee Profile
// -----------------------------------------------------

model User {
  id              String          @id @default(cuid())
  phone           String          @unique // Primary identifier for trainees
  name            String
  email           String?         @unique
  role            Role            @default(TRAINEE_IMAM)
  avatarUrl       String?
  isActive        Boolean         @default(true)
  createdAt       DateTime        @default(now())
  updatedAt       DateTime        @updatedAt

  traineeProfile  TraineeProfile?
  applications    Application[]
  attendances     Attendance[]
  fieldReports    FieldReport[]
  resourceLogs    ResourceAccessLog[]
  callLogsMade    CallLog[]       @relation("AdminCaller")
  magicTokens     MagicToken[]

  @@index([phone])
  @@index([role])
}

model TraineeProfile {
  id              String          @id @default(cuid())
  userId          String          @unique
  user            User            @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  // Geographical tagging for geo-targeted notifications & disaster relief
  division        String
  district        String
  upazila         String
  union           String?
  mosqueName      String?
  mosqueAddress   String?
  designation     String?         // e.g. "Khatib", "Senior Teacher", "Lead Volunteer"
  
  // Gamification & Tracking
  totalPoints     Int             @default(0)
  internalStars   Int             @default(1) // STRICTLY INTERNAL: 1 to 5 Stars
  isRedFlagged    Boolean         @default(false) // Auto-flagged if inactive > 60 days
  lastActiveAt    DateTime        @default(now())
  
  callLogsReceived CallLog[]      @relation("TraineeReceiver")

  @@index([division, district, upazila])
  @@index([internalStars])
  @@index([isRedFlagged])
  @@index([lastActiveAt])
}

model MagicToken {
  id          String    @id @default(cuid())
  userId      String
  user        User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  token       String    @unique
  otpCode     String?   // 6-digit OTP for SMS fallback
  expiresAt   DateTime
  isUsed      Boolean   @default(false)
  createdAt   DateTime  @default(now())

  @@index([token])
  @@index([userId, otpCode])
}

// -----------------------------------------------------
// 2. Events, Applications & QR Pass
// -----------------------------------------------------

model Event {
  id                String          @id @default(cuid())
  title             String
  slug              String          @unique
  bannerImage       String?
  category          String          // "ইমাম প্রশিক্ষণ", "মাদ্রাসা পরিচালনা", "দাওয়াহ সেমিনার"
  description       String
  curriculum        String?         // Details in markdown/HTML
  targetAudience    String?
  requirements      String?
  seatCapacity      Int
  applicationStart  DateTime
  applicationEnd    DateTime
  eventStartDate    DateTime
  eventEndDate      DateTime
  venue             String          @default("আস-সুন্নাহ মিলনায়তন, বাড্ডা, ঢাকা")
  isUpcoming        Boolean         @default(true)
  isCompleted       Boolean         @default(false)
  
  // Dynamic Screening & Form Schema
  screeningCriteria Json?           // { minAge: 22, maxAge: 50, education: [...], districtQuota: {...} }
  customFormSchema  Json?           // Dynamic questions defined by admin
  
  createdAt         DateTime        @default(now())
  updatedAt         DateTime        @updatedAt

  applications      Application[]
  resources         Resource[]
  attendances       Attendance[]
  certificates      Certificate[]

  @@index([slug])
  @@index([isUpcoming, isCompleted])
}

model Application {
  id              String            @id @default(cuid())
  trackingNumber  String            @unique // e.g. "ASF-2026-8941"
  eventId         String
  event           Event             @relation(fields: [eventId], references: [id], onDelete: Cascade)
  userId          String
  user            User              @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  answers         Json              // Dynamic responses matching customFormSchema
  status          ApplicationStatus @default(PENDING)
  adminNotes      String?
  
  // Venue Check-in with QR Pass
  qrPassToken     String            @unique @default(cuid())
  isCheckedIn     Boolean           @default(false)
  checkedInAt     DateTime?
  
  createdAt       DateTime          @default(now())
  updatedAt       DateTime          @updatedAt

  @@index([eventId, status])
  @@index([userId])
  @@index([qrPassToken])
}

// -----------------------------------------------------
// 3. Learning Resources, Attendance & Certification
// -----------------------------------------------------

model Resource {
  id          String        @id @default(cuid())
  eventId     String?
  event       Event?        @relation(fields: [eventId], references: [id], onDelete: SetNull)
  title       String
  description String?
  fileUrl     String
  fileType    String        // "PDF", "SLIDES", "VIDEO", "ARTICLE"
  isKhutbah   Boolean       @default(false)
  khutbahDate DateTime?     // Associated Jumu'ah date
  publishedAt DateTime      @default(now())

  accessLogs  ResourceAccessLog[]
}

model ResourceAccessLog {
  id            String      @id @default(cuid())
  resourceId    String
  resource      Resource    @relation(fields: [resourceId], references: [id], onDelete: Cascade)
  userId        String
  user          User        @relation(fields: [userId], references: [id], onDelete: Cascade)
  isDownloaded  Boolean     @default(false)
  accessedAt    DateTime    @default(now())

  @@index([resourceId, userId])
}

model Attendance {
  id            String      @id @default(cuid())
  eventId       String
  event         Event       @relation(fields: [eventId], references: [id], onDelete: Cascade)
  userId        String
  user          User        @relation(fields: [userId], references: [id], onDelete: Cascade)
  sessionTitle  String
  sessionType   SessionType
  attendedAt    DateTime    @default(now())

  @@index([eventId, userId])
}

model Certificate {
  id              String    @id @default(cuid())
  certificateCode String    @unique // e.g. "ASF-CERT-2026-0042"
  eventId         String
  event           Event     @relation(fields: [eventId], references: [id], onDelete: Cascade)
  userId          String
  issueDate       DateTime  @default(now())
  pdfUrl          String

  @@index([certificateCode])
  @@index([userId])
}

// -----------------------------------------------------
// 4. Fieldwork, Gamified Scoring & Call Logs
// -----------------------------------------------------

model FieldReport {
  id              String          @id @default(cuid())
  userId          String
  user            User            @relation(fields: [userId], references: [id], onDelete: Cascade)
  activityType    ActivityType
  description     String
  photoUrls       String[]
  pointsAwarded   Int             @default(0)
  status          ActivityStatus  @default(PENDING)
  verifiedBy      String?         // Admin user ID
  verifiedAt      DateTime?
  rejectionReason String?
  submittedAt     DateTime        @default(now())

  @@index([userId, status])
  @@index([activityType])
  @@index([submittedAt])
}

model CallLog {
  id            String      @id @default(cuid())
  traineeId     String
  trainee       TraineeProfile @relation("TraineeReceiver", fields: [traineeId], references: [id], onDelete: Cascade)
  adminId       String
  admin         User        @relation("AdminCaller", fields: [adminId], references: [id], onDelete: Cascade)
  callOutcome   String      // e.g. "Spoke with Imam, was sick, active again"
  notes         String
  followUpDate  DateTime?
  createdAt     DateTime    @default(now())

  @@index([traineeId])
}

// -----------------------------------------------------
// 5. Automation, Moon Sighting & Disaster Mobilization
// -----------------------------------------------------

model LunarSyncConfig {
  id              Int       @id @default(1)
  hijriYear       Int       @default(1448)
  hijriMonth      Int       @default(8)
  dayOffset       Int       @default(0) // -1, 0, +1 day adjustment for BD moon sighting
  lastAdjustedBy  String?
  updatedAt       DateTime  @updatedAt
}

model DisasterReliefTeam {
  id              String    @id @default(cuid())
  crisisTitle     String    // e.g. "Feni & Noakhali Flood Response 2026"
  district        String
  upazila         String
  mosqueName      String
  imamPhone       String
  imamName        String
  isReadyCenter   Boolean   @default(true)
  isDeployed      Boolean   @default(false)
  createdAt       DateTime  @default(now())

  @@index([district, upazila])
}

// -----------------------------------------------------
// 6. Content Management (Notice, Blog, Gallery, Trainer)
// -----------------------------------------------------

model Notice {
  id          String    @id @default(cuid())
  title       String
  slug        String    @unique
  content     String
  isUrgent    Boolean   @default(false)
  relatedEventId String?
  publishedAt DateTime  @default(now())
}

model Blog {
  id          String    @id @default(cuid())
  title       String
  slug        String    @unique
  authorName  String
  authorTitle String?
  coverImage  String?
  content     String
  tags        String[]
  publishedAt DateTime  @default(now())
}

model GalleryItem {
  id          String    @id @default(cuid())
  title       String
  mediaType   String    // "IMAGE" or "VIDEO"
  url         String
  eventTag    String?
  createdAt   DateTime  @default(now())
}

model TrainerProfile {
  id          String    @id @default(cuid())
  name        String
  title       String    // e.g. "Shaykh Ahmadullah, Chairman, As-Sunnah Foundation"
  bio         String
  avatarUrl   String
  designation String?
  sortOrder   Int       @default(0)
}
```
