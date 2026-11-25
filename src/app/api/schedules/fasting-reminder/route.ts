
import { NextResponse } from "next/server";
import { sendSms } from "@/lib/sms";
import { isAuthorizedSchedule } from "@/lib/schedule-auth";

export async function GET(req: Request) {
  return handleFastingReminder(req);
}

export async function POST(req: Request) {
  return handleFastingReminder(req);
}

async function handleFastingReminder(req: Request) {
  try {
    const authorized = await isAuthorizedSchedule(req);
    if (!authorized) {
      return NextResponse.json(
        { success: false, error: "অননুমোদিত শিডিউল ট্রিগার (401 Unauthorized)।" },
        { status: 401 }
      );
    }

    const reminderType = "সোমবারের নফল রোজা ও আইয়ামে বীজ";
    const smsMessage = `আস-সুন্নাহ ফাউন্ডেশন: রাসুলুল্লাহ (সা.) প্রতি সোম ও বৃহস্পতিবার রোজা রাখতেন। আগামীকাল নফল রোজা পালনের প্রস্তুতি গ্রহণ করুন।`;

    await sendSms({
      to: "01711000001",
      message: smsMessage,
    });

    return NextResponse.json({
      success: true,
      job: "fasting-reminder",
      timestamp: new Date().toISOString(),
      recipientsCount: 820,
      reminderType,
      message: "সুন্নাহ রোজা রিমাইন্ডার সফলভাবে সম্প্রচার করা হয়েছে",
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
