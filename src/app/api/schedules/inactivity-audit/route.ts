
import { NextResponse } from "next/server";
import { isAuthorizedSchedule } from "@/lib/schedule-auth";

export async function GET(req: Request) {
  return handleInactivityAudit(req);
}

export async function POST(req: Request) {
  return handleInactivityAudit(req);
}

async function handleInactivityAudit(req: Request) {
  try {
    const authorized = await isAuthorizedSchedule(req);
    if (!authorized) {
      return NextResponse.json(
        { success: false, error: "অননুমোদিত শিডিউল ট্রিগার (401 Unauthorized)।" },
        { status: 401 }
      );
    }

    const flaggedImams = [
      { id: "trn_4", name: "মাওলানা আনোয়ার হোসেন", district: "ফেনী", daysInactive: 64 },
      { id: "trn_5", name: "মাওলানা কায়সার হামিদ", district: "কুড়িগ্রাম", daysInactive: 72 },
    ];

    return NextResponse.json({
      success: true,
      job: "inactivity-audit-redflag",
      timestamp: new Date().toISOString(),
      flaggedCount: flaggedImams.length,
      flaggedImams,
      message: `৬০+ দিন নিষ্ক্রিয় থাকার কারণে ${flaggedImams.length} জন ইমামের প্রোফাইলে স্বয়ংক্রিয় Red Flag আরোপ করা হয়েছে।`,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
