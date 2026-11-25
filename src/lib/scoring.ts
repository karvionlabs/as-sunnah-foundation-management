import { ActivityType } from "@prisma/client";

export const ACTIVITY_POINTS: Record<ActivityType, number> = {
  KHUTBAH_DELIVERY: 5,
  CLEANING_CAMPAIGN: 20,
  TREE_PLANTATION: 20,
  ONLINE_CLASS: 20,
  HALAQAH_SESSION: 15,
  OTHER_COMMUNITY_WORK: 10,
};

export const ACTIVITY_LABELS_BN: Record<ActivityType, string> = {
  KHUTBAH_DELIVERY: "জুমার বিষয়ভিত্তিক খুতবা প্রদান",
  CLEANING_CAMPAIGN: "মসজিদ ও এলাকা পরিচ্ছন্নতা অভিযান",
  TREE_PLANTATION: "বৃক্ষরোপণ কর্মসূচি",
  ONLINE_CLASS: "অনলাইন স্কিল সেশন উপস্থিতি",
  HALAQAH_SESSION: "দাওয়াতুস সুন্নাহ হালাকা পরিচালনা",
  OTHER_COMMUNITY_WORK: "সামাজিক ও দাওয়াহ কল্যাণমূলক কাজ",
};

/**
 * Returns points allocated for an activity type
 */
export function getPointsForActivity(type: ActivityType): number {
  return ACTIVITY_POINTS[type] ?? 10;
}
