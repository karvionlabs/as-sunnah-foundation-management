import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { saveContactMessage } from "@/lib/contact-store";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);

    // 1. Bot & Spam Mitigation: Max 5 submissions per 5 minutes per IP
    const limiter = rateLimit(`contact-${ip}`, { limit: 5, windowMs: 300000 });
    if (!limiter.success) {
      return NextResponse.json(
        {
          success: false,
          error: `অতিরিক্ত বার্তা পাঠানোর অনুরোধ করা হয়েছে। অনুগ্রহ করে ${limiter.reset} সেকেন্ড পর পুনরায় চেষ্টা করুন। (Rate Limit Protection)`,
        },
        { status: 429 }
      );
    }

    const body = await req.json();

    // 2. Strict Input Validation & Sanitization with Zod
    const result = contactFormSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: result.error.errors[0]?.message || "প্রদত্ত তথ্যের ফরম্যাট সঠিক নয়",
        },
        { status: 400 }
      );
    }

    const { name, phone, message } = result.data;

    // 3. Persist into ContactMessages Table with Status 'UNREAD' and Timestamp
    const savedMessage = await saveContactMessage({
      name,
      phone,
      message,
      ipAddress: ip,
    });

    return NextResponse.json({
      success: true,
      message: `ধন্যবাদ ${name}, আপনার বার্তাটি সফলভাবে গৃহীত ও ডাটাবেসে সংরক্ষিত হয়েছে। আস-সুন্নাহ ফাউন্ডেশন কর্তৃপক্ষ শীঘ্রই আপনার সাথে যোগাযোগ করবে।`,
      data: {
        id: savedMessage.id,
        name: savedMessage.name,
        phone: savedMessage.phone,
        status: savedMessage.status,
        createdAt: savedMessage.createdAt,
      },
    });
  } catch (error: any) {
    console.error("[Contact API Error]:", error);
    return NextResponse.json(
      {
        success: false,
        error: "সার্ভারে বার্তা সংরক্ষণে সমস্যা হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর চেষ্টা করুন।",
      },
      { status: 500 }
    );
  }
}
