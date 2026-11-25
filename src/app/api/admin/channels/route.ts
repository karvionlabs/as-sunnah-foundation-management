import { NextResponse } from "next/server";
import { botGateway, NotificationChannel } from "@/lib/notifications/bot-gateway";

export async function GET() {
  try {
    const rawStatus = botGateway.getChannelStatus();

    const channels = [
      {
        id: "sms",
        name: "SSL Wireless SMS Gateway",
        type: "SMS",
        status: rawStatus.sms.status === "ACTIVE" ? "active" : "disabled",
        enabled: rawStatus.sms.enabled,
        description: rawStatus.sms.description,
        destinationLabel: "মোবাইল নম্বর",
        details: "SSL Wireless Enterprise API সংযুক্ত (সরাসরি সক্রিয়)",
        isBot: false,
      },
      {
        id: "email",
        name: "ইমেইল সার্ভিস (SMTP / Resend)",
        type: "Email",
        status: rawStatus.email.status === "ACTIVE" ? "active" : "disabled",
        enabled: rawStatus.email.enabled,
        description: rawStatus.email.description,
        destinationLabel: "ইমেইল অ্যাড্রেস",
        details: "DKIM/SPF ভেরিফায়েড নোটিফিকেশন ইঞ্জিন সক্রিয়",
        isBot: false,
      },
      {
        id: "whatsapp",
        name: "Meta WhatsApp Cloud API",
        type: "WhatsApp",
        status: rawStatus.whatsapp.status === "ACTIVE" 
          ? "active" 
          : rawStatus.whatsapp.status === "DISABLED" 
          ? "disabled" 
          : "ready_pending_credentials",
        enabled: rawStatus.whatsapp.enabled,
        description: rawStatus.whatsapp.description,
        destinationLabel: "WhatsApp নম্বর",
        details: "মডুলার আর্কিটেকচার ও সার্ভিস সম্পূর্ণ প্রস্তুত। .env ফাইলে টোকেন দিলেই সক্রিয় হয়ে যাবে।",
        isBot: true,
      },
      {
        id: "telegram",
        name: "Telegram Bot API (@AsSunnahAlertsBot)",
        type: "Telegram",
        status: rawStatus.telegram.status === "ACTIVE" 
          ? "active" 
          : rawStatus.telegram.status === "DISABLED" 
          ? "disabled" 
          : "ready_pending_credentials",
        enabled: rawStatus.telegram.enabled,
        description: rawStatus.telegram.description,
        destinationLabel: "Telegram Chat ID",
        details: "বট সার্ভিস ও ব্রডকাস্ট ইন্টারফেস প্রস্তুত। .env ফাইলে Bot Token দিলেই ব্রডকাস্ট চালু হবে।",
        isBot: true,
      },
    ];

    return NextResponse.json({
      success: true,
      channels,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "চ্যানেল স্ট্যাটাস আনতে ত্রুটি হয়েছে" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { channel, enabled } = body;

    if (!channel || typeof enabled !== "boolean") {
      return NextResponse.json({ success: false, error: "সঠিক চ্যানেল ও স্ট্যাটাস দিন" }, { status: 400 });
    }

    botGateway.setChannelEnabled(channel as NotificationChannel, enabled);

    return NextResponse.json({
      success: true,
      message: `${channel.toUpperCase()} চ্যানেল ${enabled ? "সক্রিয়" : "নিষ্ক্রিয়"} করা হয়েছে।`,
      channel,
      enabled,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
