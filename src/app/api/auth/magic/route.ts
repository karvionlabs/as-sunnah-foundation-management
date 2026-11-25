
import { NextResponse } from "next/server";
import { setTraineeSession, getTraineeByPhone } from "@/lib/session";
import { sendSms } from "@/lib/sms";
import { env } from "@/lib/env";
import { phoneSchema } from "@/lib/validations";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

// Token storage map (Token -> Phone)
const MAGIC_TOKENS = new Map<string, { phone: string; expires: number }>();

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");

  if (!token || typeof token !== "string" || token.length < 16) {
    return NextResponse.redirect(new URL("/portal/auth?error=invalid_token", req.url));
  }

  // Check token expiration & authenticity
  const record = MAGIC_TOKENS.get(token);
  if (!record || record.expires < Date.now()) {
    return NextResponse.redirect(new URL("/portal/auth?error=expired_token", req.url));
  }

  const phone = record.phone;
  // One-time use token: delete after consuming to prevent replay attacks
  MAGIC_TOKENS.delete(token);

  // Establish session
  await setTraineeSession(getTraineeByPhone(phone));

  // Redirect directly into the portal
  return NextResponse.redirect(new URL("/portal", req.url));
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    // Rate limit: max 5 magic link requests per minute per IP
    const limiter = rateLimit(`magic-link-${ip}`, { limit: 5, windowMs: 60000 });
    if (!limiter.success) {
      return NextResponse.json(
        {
          success: false,
          error: `অতিরিক্ত ম্যাজিক লিংক অনুরোধ করা হয়েছে। ${limiter.reset} সেকেন্ড পর চেষ্টা করুন।`,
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

    // Cryptographically secure token (48 hex chars)
    const randomBytes = new Uint8Array(24);
    crypto.getRandomValues(randomBytes);
    const hex = Array.from(randomBytes, (b) => b.toString(16).padStart(2, "0")).join("");
    const token = `asf_${hex}`;
    MAGIC_TOKENS.set(token, { phone, expires: Date.now() + 24 * 60 * 60 * 1000 });

    const magicUrl = `${env.NEXT_PUBLIC_APP_URL}/api/auth/magic?token=${token}`;

    // Send Magic Link via SMS
    const smsMessage = `আস-সুন্নাহ ফাউন্ডেশন: কোনো পাসওয়ার্ড ছাড়াই আপনার পোর্টালে সরাসরি প্রবেশ করতে এই লিংকে ক্লিক করুন: ${magicUrl}`;
    await sendSms({ to: phone, message: smsMessage });

    return NextResponse.json({
      success: true,
      message: "আপনার ফোনে স্মার্ট ম্যাজিক লিংক পাঠানো হয়েছে",
      magicUrl,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
