import { NextResponse } from "next/server";
import { getTraineeSession } from "@/lib/session";

export async function GET(req: Request) {
  try {
    const session = await getTraineeSession();
    if (!session) {
      return NextResponse.json(
        { success: false, error: "অননুমোদিত সেশন। অনুগ্রহ করে লগইন করুন।" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const requestedCode = searchParams.get("code");

    const batch = session.completedBatches?.find(
      (b) => !requestedCode || b.certificateCode === requestedCode
    );

    // IDOR protection check:
    if (requestedCode && (!batch || batch.certificateCode !== requestedCode)) {
      return NextResponse.json(
        {
          success: false,
          error: "অনধিকার প্রবেশাধিকার নিষিদ্ধ (403 Forbidden)। এই সনদপত্রটি আপনার একাউন্টের সাথে সংশ্লিষ্ট নয়।",
        },
        { status: 403 }
      );
    }

    const targetBatch = batch || session.completedBatches?.[0];

    return NextResponse.json({
      success: true,
      certificate: {
        code: targetBatch?.certificateCode || "ASF-CERT-2026-0899",
        traineeName: session.name,
        phone: session.phone,
        courseTitle: targetBatch?.title || "দেশব্যাপী ইমাম ও খতিবদের আধুনিক দক্ষতা উন্নয়ন কর্মশালা",
        issueDate: targetBatch?.date || "১৫ — ১৭ অক্টোবর ২০২৬",
        venue: "আস-সুন্নাহ মিলনায়তন, ঢাকা",
        signatory: "শায়খ আহমাদুল্লাহ",
        designation: "চেয়ারম্যান, আস-সুন্নাহ ফাউন্ডেশন",
      },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
