import { cookies } from "next/headers";
import {
  ADMIN_COOKIE_NAME,
  createAdminToken,
  verifyAdminToken,
} from "./admin-token";

export { ADMIN_COOKIE_NAME, createAdminToken, verifyAdminToken };

export async function setAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  const token = await createAdminToken();
  cookieStore.set(ADMIN_COOKIE_NAME, token, {
    path: "/",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24, // 24 hours
  });
}

export async function getIsAdmin(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return false;
  return verifyAdminToken(token);
}

export async function clearAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
}
