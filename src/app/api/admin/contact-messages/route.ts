import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE_NAME, verifyAdminToken } from "@/lib/admin-token";
import { getContactMessages, updateContactMessageStatus } from "@/lib/contact-store";
import { z } from "zod";

const updateStatusSchema = z.object({
  id: z.string().min(1, "আইডি আবশ্যক"),
  status: z.enum(["UNREAD", "READ", "RESOLVED", "ARCHIVED"]),
});

async function checkAdminAuth(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return false;
  return verifyAdminToken(token);
}

export async function GET() {
  const isAuthorized = await checkAdminAuth();
  if (!isAuthorized) {
    return NextResponse.json(
      { success: false, error: "অননুমোদিত প্রবেশাধিকার। অ্যাডমিন লগইন আবশ্যক।" },
      { status: 401 }
    );
  }

  try {
    const messages = await getContactMessages();
    const unreadCount = messages.filter((m) => m.status === "UNREAD").length;

    return NextResponse.json({
      success: true,
      messages,
      unreadCount,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const isAuthorized = await checkAdminAuth();
  if (!isAuthorized) {
    return NextResponse.json(
      { success: false, error: "অননুমোদিত প্রবেশাধিকার। অ্যাডমিন লগইন আবশ্যক।" },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const result = updateStatusSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error.errors[0]?.message || "ভুল ডাটা পাঠানো হয়েছে" },
        { status: 400 }
      );
    }

    const { id, status } = result.data;
    await updateContactMessageStatus(id, status);

    return NextResponse.json({
      success: true,
      message: "বার্তার স্ট্যাটাস সফলভাবে আপডেট হয়েছে",
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
