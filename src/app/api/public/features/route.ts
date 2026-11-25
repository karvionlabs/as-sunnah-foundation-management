import { NextResponse } from "next/server";
import { getAllFeatureFlags, getAllSystemSettings } from "@/lib/settings-store";

export const dynamic = "force-dynamic";

/**
 * Public API to fetch active feature flags and public system settings
 * Used by Main Website (Header, Hero, Footer, Modals) for dynamic modules
 */
export async function GET() {
  try {
    const [allFlags, publicSettings] = await Promise.all([
      getAllFeatureFlags(),
      getAllSystemSettings(true), // Only return public settings
    ]);

    // Map flags to simple boolean lookup map for fast UI checks
    const activeModules: Record<string, boolean> = {};
    allFlags.forEach((flag) => {
      activeModules[flag.key] = flag.isEnabled;
    });

    // Map settings to key-value dictionary
    const settingsMap: Record<string, string> = {};
    publicSettings.forEach((s) => {
      settingsMap[s.key] = s.value;
    });

    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      flags: allFlags,
      activeModules,
      settings: settingsMap,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: "ফিচার ফ্ল্যাগ লোড করতে ত্রুটি হয়েছে",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
