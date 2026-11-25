import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE_NAME, verifyAdminToken } from "@/lib/admin-token";
import { getAllSystemSettings, updateSystemSetting } from "@/lib/settings-store";
import { z } from "zod";

const updateSettingSchema = z.object({
  key: z.string().min(1, "সেটিংস কী আবশ্যক"),
  value: z.string(),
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
    const settings = await getAllSystemSettings(false); // all settings
    return NextResponse.json({
      success: true,
      settings,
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
    const validated = updateSettingSchema.parse(body);

    const updated = await updateSystemSetting(validated.key, validated.value, "Admin Console");

    return NextResponse.json({
      success: true,
      message: `সিস্টেম সেটিং '${updated.key}' সফলভাবে সংরক্ষিত হয়েছে।`,
      setting: updated,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "সেটিংস আপডেট ব্যর্থ হয়েছে" },
      { status: 400 }
    );
  }
}
