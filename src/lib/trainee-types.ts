export interface TraineeActivityLog {
  id: string;
  activityType: string;
  title: string;
  points: number;
  status: "APPROVED" | "PENDING" | "REJECTED";
  date: string;
  photoUrl?: string;
  description?: string;
}

export interface TraineeSessionData {
  phone: string;
  name: string;
  designation: string;
  mosqueName: string;
  district: string;
  totalPoints: number;
  readKhutbahIds?: string[];
  attendedSessionIds?: string[];
  recentActivities?: TraineeActivityLog[];
  completedBatches: {
    id: string;
    title: string;
    date: string;
    certificateCode: string;
  }[];
}

export const INITIAL_TRAINEE_ACTIVITIES: TraineeActivityLog[] = [
  {
    id: "act_1",
    activityType: "CLEANING_CAMPAIGN",
    title: "মসজিদ চত্বর ও নর্দমা পরিচ্ছন্নতা অভিযান",
    points: 20,
    status: "APPROVED",
    date: "২২ নভেম্বর ২০২৬",
    description: "জুমার পর মুসল্লি ও তরুণদের নিয়ে মসজিদ প্রাঙ্গণ পরিচ্ছন্নতা অভিযান সম্পন্ন করা হয়েছে।",
  },
  {
    id: "act_2",
    activityType: "TREE_PLANTATION",
    title: "ফলদ ও ওষধি বৃক্ষরোপণ কর্মসূচি",
    points: 20,
    status: "APPROVED",
    date: "১৮ নভেম্বর ২০২৬",
    description: "মসজিদ প্রাঙ্গণে ও স্থানীয় কবরস্থানে ফলদ ও ওষধি গাছের চারা রোপণ।",
  },
  {
    id: "act_3",
    activityType: "ONLINE_CLASS",
    title: "শায়খ আহমাদুল্লাহর সাথে ভার্চুয়াল মতবিনিময় মিটিং",
    points: 20,
    status: "APPROVED",
    date: "১২ নভেম্বর ২০২৬",
    description: "১-ক্লিক ক্লাসরুমের মাধ্যমে অনলাইন মিটিংয়ে সফল উপস্থিতি নথিভুক্ত।",
  },
  {
    id: "act_4",
    activityType: "KHUTBAH_DELIVERY",
    title: "ডেঙ্গু প্রতিরোধ ও পরিচ্ছন্নতা বিষয়ক জুমার খুতবা পাঠ",
    points: 5,
    status: "APPROVED",
    date: "১৫ নভেম্বর ২০২৬",
    description: "আস-সুন্নাহ ফাউন্ডেশনের প্রস্তুতকৃত সাপ্তাহিক খুতবা অধ্যয়ন ও জুমায় আলোচনা।",
  },
  {
    id: "act_5",
    activityType: "HALAQAH_SESSION",
    title: "যুবকদের নিয়ে সাপ্তাহিক হালাকা ও সিরাত পাঠ",
    points: 15,
    status: "PENDING",
    date: "২৩ নভেম্বর ২০২৬",
    description: "স্থানীয় তরুণদের নিয়ে উন্মুক্ত প্রশ্নোত্তর ও নৈতিক সচেতনতামূলক হালাকা।",
  },
];
