
import { NextResponse } from "next/server";
import { adminFeedActionSchema } from "@/lib/validations";
import { getIsAdmin } from "@/lib/admin-session";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

export interface FeedItem {
  id: string;
  imamName: string;
  district: string;
  mosqueName: string;
  activityType: string;
  points: number;
  description: string;
  photoUrl: string;
  timestamp: string;
  status: "APPROVED" | "PENDING" | "REJECTED";
  rejectionReason?: string;
  likes: number;
}

// In-memory feed items store initialized with rich demo data
let feedStore: FeedItem[] = [
  {
    id: "feed_1",
    imamName: "মাওলানা আব্দুর রহমান",
    district: "কুমিল্লা সদর",
    mosqueName: "বায়তুল আমান জামে মসজিদ",
    activityType: "পরিচ্ছন্নতা অভিযান",
    points: 20,
    description: "জুমার নামাজের পর মুসল্লি ও যুবসমাজকে সাথে নিয়ে মসজিদের আঙিনা ও সংলগ্ন ড্রেন পরিষ্কার অভিযান সম্পন্ন করা হলো।",
    photoUrl: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=1000&q=80",
    timestamp: "১০ মিনিট আগে",
    status: "APPROVED",
    likes: 42,
  },
  {
    id: "feed_2",
    imamName: "মুফতি জহিরুল ইসলাম",
    district: "চট্টগ্রাম",
    mosqueName: "চান্দগাঁও কেন্দ্রীয় জামে মসজিদ",
    activityType: "বৃক্ষরোপণ কর্মসূচি",
    points: 20,
    description: "আস-সুন্নাহ ফাউন্ডেশনের উপহারস্বরূপ পাওয়া ৫০টি ফলজ ও ওষধি গাছের চারা কবরস্থান ও মাদ্রাসা প্রাঙ্গণে রোপণ করা হয়েছে।",
    photoUrl: "/images/tree-plantation-campaign-shaikh-ahmadullah.webp",
    timestamp: "২৫ মিনিট আগে",
    status: "APPROVED",
    likes: 67,
  },
  {
    id: "feed_3",
    imamName: "হাফেজ মাওলানা জাকারিয়া",
    district: "সিলেট সদর",
    mosqueName: "শাহপরাণ জামে মসজিদ",
    activityType: "জুমার খুতবা ও সচেতনতা",
    points: 5,
    description: "ডেঙ্গু প্রতিরোধ ও পরিবেশ পরিচ্ছন্নতায় ইসলামের দিকনির্দেশনা শীর্ষক আস-সুন্নাহর সরবরাহকৃত খুতবা পাঠ ও মুসল্লিদের মাঝে লিফলেট বিতরণ।",
    photoUrl: "/images/mosque-cleanliness-campaign.webp",
    timestamp: "১ ঘণ্টা আগে",
    status: "APPROVED",
    likes: 89,
  },
  {
    id: "feed_4",
    imamName: "মাওলানা রফিকুল ইসলাম",
    district: "বগুড়া",
    mosqueName: "বগুড়া রেলওয়ে জামে মসজিদ",
    activityType: "তরুণদের সাপ্তাহিক হালাকা",
    points: 15,
    description: "এলাকার কলেজ ও বিশ্ববিদ্যালয় পড়ুয়া ৫০ জন তরুণের অংশগ্রহণে সিরাত পাঠ ও আসক্তি মুক্তির সাপ্তাহিক আলোচনা।",
    photoUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1000&q=80",
    timestamp: "২ ঘণ্টা আগে",
    status: "PENDING",
    likes: 19,
  },
  {
    id: "feed_5",
    imamName: "মাওলানা তারেক মনোয়ার",
    district: "ময়মনসিংহ",
    mosqueName: "ময়মনসিংহ জিলা স্কুল জামে মসজিদ",
    activityType: "পরিচ্ছন্নতা অভিযান",
    points: 20,
    description: "মসজিদের অজুখানা ও ড্রেন জীবাণুনাশক ব্লিচিং পাউডার দিয়ে পরিষ্কার করা হয়েছে।",
    photoUrl: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1000&q=80",
    timestamp: "৩ ঘণ্টা আগে",
    status: "PENDING",
    likes: 31,
  },
];

export async function GET() {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) {
    return NextResponse.json(
      { success: false, error: "অননুমোদিত প্রবেশাধিকার। অ্যাডমিন সেশন আবশ্যক (401 Unauthorized)।" },
      { status: 401 }
    );
  }

  return NextResponse.json({
    success: true,
    feed: feedStore,
  });
}

export async function PUT(req: Request) {
  try {
    const isAdmin = await getIsAdmin();
    if (!isAdmin) {
      return NextResponse.json(
        { success: false, error: "অননুমোদিত প্রবেশাধিকার। অ্যাডমিন সেশন আবশ্যক (401 Unauthorized)।" },
        { status: 401 }
      );
    }

    const ip = getClientIp(req);
    const limiter = rateLimit(`admin-feed-${ip}`, { limit: 60, windowMs: 60000 });
    if (!limiter.success) {
      return NextResponse.json(
        { success: false, error: "অতিরিক্ত রিকোয়েস্ট। অনুগ্রহ করে অপেক্ষা করুন।" },
        { status: 429 }
      );
    }

    const body = await req.json();
    const result = adminFeedActionSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error.errors[0]?.message || "ইনপুট ডাটা সঠিক নয়" },
        { status: 400 }
      );
    }

    const { id, action, reason } = result.data;

    feedStore = feedStore.map((item) => {
      if (item.id === id) {
        if (action === "APPROVE") {
          return { ...item, status: "APPROVED", rejectionReason: undefined };
        } else if (action === "REJECT") {
          return {
            ...item,
            status: "REJECTED",
            points: 0,
            rejectionReason: reason || "অপ্রাসঙ্গিক বা অস্পষ্ট ছবি হিসেবে বাতিল করা হয়েছে",
          };
        }
      }
      return item;
    });

    return NextResponse.json({
      success: true,
      message:
        action === "APPROVE"
          ? "কাজের ছবি অনুমোদিত এবং পয়েন্ট বহাল করা হয়েছে"
          : "অপ্রাসঙ্গিক ছবি বাতিল করা হয়েছে ও পয়েন্ট প্রত্যাহার করা হয়েছে",
      feed: feedStore,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
