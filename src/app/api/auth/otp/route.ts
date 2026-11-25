
import { NextResponse } from "next/server";
import { sendSms } from "@/lib/sms";
import { setTraineeSession, getTraineeByPhone } from "@/lib/session";
import { phoneSchema, otpVerifySchema } from "@/lib/validations";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

// In-memory OTP storage with expiration
const OTP_STORE = new Map<string, { code: string; expires: number; attempts: number }>();
const isProduction = process.env.NODE_ENV === "production";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    // Rate limit OTP requests to 5 per minute per IP to prevent SMS flooding & budget exhaustion
    const limiter = rateLimit(`otp-send-${ip}`, { limit: 5, windowMs: 60000 });
    if (!limiter.success) {
      return NextResponse.json(
        {
          success: false,
          error: `অতিরিক্ত ওটিপি অনুরোধ করা হয়েছে। অনুগ্রহ করে ${limiter.reset} সেকেন্ড পর চেষ্টা করুন।`,
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const result = phoneSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error.errors[0]?.message || "সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন" },
        { status: 400 }
      );
    }

    const { phone } = result.data;

    // Generate secure 6-digit OTP code (random in production, 123456 in dev/test)
    let code = "123456";
    if (isProduction) {
      const randomBuf = new Uint32Array(1);
      crypto.getRandomValues(randomBuf);
      code = (100000 + (randomBuf[0] % 900000)).toString();
    }

    OTP_STORE.set(phone, {
      code,
      expires: Date.now() + 10 * 60 * 1000, // 10 minutes
      attempts: 0,
    });

    // Send SMS via SSL Wireless
    const smsMessage = `আস-সুন্নাহ প্রশিক্ষণার্থী পোর্টালে লগইনের জন্য আপনার ওটিপি কোড: ${code}। মেয়াদ ১০ মিনিট।`;
    await sendSms({ to: phone, message: smsMessage });

    return NextResponse.json({
      success: true,
      message: "আপনার মোবাইলে ৬ ডিজিটের ওটিপি কোড সফলভাবে পাঠানো হয়েছে",
      ...(!isProduction && { demoCode: code }),
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const ip = getClientIp(req);
    // Brute-force protection: max 10 verify attempts per 5 minutes per IP
    const limiter = rateLimit(`otp-verify-${ip}`, { limit: 10, windowMs: 300000 });
    if (!limiter.success) {
      return NextResponse.json(
        {
          success: false,
          error: `অতিরিক্ত ভুল ওটিপি চেষ্টার কারণে সাময়িকভাবে স্থগিত। ${limiter.reset} সেকেন্ড পর পুনরায় চেষ্টা করুন।`,
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const result = otpVerifySchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error.errors[0]?.message || "মোবাইল নম্বর ও ৬ ডিজিটের ওটিপি কোড দিন" },
        { status: 400 }
      );
    }

    const { phone, otp } = result.data;

    const record = OTP_STORE.get(phone);
    if (record && isProduction) {
      record.attempts += 1;
      if (record.attempts > 5) {
        OTP_STORE.delete(phone);
        return NextResponse.json(
          { success: false, error: "সর্বোচ্চ ৫ বার ভুল ওটিপি দেওয়া হয়েছে। নতুন ওটিপি কোড চেয়ে পুনরায় চেষ্টা করুন।" },
          { status: 429 }
        );
      }
    }

    // In production, strictly match the cryptographic OTP code generated for this session
    // In development/test, always accept 123456 or the generated session code
    const isValid = !isProduction
      ? otp === "123456" || (record ? record.code === otp : false)
      : record
      ? record.code === otp && record.expires > Date.now()
      : false;

    if (!isValid) {
      return NextResponse.json(
        { success: false, error: "ভুল ওটিপি কোড অথবা মেয়াদের সময় পার হয়ে গেছে" },
        { status: 401 }
      );
    }

    // OTP verified successfully -> clear store
    OTP_STORE.delete(phone);

    // Establish unified profile session
    const traineeData = getTraineeByPhone(phone);
    await setTraineeSession(traineeData);

    return NextResponse.json({
      success: true,
      message: "লগইন সফল হয়েছে",
      trainee: traineeData,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
