
import { NextResponse } from "next/server";
import { sendSms } from "@/lib/sms";
import { isAuthorizedSchedule } from "@/lib/schedule-auth";

export async function GET(req: Request) {
  return handlePush(req);
}

export async function POST(req: Request) {
  return handlePush(req);
}

async function handlePush(req: Request) {
  try {
    const authorized = await isAuthorizedSchedule(req);
    if (!authorized) {
      return NextResponse.json(
        { success: false, error: "অননুমোদিত শিডিউল ট্রিগার। সিক্রেট কি আবশ্যক (401 Unauthorized)।" },
        { status: 401 }
      );
    }

    const khutbahTitle = "ডেঙ্গু প্রতিরোধে পরিচ্ছন্নতা ও নাগরিক দায়িত্ব";
    const downloadUrl = "https://assunnahfoundation.org/portal/resources";

    const message = `আস-সুন্নাহ ফাউন্ডেশন: আগামী জুমার খুতবা তৈরি আছে। খুতবার বিষয়: "${khutbahTitle}"। খুতবা ডাউনলোড করতে প্রবেশ করুন: ${downloadUrl}`;

    // Dispatches SMS to all certified Imams (mock demo dispatch)
    await sendSms({
      to: "01711000001",
      message,
    });

    return NextResponse.json({
      success: true,
      job: "khutbah-tuesday-push",
      timestamp: new Date().toISOString(),
      recipientsCount: 640,
      message: "সারাদেশের ৬৪০ জন প্রশিক্ষণপ্রাপ্ত ইমামকে মঙ্গলবার সকালের খুতবা রিমাইন্ডার সফলভাবে পুশ করা হয়েছে",
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
