import { NextResponse } from "next/server";
import { getTraineeSession, setTraineeSession, TraineeActivityLog } from "@/lib/session";
import { khutbahReadSchema } from "@/lib/validations";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const limiter = rateLimit(`khutbah-read-${ip}`, { limit: 30, windowMs: 60000 });
    if (!limiter.success) {
      return NextResponse.json(
        { success: false, error: "অতিরিক্ত রিকোয়েস্ট পাঠানো হয়েছে।" },
        { status: 429 }
      );
    }

    const session = await getTraineeSession();
    if (!session) {
      return NextResponse.json(
        { success: false, error: "অননুমোদিত সেশন। অনুগ্রহ করে লগইন করুন।" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const result = khutbahReadSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error.errors[0]?.message || "খুতবা আইডি আবশ্যক" },
        { status: 400 }
      );
    }

    const { khutbahId } = result.data;
    const readList = session.readKhutbahIds || [];

    // Deduplication check: strictly prevent duplicate points for the same Khutbah
    if (readList.includes(khutbahId)) {
      return NextResponse.json({
        success: true,
        alreadyRead: true,
        message: "খুতবাটি পূর্বেই অধ্যয়ন ও ডাউনলোড হিসেবে রেকর্ড করা হয়েছে (ডুপ্লিকেট পয়েন্ট রোধ সক্রিয়)",
        totalPoints: session.totalPoints,
      });
    }

    // Award +5 points only on the first read/download of this khutbah
    const updatedPoints = (session.totalPoints || 80) + 5;
    const khutbahTitle = body.title || "জুমার বিষয়ভিত্তিক খুতবা পাঠ ও ডাউনলোড";

    const newActivity: TraineeActivityLog = {
      id: `act_${Date.now()}`,
      activityType: "KHUTBAH_DELIVERY",
      title: khutbahTitle,
      points: 5,
      status: "APPROVED",
      date: "আজ",
      description: "আস-সুন্নাহ ফাউন্ডেশনের প্রস্তুতকৃত সাপ্তাহিক খুতবা অধ্যয়ন ও জুমায় আলোচনা।",
    };

    const updatedSession = {
      ...session,
      totalPoints: updatedPoints,
      readKhutbahIds: [...readList, khutbahId],
      recentActivities: [newActivity, ...(session.recentActivities || [])],
    };
    await setTraineeSession(updatedSession);

    return NextResponse.json({
      success: true,
      alreadyRead: false,
      message: '"খুতবা" পঠন ও ডাউনলোড ট্র্যাকিং সম্পন্ন হয়েছে (+৫ পয়েন্ট)',
      totalPoints: updatedPoints,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
