import { NextResponse } from "next/server";
import { getTraineeSession, setTraineeSession, TraineeActivityLog } from "@/lib/session";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    // Rate limit: max 10 attendance hits per minute
    const limiter = rateLimit(`attendance-${ip}`, { limit: 10, windowMs: 60000 });
    if (!limiter.success) {
      return NextResponse.json(
        { success: false, error: "অতিরিক্ত রিকোয়েস্ট পাঠানো হয়েছে। অপেক্ষা করুন।" },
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

    const sessionId = "zoom_session_2026";
    const attendedList = session.attendedSessionIds || [];

    // Deduplication check: prevent multi-click point farming
    if (attendedList.includes(sessionId)) {
      return NextResponse.json({
        success: true,
        alreadyRecorded: true,
        message: "আপনার অনলাইন ক্লাসের উপস্থিতি পূর্বেই রেকর্ড করা হয়েছে (ডুপ্লিকেট পয়েন্ট রোধ সক্রিয়)",
        totalPoints: session.totalPoints,
        zoomUrl: "https://zoom.us/join",
      });
    }

    // First time joining this session -> Increment points by +20
    const updatedPoints = (session.totalPoints || 80) + 20;
    const newActivity: TraineeActivityLog = {
      id: `act_${Date.now()}`,
      activityType: "ONLINE_CLASS",
      title: "শায়খ আহমাদুল্লাহর সাথে ভার্চুয়াল মতবিনিময় মিটিং",
      points: 20,
      status: "APPROVED",
      date: "আজ",
      description: "১-ক্লিক ক্লাসরুমের মাধ্যমে অনলাইন মিটিংয়ে সফল উপস্থিতি নথিভুক্ত।",
    };

    const updatedSession = {
      ...session,
      totalPoints: updatedPoints,
      attendedSessionIds: [...attendedList, sessionId],
      recentActivities: [newActivity, ...(session.recentActivities || [])],
    };
    await setTraineeSession(updatedSession);

    return NextResponse.json({
      success: true,
      alreadyRecorded: false,
      message: "আপনার অনলাইন ক্লাসের উপস্থিতি সফলভাবে রেকর্ড করা হয়েছে (+২০ পয়েন্ট যোগ)",
      totalPoints: updatedPoints,
      zoomUrl: "https://zoom.us/join",
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
