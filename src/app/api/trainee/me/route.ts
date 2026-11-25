import { NextResponse } from "next/server";
import { getTraineeSession, clearTraineeSession } from "@/lib/session";

export async function GET() {
  try {
    const session = await getTraineeSession();
    if (!session) {
      return NextResponse.json(
        {
          success: false,
          authenticated: false,
          error: "অননুমোদিত এক্সেস। অনুগ্রহ করে লগইন করুন।",
        },
        { status: 401 }
      );
    }
    return NextResponse.json({
      success: true,
      authenticated: true,
      trainee: session,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    await clearTraineeSession();
    return NextResponse.json({
      success: true,
      message: "সফলভাবে লগআউট হয়েছে",
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
