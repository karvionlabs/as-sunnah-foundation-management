
import { NextResponse } from "next/server";
import { eventApplicationSchema } from "@/lib/validations";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { APPLICANTS_DB } from "@/lib/applicant-store";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    // Rate limit: max 10 event application submissions per 5 minutes per IP to prevent bot spam
    const limiter = rateLimit(`event-apply-${ip}`, { limit: 10, windowMs: 300000 });
    if (!limiter.success) {
      return NextResponse.json(
        {
          success: false,
          error: `অতিরিক্ত আবেদন পাঠানো হয়েছে। অনুগ্রহ করে ${limiter.reset} সেকেন্ড পর পুনরায় চেষ্টা করুন।`,
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const result = eventApplicationSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: result.error.errors[0]?.message || "আবেদন ফর্মের তথ্য সঠিক নয়",
        },
        { status: 400 }
      );
    }

    const validData = result.data;
    const trackingNumber = `ASF-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    // Store applicant in database for instant auto-fill on subsequent registrations
    if (APPLICANTS_DB) {
      APPLICANTS_DB.set(validData.phone, {
        name: validData.name,
        phone: validData.phone,
        age: String(validData.age),
        education: validData.education,
        division: validData.division,
        district: validData.district,
        upazila: validData.upazila,
        mosqueName: validData.mosqueName,
        designation: validData.designation,
        eventSlug: validData.eventSlug,
        customAnswers: validData.customAnswers,
        trackingNumber,
        submittedAt: new Date().toISOString(),
      });
    }

    return NextResponse.json({
      success: true,
      message: "আপনার আবেদনটি সফলভাবে গৃহীত হয়েছে",
      trackingNumber,
      applicant: {
        name: validData.name,
        phone: validData.phone,
        district: validData.district,
        eventSlug: validData.eventSlug,
        customAnswers: validData.customAnswers || {},
      },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
