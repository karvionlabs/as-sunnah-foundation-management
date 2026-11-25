import { NextResponse } from "next/server";
import {
  getAllNotices,
  getAllArticles,
  getAllGalleryPhotos,
  getAllGalleryVideos,
  getAllKhutbahs,
} from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [notices, articles, galleryPhotos, galleryVideos, khutbahs] = await Promise.all([
      getAllNotices(),
      getAllArticles(),
      getAllGalleryPhotos(),
      getAllGalleryVideos(),
      getAllKhutbahs(),
    ]);

    return NextResponse.json(
      {
        success: true,
        timestamp: new Date().toISOString(),
        notices,
        articles,
        galleryPhotos,
        galleryVideos,
        khutbahs,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        },
      }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to load CMS content" },
      { status: 500 }
    );
  }
}
