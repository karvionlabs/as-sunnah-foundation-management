import { z } from "zod";

// Phone number regex for Bangladesh (+8801[3-9] or 01[3-9])
const bdPhoneRegex = /^(?:\+?8801|01)[3-9]\d{8}$/;

// 1. OTP Request & Magic Link Schema
export const phoneSchema = z.object({
  phone: z
    .string()
    .trim()
    .min(11, "মোবাইল নম্বর কমপক্ষে ১১ ডিজিট হতে হবে")
    .max(14, "মোবাইল নম্বর সঠিক নয়")
    .regex(bdPhoneRegex, "সঠিক ১১ ডিজিটের বাংলাদেশি মোবাইল নম্বর প্রদান করুন"),
});

// 2. OTP Verification Schema
export const otpVerifySchema = z.object({
  phone: z
    .string()
    .trim()
    .regex(bdPhoneRegex, "সঠিক মোবাইল নম্বর দিন"),
  otp: z
    .string()
    .trim()
    .length(6, "ওটিপি কোড ঠিক ৬ ডিজিটের হতে হবে")
    .regex(/^\d{6}$/, "ওটিপিতে শুধুমাত্র সংখ্যা গ্রহণযোগ্য"),
});

// 3. Field Report Submission Schema
export const fieldReportSchema = z.object({
  activityType: z.enum([
    "KHUTBAH_DELIVERY",
    "CLEANING_CAMPAIGN",
    "TREE_PLANTATION",
    "ONLINE_CLASS",
    "HALAQAH_SESSION",
    "OTHER_COMMUNITY_WORK",
    "JUMUAH_KHUTBAH",
    "YOUTH_HALAQAH",
    "ONLINE_MEETING",
    "RELIEF_DUTY",
  ], {
    errorMap: () => ({ message: "সঠিক কাজের ধরন নির্বাচন করুন" }),
  }),
  description: z
    .string()
    .trim()
    .min(5, "কাজের বিবরণ কমপক্ষে ৫ অক্ষরের হতে হবে")
    .max(1000, "কাজের বিবরণ ১০০০ অক্ষরের মধ্যে সীমাবদ্ধ রাখুন")
    .transform((val) => val.replace(/<[^>]*>?/gm, "").trim()), // Strip XSS tags
  photoUrl: z
    .string()
    .trim()
    .refine(
      (url) => {
        // Disallow dangerous URI schemes (XSS, arbitrary execution)
        if (/^(javascript|vbscript|data:text|data:application|data:image\/svg)/i.test(url)) return false;
        // Strictly allow only image/jpeg, image/png, image/webp for data URIs and enforce max 5MB binary size (~6.8MB base64)
        if (url.startsWith("data:")) {
          const isAllowedMime = /^data:image\/(jpeg|png|webp);base64,/i.test(url);
          if (!isAllowedMime) return false;
          const base64Data = url.split(",")[1] || "";
          const approxBytes = (base64Data.length * 3) / 4;
          return approxBytes <= 5 * 1024 * 1024;
        }
        // Relative paths must have safe image extension
        if (url.startsWith("/")) {
          return /\.(jpe?g|png|webp)(\?.*)?$/i.test(url);
        }
        // Remote URLs must be HTTPS and safe
        if (url.startsWith("https://")) {
          return true;
        }
        return false;
      },
      {
        message: "শুধুমাত্র image/jpeg, image/png, image/webp ফরম্যাট এবং সর্বোচ্চ ৫ মেগাবাইট ফাইল গ্রহণযোগ্য",
      }
    ),
});

// 4. Khutbah Read Tracking Schema
export const khutbahReadSchema = z.object({
  khutbahId: z.string().trim().min(1, "খুতবা আইডি আবশ্যক").max(50),
});

