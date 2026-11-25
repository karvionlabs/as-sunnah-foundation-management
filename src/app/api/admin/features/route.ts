import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE_NAME, verifyAdminToken } from "@/lib/admin-token";
import { getAllFeatureFlags, updateFeatureFlag } from "@/lib/settings-store";
import { z } from "zod";

const updateFlagSchema = z.object({
  key: z.string().min(1, "ফিচার কী আবশ্যক"),
  isEnabled: z.boolean().optional(),
  name: z.string().optional(),
  description: z.string().optional(),
  category: z.string().optional(),
  metadata: z.record(z.unknown()).optional(),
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
    const flags = await getAllFeatureFlags();
    return NextResponse.json({
      success: true,
      flags,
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
    const validated = updateFlagSchema.parse(body);

    const updated = await updateFeatureFlag(validated.key, {
      isEnabled: validated.isEnabled,
      name: validated.name,
      description: validated.description,
      category: validated.category,
      metadata: validated.metadata,
      updatedBy: "Admin Console",
    });

    return NextResponse.json({
      success: true,
      message: `ফিচার ফ্ল্যাগ '${updated.name}' সফলভাবে আপডেট হয়েছে।`,
      flag: updated,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "ফিচার ফ্ল্যাগ আপডেট ব্যর্থ হয়েছে" },
      { status: 400 }
    );
  }
}
