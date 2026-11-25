import { NextResponse } from "next/server";
import { getAllEvents } from "@/lib/events-store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const events = getAllEvents();
    return NextResponse.json(
      {
        success: true,
        timestamp: new Date().toISOString(),
        events,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        },
      }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch events" },
      { status: 500 }
    );
  }
}