// 5. Admin Feed Review Schema
export const adminFeedActionSchema = z.object({
  id: z.string().trim().min(1, "ফিড আইডি আবশ্যক"),
  action: z.enum(["APPROVE", "REJECT"], {
    errorMap: () => ({ message: "পদক্ষেপ APPROVE অথবা REJECT হতে হবে" }),
  }),
  reason: z
    .string()
    .trim()
    .max(250, "বাতিলের কারণ ২৫০ অক্ষরের মধ্যে লিখুন")
    .optional()
    .transform((val) => (val ? val.replace(/<[^>]*>?/gm, "").trim() : val)),
});

// 6. Admin Passcode Verification Schema
export const adminAuthSchema = z.object({
  passcode: z
    .string()
    .trim()
    .min(4, "পাসকোড কমপক্ষে ৪ অক্ষরের হতে হবে")
    .max(64, "পাসকোড অতিরিক্ত দীর্ঘ"),
});

// 7. Public Contact Form Schema
export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "নাম কমপক্ষে ৩ অক্ষরের হতে হবে")
    .max(100, "নাম ১০০ অক্ষরের মধ্যে লিখুন")
    .refine((val) => !/[0-9০-৯]/.test(val), "নামে কোনো সংখ্যা গ্রহণযোগ্য নয়")
    .transform((val) => val.replace(/<[^>]*>?/gm, "").trim()),
  phone: z
    .string()
    .trim()
    .regex(bdPhoneRegex, "সঠিক ১১ ডিজিটের মোবাইল নম্বর প্রদান করুন"),
  message: z
    .string()
    .trim()
    .min(5, "বার্তা কমপক্ষে ৫ অক্ষরের হতে হবে")
    .max(2000, "বার্তা ২০০০ অক্ষরের মধ্যে লিখুন")
    .transform((val) => val.replace(/<[^>]*>?/gm, "").trim()),
});

// 8. Event Registration Application Schema
export const eventApplicationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "আবেদনকারীর নাম কমপক্ষে ৩ অক্ষরের হতে হবে")
    .max(100, "নাম ১০০ অক্ষরের মধ্যে সীমাবদ্ধ রাখুন")
    .refine((val) => !/[0-9০-৯]/.test(val), "নামে কোনো সংখ্যা গ্রহণযোগ্য নয়")
    .transform((val) => val.replace(/<[^>]*>?/gm, "").trim()),
  phone: z
    .string()
    .trim()
    .regex(bdPhoneRegex, "সঠিক ১১ ডিজিটের মোবাইল নম্বর প্রদান করুন"),
  age: z
    .number({ invalid_type_error: "বয়স সংখ্যায় লিখুন" })
    .min(18, "বয়স কমপক্ষে ১৮ বছর হতে হবে")
    .max(80, "বয়স সর্বোচ্চ ৮০ বছর গ্রহণযোগ্য"),
  education: z.string().trim().min(2, "শিক্ষাগত যোগ্যতা নির্বাচন করুন"),
  division: z.string().trim().min(2, "বিভাগ নির্বাচন করুন"),
  district: z
    .string()
    .trim()
    .min(2, "জেলা আবশ্যক")
    .refine((val) => !/[0-9০-৯]/.test(val), "জেলায় সংখ্যা গ্রহণযোগ্য নয়")
    .transform((val) => val.replace(/<[^>]*>?/gm, "").trim()),
  upazila: z
    .string()
    .trim()
    .min(2, "উপজেলা আবশ্যক")
    .transform((val) => val.replace(/<[^>]*>?/gm, "").trim()),
  mosqueName: z
    .string()
    .trim()
    .min(3, "মসজিদের নাম ও ঠিকানা আবশ্যক")
    .transform((val) => val.replace(/<[^>]*>?/gm, "").trim()),
  designation: z.string().trim().min(2, "পদবি নির্বাচন করুন"),
  eventSlug: z.string().trim().min(1, "ইভেন্ট নির্ধারণ আবশ্যক"),
  customAnswers: z.record(z.string()).optional(),
});
