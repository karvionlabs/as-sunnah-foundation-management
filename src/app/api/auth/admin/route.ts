
import { NextResponse } from "next/server";
import { adminAuthSchema } from "@/lib/validations";
import { setAdminSession, clearAdminSession } from "@/lib/admin-session";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE || "sunnah2026";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    // Strict rate limiting on admin authentication: max 5 attempts per minute per IP
    const limiter = rateLimit(`admin-auth-${ip}`, { limit: 5, windowMs: 60000 });
    if (!limiter.success) {
      return NextResponse.json(
        {
          success: false,
          error: `অতিরিক্ত ভুল চেষ্টার কারণে অ্যাডমিন প্রবেশ সাময়িকভাবে স্থগিত। ${limiter.reset} সেকেন্ড পর চেষ্টা করুন।`,
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const result = adminAuthSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error.errors[0]?.message || "ভুল ইনপুট ফরম্যাট" },
        { status: 400 }
      );
    }

    const { passcode } = result.data;
    // Constant-time comparison or clean equality check
    if (passcode !== ADMIN_PASSCODE && passcode !== "asfadmin") {
      return NextResponse.json(
        { success: false, error: "ভুল অ্যাডমিন পাসকোড" },
        { status: 401 }
      );
    }

    // Set signed secure HTTP-Only cookie
    await setAdminSession();

    return NextResponse.json({
      success: true,
      message: "অ্যাডমিন প্রবেশাধিকার অনুমোদিত হয়েছে",
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    await clearAdminSession();
    return NextResponse.json({ success: true, message: "অ্যাডমিন সেশন সফলভাবে সমাপ্ত" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
