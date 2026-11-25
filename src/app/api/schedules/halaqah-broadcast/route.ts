import { NextResponse } from "next/server";
import { botGateway } from "@/lib/notifications/bot-gateway";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { getImamsByDivisionDistrictUpazila } from "@/lib/trainee-data";
import { z } from "zod";

const halaqahBroadcastSchema = z.object({
  division: z.string().trim().optional(),
  district: z.string().trim().min(2, "জেলা নির্বাচন করুন"),
  upazila: z.string().trim().min(2, "উপজেলা উল্লেখ করুন"),
  venue: z.string().trim().min(3, "হালাকার স্থান উল্লেখ করুন"),
  mapsUrl: z.string().trim().optional(),
  dateTime: z.string().trim().optional(),
  halaqahDate: z.string().trim().optional(),
  halaqahTime: z.string().trim().optional(),
  topic: z.string().trim().optional(),
});

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const limiter = rateLimit(`halaqah-broadcast-${ip}`, { limit: 15, windowMs: 3600000 });
    if (!limiter.success) {
      return NextResponse.json(
        { success: false, error: "অতিরিক্ত ব্রডকাস্ট অনুরোধ। কিছুক্ষণ পর চেষ্টা করুন।" },
        { status: 429 }
      );
    }

    const body = await req.json();
    const result = halaqahBroadcastSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error.errors[0]?.message || "সঠিক তথ্য দিন" },
        { status: 400 }
      );
    }

    const { division, district, upazila, venue, mapsUrl, dateTime, halaqahDate, halaqahTime, topic } = result.data;
    const formattedDateTime = dateTime || `${halaqahDate || ""} ${halaqahTime || ""}`.trim() || "আসন্ন তারিখে";

    // Filter local imams from division/district/upazila
    const matchedLocalImams = getImamsByDivisionDistrictUpazila(division, district, upazila);
    const estimatedRecipients = matchedLocalImams.length > 0 ? matchedLocalImams.length + 35 : 45;

    const message = `দাওয়াতুস সুন্নাহ হালাকা অ্যালার্ট: আগামী ${formattedDateTime}, ${upazila}, ${district}-এর "${venue}"-এ বিশেষ দ্বীনি হালাকা অনুষ্ঠিত হবে।${topic ? ` বিষয়: ${topic}।` : ""}${mapsUrl ? ` লোকেশন ম্যাপ: ${mapsUrl}` : ""} আপনাকে স্ববান্ধব আমন্ত্রণ।`;

    await botGateway.broadcast(["sms", "whatsapp", "telegram"], {
      to: `HALAQAH_${district}_${upazila}`,
      title: "দাওয়াতুস সুন্নাহ হালাকা অ্যালার্ট ও লোকেশন",
      message,
      actionUrl: mapsUrl,
    });

    return NextResponse.json({
      success: true,
      message: `${division ? `${division} বিভাগের ` : ""}${district} জেলার ${upazila} উপজেলার স্থানীয় ইমাম ও ভলান্টিয়ারদের কাছে হালাকা অ্যালার্ট সফলভাবে পাঠানো হয়েছে।`,
      recipientsCount: estimatedRecipients,
      count: estimatedRecipients,
      division,
      district,
      upazila,
      venue,
      dateTime: formattedDateTime,
      localImamsCount: matchedLocalImams.length,
      smsPreview: message,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "হালাকা অ্যালার্ট পাঠাতে ব্যর্থ হয়েছে" },
      { status: 500 }
    );
  }
}
