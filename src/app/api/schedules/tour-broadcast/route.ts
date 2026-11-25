import { NextResponse } from "next/server";
import { botGateway } from "@/lib/notifications/bot-gateway";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { getImamsByDistrict } from "@/lib/trainee-data";
import { z } from "zod";

const tourBroadcastSchema = z.object({
  district: z.string().trim().min(2, "জেলা নির্বাচন করুন"),
  tourDate: z.string().trim().min(2, "সফরের তারিখ ও সময় উল্লেখ করুন"),
  tourTime: z.string().trim().optional(),
  venue: z.string().trim().min(3, "সফরের স্থান / ভেন্যু উল্লেখ করুন"),
  notes: z.string().trim().optional(),
  customMessage: z.string().trim().optional(),
});

// Trainee district distribution mock counts
const DISTRICT_IMAM_COUNTS: Record<string, number> = {
  "সিলেট": 36,
  "চট্টগ্রাম": 64,
  "কুমিল্লা": 48,
  "রংপুর": 32,
  "ঢাকা": 85,
  "রাজশাহী": 28,
  "খুলনা": 30,
  "ময়মনসিংহ": 34,
  "বরিশাল": 26,
  "কুড়িগ্রাম": 24,
  "ফেনী": 22,
};

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    // Max 15 broadcasts per hour per IP
    const limiter = rateLimit(`tour-broadcast-${ip}`, { limit: 15, windowMs: 3600000 });
    if (!limiter.success) {
      return NextResponse.json(
        { success: false, error: "অতিরিক্ত ব্রডকাস্ট অনুরোধ। কিছুক্ষণ পর চেষ্টা করুন।" },
        { status: 429 }
      );
    }

    const body = await req.json();
    const result = tourBroadcastSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error.errors[0]?.message || "সঠিক তথ্য দিন" },
        { status: 400 }
      );
    }

    const { district, tourDate, tourTime, venue, notes, customMessage } = result.data;
    const fullDate = tourTime ? `${tourDate} ${tourTime}` : tourDate;
    const extra = customMessage || notes || "";

    // Filter database for only imams from this specific district
    const matchedImams = getImamsByDistrict(district);
    const totalCount = DISTRICT_IMAM_COUNTS[district] || (matchedImams.length > 0 ? matchedImams.length : 25);

    const smsMessage = `আস-সুন্নাহ ফাউন্ডেশন: শ্রদ্ধেয় শায়খ আহমাদুল্লাহ আগামী ${fullDate} ${district} জেলার "${venue}"-এ বিশেষ সফরে আসছেন। শুধু আপনার জেলার প্রশিক্ষণপ্রাপ্ত ইমামদের নিয়ে বিশেষ দিকনির্দেশনামূলক সমাবেশ অনুষ্ঠিত হবে। ${extra}`;

    // Queue broadcast via BotGateway across SMS, WhatsApp and Telegram
    await botGateway.broadcast(["sms", "whatsapp", "telegram"], {
      to: `DISTRICT_IMAMS_${district}`,
      title: `শায়খের ${district} জেলা সফর ও বিশেষ সমাবেশ`,
      message: smsMessage,
      actionUrl: `https://assunnah.org/portal`,
    });

    return NextResponse.json({
      success: true,
      message: `${district} জেলার ${totalCount} জন প্রশিক্ষণপ্রাপ্ত ইমামের কাছে শায়খের সফরকালীন আমন্ত্রণ বার্তা সফলভাবে পাঠানো হয়েছে।`,
      count: totalCount,
      district,
      tourDate: fullDate,
      venue,
      imams: matchedImams.map((i) => ({
        name: i.name,
        phone: i.phone,
        mosqueName: i.mosqueName,
        upazila: i.upazila,
        stars: i.internalStars,
      })),
      smsPreview: smsMessage,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
