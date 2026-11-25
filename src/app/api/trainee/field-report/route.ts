import { NextResponse } from "next/server";
import { getTraineeSession, setTraineeSession, TraineeActivityLog } from "@/lib/session";
import { getPointsForActivity } from "@/lib/scoring";
import { ActivityType } from "@prisma/client";
import { fieldReportSchema } from "@/lib/validations";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

// Helper title generator
function getActivityTitle(type: string): string {
  switch (type) {
    case "CLEANING_CAMPAIGN":
      return "মসজিদ চত্বর ও নর্দমা পরিচ্ছন্নতা অভিযান";
    case "TREE_PLANTATION":
      return "ফলদ ও ওষধি বৃক্ষরোপণ কর্মসূচি";
    case "HALAQAH_SESSION":
    case "YOUTH_HALAQAH":
      return "তরুণদের নিয়ে সাপ্তাহিক হালাকা ও সিরাত পাঠ";
    case "KHUTBAH_DELIVERY":
    case "JUMUAH_KHUTBAH":
      return "জুমার খুতবা ও সামাজিক সচেতনতামূলক বয়ান";
    case "ONLINE_CLASS":
    case "ONLINE_MEETING":
      return "অনলাইন ক্লাস ও ভার্চুয়াল আলোচনা";
    default:
      return "মাঠপর্যায়ের সামাজিক ও জনকল্যাণমূলক কার্যক্রম";
  }
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    // Rate limit report submissions: max 15 per minute per IP
    const limiter = rateLimit(`field-report-${ip}`, { limit: 15, windowMs: 60000 });
    if (!limiter.success) {
      return NextResponse.json(
        {
          success: false,
          error: `অতিরিক্ত রিপোর্ট পাঠানো হচ্ছে। অনুগ্রহ করে ${limiter.reset} সেকেন্ড পর চেষ্টা করুন।`,
        },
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
    const result = fieldReportSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: result.error.errors[0]?.message || "কাজের রিপোর্ট ডাটা সঠিক নয়",
        },
        { status: 400 }
      );
    }

    const { activityType, description, photoUrl } = result.data;

    // Map legacy alias to standard ActivityType if needed
    const normalizedActivity =
      activityType === "JUMUAH_KHUTBAH" ? "KHUTBAH_DELIVERY" :
      activityType === "YOUTH_HALAQAH" ? "HALAQAH_SESSION" :
      activityType === "ONLINE_MEETING" ? "ONLINE_CLASS" :
      activityType === "RELIEF_DUTY" ? "OTHER_COMMUNITY_WORK" :
      activityType;

    // Calculate points based on standard As-Sunnah scoring model
    const pointsAwarded = getPointsForActivity(normalizedActivity as ActivityType);
    const updatedPoints = (session.totalPoints || 80) + pointsAwarded;

    const newActivity: TraineeActivityLog = {
      id: `act_${Date.now()}`,
      activityType: normalizedActivity,
      title: getActivityTitle(normalizedActivity),
      points: pointsAwarded,
      status: "PENDING", // Newly submitted field report is under review
      date: "আজ",
      photoUrl,
      description,
    };

    const updatedSession = {
      ...session,
      totalPoints: updatedPoints,
      recentActivities: [newActivity, ...(session.recentActivities || [])],
    };
    await setTraineeSession(updatedSession);

    return NextResponse.json({
      success: true,
      message: `মাঠপর্যায়ের কাজের রিপোর্ট সফলভাবে গৃহীত হয়েছে (+${pointsAwarded} পয়েন্ট যোগ)`,
      pointsAwarded,
      totalPoints: updatedPoints,
      activity: newActivity,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
