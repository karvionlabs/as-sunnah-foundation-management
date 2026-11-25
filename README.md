# As-Sunnah Foundation Management System
### আস-সুন্নাহ ফাউন্ডেশন — ইভেন্ট ম্যানেজমেন্ট ও ইমাম-ভলান্টিয়ার ফলো-আপ প্ল্যাটফর্ম

[![Cloudflare Workers](https://img.shields.io/badge/Deployed%20on-Cloudflare%20Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://as-sunnah-foundation-management.abdullahshahjada12.workers.dev)
[![Next.js](https://img.shields.io/badge/Next.js%2015-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript%205-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

---

## 🌐 Live Production Deployment
- **Cloudflare Live URL:** [https://as-sunnah-foundation-management.abdullahshahjada12.workers.dev](https://as-sunnah-foundation-management.abdullahshahjada12.workers.dev)
- **Deployment Runtime:** Cloudflare Global Edge Workers via `@opennextjs/cloudflare`
- **Asset Acceleration:** Cloudflare Global Anycast CDN

---

## 🌟 মূল ফিচারসমূহ (Core Features)

1. **দ্বিভাষিক সমর্থন (Full Bilingual Engine):**
   - বাংলা এবং ইংরেজি ভাষার রিয়েল-টাইম সুইচার (`বাং` / `EN`)।
   - সম্পূর্ণ নেভিগেশন, ইভেন্ট ক্যালেন্ডার, আবেদন ফর্ম ও নোটিফিকেশন স্থানীয়করণ।

2. **ইন্টারেক্টিভ ইভেন্ট ও কর্মশালা ক্যালেন্ডার (Interactive Event Calendar):**
   - প্রশিক্ষণ দিন এবং নির্বাচিত দিনগুলোর হাইলাইটিং।
   - এক ক্লিকে কর্মশালার সময়সূচি, আসন সংখ্যা, আবেদন ডেডলাইন ও ভেন্যু পরিদর্শন।
   - আধুনিক ও মার্জিত সফট পেস্টেল কালার প্যালেট (`#f0fdf4`)।

3. **স্মার্ট আবেদন ও স্ট্যাটাস ট্র্যাকার (Event Application & Status Tracker):**
   - মোবাইল নম্বর দিয়ে স্মার্ট অটো-ফিল এবং ওটিপি ভেরিফিকেশন।
   - আবেদন সাবমিশনের পর স্বয়ংক্রিয় ট্র্যাকিং কোড ও QR কোড জেনারেশন।
   - `/events/check-status` পেজে তাৎক্ষণিক ফলাফল অনুসন্ধান।

4. **ইমাম ও প্রশিক্ষণার্থী পোর্টাল (Trainee Portal):**
   - দ্বৈত অথেনটিকেশন: মোবাইল ওটিপি (OTP) ও স্মার্ট ম্যাজিক লিংক (Smart Magic Link)।
   - লাইভ ওয়েবিনার জয়েন, ডিজিটাল সার্টিফিকেট ডাউনলোড ও রিসোর্স লাইব্রেরি।
   - মাঠপর্যায়ের ফিল্ড রিপোর্ট ও দাওয়াহ অ্যাক্টিভিটি সাবমিশন।

5. **স্বয়ংক্রিয় নোটিফিকেশন ও যোগাযোগ সার্ভিস (Multi-Channel Gateways):**
   - SSL Wireless SMS Gateway ইন্টিগ্রেশন।
   - Meta WhatsApp Business Cloud API অটোমেশন সার্ভিস।
   - Resend Transactional Email Gateway।

6. **এন্টারপ্রাইজ সিকিউরিটি (Enterprise Web Security):**
   - কঠোর Content Security Policy (CSP), HSTS, X-Frame-Options এবং Permissions-Policy।
   - ইন-মেমোরি ও এজ-লেভেল রেট লিমিটিং (Rate Limiting)।
   - Role-Based Access Control (RBAC) এবং সেশন টোকেন সিকিউরিটি।

---

## 🛠️ টেকনোলজি স্ট্যাক (Tech Stack)

| কম্পোনেন্ট | প্রযুক্তি |
| :--- | :--- |
| **ফ্রন্টএন্ড ফ্রেমওয়ার্ক** | [Next.js 15.4](https://nextjs.org/) (App Router, Server Actions, RSC) |
| **ইউজার ইন্টারফেস** | [React 19](https://react.dev/), [Tailwind CSS](https://tailwindcss.com/), Radix UI Primitives |
| **আইকন সিস্টেম** | [Lucide React](https://lucide.dev/) |
| **টাইপিং ও ভ্যালিডেশন** | [TypeScript 5](https://www.typescriptlang.org/), [Zod](https://zod.dev/) |
| **এজ অ্যাডাপ্টার** | [@opennextjs/cloudflare](https://opennext.js.org/cloudflare) |
| **ডিপ্লয়মেন্ট ও ক্লাউড** | [Cloudflare Workers & Assets](https://workers.cloudflare.com/) via Wrangler CLI |

---

## 🚀 লোকাল ডেভেলপমেন্ট সেটআপ (Local Development)

### ১. ডিপেন্ডেন্সি ইনস্টল করুন
```bash
npm install
```

### ২. এনভায়রনমেন্ট ভ্যারিয়েবল কনফিগারেশন
`.env.example` থেকে কপি করে `.env.local` ফাইল তৈরি করুন:
```bash
cp .env.example .env.local
```
প্রয়োজনীয় ডাটাবেস URL এবং সিক্রেট কি-সমূহ `.env.local`-এ সেট করুন।

### ৩. লোকাল সার্ভার চালু করুন
```bash
npm run dev
```
ব্রাউজারে [http://localhost:3000](http://localhost:3000) ওপেন করুন।

---

## ☁️ Cloudflare প্রোডাকশন বিল্ড ও ডিপ্লয়মেন্ট

### ১. Cloudflare Worker বান্ডেল বিল্ড
```bash
npm run build:worker
```

### ২. লোকাল এজ সিমুলেশন প্রিভিউ
```bash
npm run preview:worker
```

### ৩. Cloudflare-এ লাইভ ডিপ্লয়
```bash
npx wrangler deploy
```

---

## 🔒 নিরাপত্তা ও প্রাইভেসী নির্দেশিকা (Security & Privacy)
- কোনো সিক্রেট কি, টোকেন বা `.env*` ফাইল কখনোই গিট রিপোজিটরিতে ট্র্যাক করা যাবে না।
- প্রোডাকশন সিক্রেটসমূহ সরাসরি Cloudflare Secrets (`wrangler secret put <KEY>`) হিসেবে সংরক্ষণ করা হয়।

---
**ডেভেলপমেন্ট ও তত্ত্বাবধান:** আস-সুন্নাহ ফাউন্ডেশন টেকনিক্যাল টিম।
