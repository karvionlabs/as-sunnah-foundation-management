import { getIsAdmin } from "@/lib/admin-session";

export async function isAuthorizedSchedule(req: Request): Promise<boolean> {
  const authHeader = req.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET || "as_sunnah_cron_secret_2026";

  // 1. Check Bearer token from Vercel Schedules
  if (authHeader === `Bearer ${cronSecret}`) {
    return true;
  }

  // 2. Check active Admin session
  const isAdmin = await getIsAdmin();
  if (isAdmin) {
    return true;
  }

  // 3. In development mode, allow test calls from localhost
  if (process.env.NODE_ENV !== "production") {
    return true;
  }

  return false;
}
