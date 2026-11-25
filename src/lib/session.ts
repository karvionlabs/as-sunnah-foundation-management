import { cookies } from "next/headers";
import {
  TRAINEE_COOKIE_NAME,
  signTraineePayload,
  verifyAndDecodeTraineeToken,
} from "./trainee-token";
import {
  TraineeActivityLog,
  TraineeSessionData,
  INITIAL_TRAINEE_ACTIVITIES,
} from "./trainee-types";

export type { TraineeActivityLog, TraineeSessionData };
export { INITIAL_TRAINEE_ACTIVITIES };

export const DEFAULT_TRAINEE: TraineeSessionData = {
  phone: "01711000001",
  name: "মাওলানা আব্দুর রহমান",
  designation: "খতিব ও পেশ ইমাম",
  mosqueName: "বায়তুল আমান জামে মসজিদ, কুমিল্লা",
  district: "কুমিল্লা",
  totalPoints: 80,
  readKhutbahIds: ["khutbah_1"],
  attendedSessionIds: ["zoom_session_2026"],
  recentActivities: INITIAL_TRAINEE_ACTIVITIES,
  completedBatches: [
    {
      id: "batch_3",
      title: "ইমাম প্রশিক্ষণ ও সমাজসেবা নেতৃত্ব কর্মশালা (ব্যাচ ৩)",
      date: "৫ — ৭ সেপ্টেম্বর ২০২৬",
      certificateCode: "ASF-CERT-2026-0042",
    },
    {
      id: "batch_2",
      title: "দাওয়াত ও সমকালীন চ্যালেঞ্জ কর্মশালা (ব্যাচ ২)",
      date: "১২ — ১৪ জানুয়ারি ২০২৬",
      certificateCode: "ASF-CERT-2026-0018",
    },
  ],
};

export const USER_CUSTOM_TRAINEE: TraineeSessionData = {
  phone: "01884636312",
  name: "মুহাম্মদ আসাদুল্লাহ",
  designation: "খতিব ও সিনিয়র পেশ ইমাম",
  mosqueName: "বায়তুল জান্নাত জামে মসজিদ, ঢাকা",
  district: "ঢাকা",
  totalPoints: 220,
  readKhutbahIds: ["khutbah_1", "khutbah_2"],
  attendedSessionIds: ["sess_1"],
  recentActivities: INITIAL_TRAINEE_ACTIVITIES,
  completedBatches: [
    {
      id: "batch_3",
      title: "দেশব্যাপী ইমাম ও খতিবদের আধুনিক দক্ষতা উন্নয়ন কর্মশালা (ব্যাচ ৩)",
      date: "১৫ — ১৭ অক্টোবর ২০২৬",
      certificateCode: "ASF-CERT-2026-0899",
    },
    {
      id: "batch_2",
      title: "দাওয়াত ও সমকালীন চ্যালেঞ্জ কর্মশালা (ব্যাচ ২)",
      date: "১২ — ১৪ জানুয়ারি ২০২৬",
      certificateCode: "ASF-CERT-2026-0412",
    },
  ],
};

export function getTraineeByPhone(phone: string): TraineeSessionData {
  if (phone === "01884636312") {
    return { ...USER_CUSTOM_TRAINEE, phone };
  }
  return {
    ...DEFAULT_TRAINEE,
    phone,
  };
}

/**
 * Retrieve trainee session from signed HTTP-only cookie.
 * Returns null if no valid authenticated session is present.
 */
export async function getTraineeSession(): Promise<TraineeSessionData | null> {
  const cookieStore = await cookies();
  const sessionVal = cookieStore.get(TRAINEE_COOKIE_NAME)?.value;
  if (!sessionVal) {
    return null;
  }

  const verified = await verifyAndDecodeTraineeToken<any>(sessionVal);
  if (verified && verified.phone) {
    const fullProfile = getTraineeByPhone(verified.phone);
    return {
      ...fullProfile,
      ...verified,
      readKhutbahIds: verified.readKhutbahIds || fullProfile.readKhutbahIds || [],
      attendedSessionIds: verified.attendedSessionIds || fullProfile.attendedSessionIds || [],
      recentActivities: fullProfile.recentActivities || INITIAL_TRAINEE_ACTIVITIES,
      completedBatches: fullProfile.completedBatches || [],
    };
  }

  // Legacy fallback if plain URI encoded JSON
  try {
    const decoded = JSON.parse(decodeURIComponent(sessionVal));
    if (decoded && decoded.phone) {
      const fullProfile = getTraineeByPhone(decoded.phone);
      return {
        ...fullProfile,
        ...decoded,
        recentActivities: fullProfile.recentActivities || INITIAL_TRAINEE_ACTIVITIES,
      };
    }
  } catch {
    // Malformed cookie
  }

  return null;
}

/**
 * Set encrypted / signed HTTP-only session cookie
 * Storing a compact payload guarantees cookie is well under 4KB (RFC 6265 browser limit)
 */
export async function setTraineeSession(data: TraineeSessionData): Promise<void> {
  const cookieStore = await cookies();
  const compactPayload = {
    phone: data.phone,
    name: data.name,
    designation: data.designation,
    district: data.district,
    totalPoints: data.totalPoints,
    readKhutbahIds: data.readKhutbahIds || [],
    attendedSessionIds: data.attendedSessionIds || [],
    role: "trainee",
    iat: Date.now(),
  };
  const dataStr = JSON.stringify(compactPayload);
  const signedCookie = await signTraineePayload(dataStr);

  cookieStore.set(TRAINEE_COOKIE_NAME, signedCookie, {
    path: "/",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });
}

/**
 * Clear session cookie upon logout
 */
export async function clearTraineeSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(TRAINEE_COOKIE_NAME);
}
