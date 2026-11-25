import { NextResponse } from "next/server";
import { phoneSchema, otpVerifySchema } from "@/lib/validations";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { sendSms } from "@/lib/sms";
import crypto from "crypto";
import { DEFAULT_TRAINEE } from "@/lib/session";
import { APPLICANTS_DB } from "@/lib/applicant-store";

// In-memory store for Autofill OTP verification (Phone -> { code, expires, attempts })
const AUTOFILL_OTP_STORE = new Map<string, { code: string; expires: number; attempts: number }>();

// Database of previous applicants for auto-fill demo
const PREVIOUS_APPLICANTS: Record<string, {
  name: string;
  age: string;
  education: string;
  division: string;
  district: string;
  upazila: string;
  mosqueName: string;
  designation: string;
}> = {
  "01711000001": {
    name: "মাওলানা আব্দুর রহমান",
    age: "৩৬",
    education: "দাওরায়ে হাদিস / মাস্টার্স",
    division: "চট্টগ্রাম",
    district: "কুমিল্লা",
    upazila: "কুমিল্লা সদর",
    mosqueName: "বায়তুল আমান জামে মসজিদ, কুমিল্লা",
    designation: "খতিব ও পেশ ইমাম",
  },
  "01712000002": {
    name: "মুফতি মাহমুদুল হাসান",
    age: "৩২",
    education: "দাওরায়ে হাদিস ও ইফতা",
    division: "রংপুর",
    district: "রংপুর",
    upazila: "মিঠাপুকুর",
    mosqueName: "মিঠাপুকুর কেন্দ্রীয় জামে মসজিদ",
    designation: "পেশ ইমাম",
  },
  "01819000003": {
    name: "মাওলানা জাকারিয়া হোসাইন",
    age: "৪০",
    education: "দাওরায়ে হাদিস / মাস্টার্স",
    division: "সিলেট",
    district: "সিলেট",
    upazila: "শাহপরাণ",
    mosqueName: "শাহপরাণ জামিয়া আরাবিয়া মসজিদ",
    designation: "খতিব ও শিক্ষক",
  },
};

/**
 * POST /api/events/autofill/otp
 * Rate-limited to max 3 requests per 60 seconds per IP to strictly prevent bot spamming
 */
export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    // Strict rate limit: max 3 requests per 1 minute
    const limiter = rateLimit(`autofill-otp-req-${ip}`, { limit: 3, windowMs: 60000 });
    if (!limiter.success) {
      return NextResponse.json(
        {
          success: false,
          error: `অতিরিক্ত ওটিপি অনুরোধ করা হয়েছে। অনুগ্রহ করে ${limiter.reset} সেকেন্ড অপেক্ষা করে পুনরায় চেষ্টা করুন।`,
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const result = phoneSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error.errors[0]?.message || "সঠিক মোবাইল নম্বর দিন" },
        { status: 400 }
      );
    }

    const { phone } = result.data;

    // Generate cryptographically secure 6-digit OTP
    const isProduction = process.env.NODE_ENV === "production";
    const code = isProduction
      ? String(crypto.randomInt(100000, 999999))
      : "123456";

    // Set 5-minute expiry
    AUTOFILL_OTP_STORE.set(phone, {
      code,
      expires: Date.now() + 5 * 60 * 1000,
      attempts: 0,
    });

    // Send SMS via service
    await sendSms({
      to: phone,
      message: `আস-সুন্নাহ ফাউন্ডেশন: পূর্বের তথ্য অটো-ফিলের ওটিপি কোড হলো: ${code}। মেয়াদের সময় ৫ মিনিট।`,
    });

    return NextResponse.json({
      success: true,
      message: "আপনার মোবাইলে ৬ ডিজিটের অটো-ফিল ওটিপি পাঠানো হয়েছে",
      demoCode: !isProduction ? code : undefined,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

/**
 * PUT /api/events/autofill/otp
 * Verifies OTP and returns verified applicant profile data
 */
export async function PUT(req: Request) {
  try {
    const ip = getClientIp(req);
    // Max 5 verification attempts per 5 minutes per IP
    const limiter = rateLimit(`autofill-otp-verify-${ip}`, { limit: 5, windowMs: 300000 });
    if (!limiter.success) {
      return NextResponse.json(
        {
          success: false,
          error: `অতিরিক্ত ভুল ওটিপির কারণে সাময়িকভাবে স্থগিত। ${limiter.reset} সেকেন্ড পর চেষ্টা করুন।`,
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const result = otpVerifySchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error.errors[0]?.message || "মোবাইল নম্বর ও ৬ ডিজিটের ওটিপি দিন" },
        { status: 400 }
      );
    }

    const { phone, otp } = result.data;
    const isProduction = process.env.NODE_ENV === "production";

    const record = AUTOFILL_OTP_STORE.get(phone);
    if (record) {
      record.attempts += 1;
      if (record.attempts > 5) {
        AUTOFILL_OTP_STORE.delete(phone);
        return NextResponse.json(
          { success: false, error: "সর্বোচ্চ ৫ বার ভুল ওটিপি দেওয়া হয়েছে। নতুন ওটিপি কোড চেয়ে পুনরায় চেষ্টা করুন।" },
          { status: 429 }
        );
      }
    }

    const isValid = record
      ? record.code === otp && record.expires > Date.now()
      : !isProduction && otp === "123456";

    if (!isValid) {
      return NextResponse.json(
        { success: false, error: "ভুল ওটিপি কোড অথবা মেয়াদ শেষ হয়ে গেছে" },
        { status: 401 }
      );
    }

    // Clear store after successful verification
    AUTOFILL_OTP_STORE.delete(phone);

    // Retrieve previous applicant profile from database or fallback to default
    const stored = APPLICANTS_DB?.get(phone);
    const profile = stored || PREVIOUS_APPLICANTS[phone] || {
      name: DEFAULT_TRAINEE.name,
      age: "৩৫",
      education: "দাওরায়ে হাদিস / মাস্টার্স",
      division: "চট্টগ্রাম",
      district: DEFAULT_TRAINEE.district,
      upazila: "সদর",
      mosqueName: DEFAULT_TRAINEE.mosqueName,
      designation: DEFAULT_TRAINEE.designation,
    };

    return NextResponse.json({
      success: true,
      message: "ওটিপি সফলভাবে যাচাই হয়েছে এবং পূর্বের তথ্য পাওয়া গেছে",
      data: {
        ...profile,
        phone,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
