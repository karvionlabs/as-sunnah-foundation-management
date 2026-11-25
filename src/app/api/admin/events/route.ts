import { NextResponse } from "next/server";
import { getAllEvents, saveEvent, getEventBySlug, updateEventCustomQuestions } from "@/lib/events-store";
import { MockEvent, CustomQuestion } from "@/lib/mock-data";
import { z } from "zod";

const customQuestionSchema = z.object({
  id: z.string(),
  question: z.string().trim().min(3, "প্রশ্নের বিবরণ দিন"),
  type: z.enum(["text", "number", "dropdown"]),
  options: z.array(z.string()).optional(),
  required: z.boolean().default(true),
});

const eventSaveSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(5, "ইভেন্টের শিরোনাম কমপক্ষে ৫ অক্ষরের হতে হবে"),
  slug: z.string().trim().min(3, "স্ল্যাগ আবশ্যক"),
  category: z.string().trim().min(2, "ক্যাটাগরি নির্বাচন করুন"),
  bannerImage: z.string().default("/images/imam-training-group.webp"),
  description: z.string().trim().min(10, "ইভেন্টের বিস্তারিত বর্ণনা দিন"),
  curriculum: z.string().trim().default("১. কোর্স কারিকুলাম ও প্রশিক্ষণ মডিউল"),
  targetAudience: z.string().trim().default("সারাদেশের নির্বাচিত ইমাম ও খতিবগণ"),
  requirements: z.string().trim().default("নিয়মিত ইমামতি ও বয়স ২৫-৫০ বছর"),
  seatCapacity: z.number().min(1).default(150),
  applicationStart: z.string().default("২০২৬-১১-০১"),
  applicationEnd: z.string().default("২০২৬-১২-২৫"),
  eventStartDate: z.string().default("২০২৬-১২-২৮"),
  eventEndDate: z.string().default("২০২৬-১২-৩০"),
  venue: z.string().trim().min(3, "ভেন্যুর নাম দিন"),
  isUpcoming: z.boolean().default(true),
  isCompleted: z.boolean().default(false),
  participantCount: z.number().default(0),
  customQuestions: z.array(customQuestionSchema).default([]),
});

export async function GET() {
  try {
    const events = getAllEvents();
    return NextResponse.json({
      success: true,
      events,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Partial update for customQuestions only if slug & customQuestions provided
    if (body.action === "update_questions" && body.slug && Array.isArray(body.customQuestions)) {
      const questionsParsed = z.array(customQuestionSchema).safeParse(body.customQuestions);
      if (!questionsParsed.success) {
        return NextResponse.json(
          { success: false, error: questionsParsed.error.errors[0]?.message || "কাস্টম প্রশ্নের ফরম্যাট সঠিক নয়" },
          { status: 400 }
        );
      }
      const updated = updateEventCustomQuestions(body.slug, questionsParsed.data);
      if (!updated) {
        return NextResponse.json({ success: false, error: "ইভেন্ট পাওয়া যায়নি" }, { status: 404 });
      }
      return NextResponse.json({
        success: true,
        message: "ইভেন্টের কাস্টম প্রশ্নাবলি সফলভাবে সেভ হয়েছে",
        event: updated,
      });
    }

    const parsed = eventSaveSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.errors[0]?.message || "ভুল ইভেন্ট তথ্য" },
        { status: 400 }
      );
    }

    const existing = getEventBySlug(parsed.data.slug);
    const eventData: MockEvent = {
      ...(existing || {}),
      ...parsed.data,
      id: parsed.data.id || existing?.id || `evt_${Date.now()}`,
    };

    saveEvent(eventData);

    return NextResponse.json({
      success: true,
      message: "ইভেন্ট এবং কাস্টম প্রশ্ন সফলভাবে সংরক্ষিত হয়েছে",
      event: eventData,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
