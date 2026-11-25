"use client";

import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import {
  Play,
  ArrowRight,
  Quote,
  FileText,
  CheckCircle2,
  Clock,
  Download,
  Share2,
  Sparkles,
  Check,
  Star,
  MapPin,
  Building2,
  Award,
  BookOpen,
  MessageSquareQuote,
  ShieldCheck,
  Search,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  localizeArticleTitle,
  localizeArticleExcerpt,
  localizeArticleAuthor,
  localizeDateText,
  toBengaliNumber,
  toEnglishNumber,
} from "@/lib/utils";

interface ArticleDetail {
  id: string;
  title: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  videoUrl?: string;
  hadithQuote: {
    arabic: string;
    translation: string;
    source: string;
  };
  introText: string;
  sections: {
    heading: string;
    paragraphs: string[];
    actionPoints?: string[];
  }[];
  conclusion: string;
}

export default function BlogPage() {
  const { t, lang } = useLanguage();
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("articles");
  const [searchQuery, setSearchQuery] = useState("");
  const [dbArticles, setDbArticles] = useState<any[]>([]);

  useEffect(() => {
    let isMounted = true;
    fetch("/api/public/cms", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (isMounted && data.success && Array.isArray(data.articles) && data.articles.length > 0) {
          setDbArticles(
            data.articles.map((a: any) => ({
              id: a.id,
              title: a.title,
              author: a.author,
              authorRole: a.authorRole || "আস-সুন্নাহ ফাউন্ডেশন",
              date: a.publishDate || "১৫ নভেম্বর ২০২৬",
              readTime: `${a.readTimeMinutes || 5} মিনিট পাঠ`,
              excerpt: a.excerpt,
              image: a.imageUrl || "/images/mosque-social-role-seminar.webp",
            }))
          );
        }
      })
      .catch((err) => console.warn("Blog CMS load fallback:", err));
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get("tab");
      if (tabParam && ["articles", "testimonials", "reports"].includes(tabParam)) {
        setActiveTab(tabParam);
      }
    }
  }, []);

  const articles = [
    {
      id: "art_1",
      title: t(
        "সমকালীন সমাজে মসজিদের সামাজিক ভূমিকা ও ইমামদের নাগরিক দায়িত্ব",
        "The Social Role of Mosques & Civic Responsibilities of Imams in Contemporary Society"
      ),
      author: t("শায়খ আহমাদুল্লাহ", "Shaikh Ahmadullah"),
      authorRole: t("চেয়ারম্যান, আস-সুন্নাহ ফাউন্ডেশন", "Chairman, As-Sunnah Foundation"),
      date: t("১৫ নভেম্বর ২০২৬", "November 15, 2026"),
      readTime: t("৫ মিনিট পাঠ", "5 min read"),
      excerpt: t(
        "মসজিদ কেবল ৫ ওয়াক্ত নামাজের স্থান নয়, বরং রাসুলুল্লাহ (সা.)-এর যুগে এটি ছিল সমাজ বিনির্মাণ, পরামর্শ সভা ও আর্তমানবতার সেবাকেন্দ্র। সমকালীন প্রেক্ষাপটে ইমামদের এই ভূমিকা পুনঃপ্রতিষ্ঠা করা জরুরি।",
        "The mosque is not merely a place for 5 daily prayers; in the prophetic era, it was a center of community building, consultation, and humanitarian welfare. Reviving this role is essential today."
      ),
      image: "/images/mosque-social-role-seminar.webp",
    },
    {
      id: "art_2",
      title: t(
        "জুমার খুতবায় ডেঙ্গু প্রতিরোধ ও সামাজিক পরিচ্ছন্নতার গুরুত্ব তুলে ধরা",
        "Highlighting Dengue Prevention & Sanitation in Friday Khutbahs"
      ),
      author: t("মুফতি সাইফুল ইসলাম", "Mufti Saiful Islam"),
      authorRole: t("সিনিয়র প্রশিক্ষক ও খুতবা নিরীক্ষক", "Senior Instructor & Khutbah Reviewer"),
      date: t("১২ নভেম্বর ২০২৬", "November 12, 2026"),
      readTime: t("৪ মিনিট পাঠ", "4 min read"),
      excerpt: t(
        "পরিচ্ছন্নতা ঈমানের অঙ্গ—এই মূলনীতিকে বাস্তবায়নে সম্মানিত ইমামগণ কীভাবে খুতবাকে সামাজিক আন্দোলনে রূপান্তর করতে পারেন তার বাস্তব দিকনির্দেশনা।",
        "Practical guidance on how revered Imams can turn Friday sermons into grassroots social reformation campaigns to institutionalize hygiene and public health."
      ),
      image: "/images/dengue-prevention-cleanliness-seminar.webp",
    },
  ];

  const getFullArticle = (id: string): ArticleDetail | null => {
    if (id === "art_1") {
      return {
        id: "art_1",
        title: t(
          "সমকালীন সমাজে মসজিদের সামাজিক ভূমিকা ও ইমামদের নাগরিক দায়িত্ব",
          "The Social Role of Mosques & Civic Responsibilities of Imams in Contemporary Society"
        ),
        author: t("শায়খ আহমাদুল্লাহ", "Shaikh Ahmadullah"),
        authorRole: t("চেয়ারম্যান, আস-সুন্নাহ ফাউন্ডেশন", "Chairman, As-Sunnah Foundation"),
        date: t("১৫ নভেম্বর ২০২৬", "November 15, 2026"),
        readTime: t("৫ মিনিট পাঠ", "5 min read"),
        excerpt: t(
          "মসজিদ কেবল ৫ ওয়াক্ত নামাজের স্থান নয়, বরং রাসুলুল্লাহ (সা.)-এর যুগে এটি ছিল সমাজ বিনির্মাণ ও মানবতার সেবাকেন্দ্র।",
          "The mosque is not merely a place for 5 daily prayers, but the prophetic epicenter of social reformation."
        ),
        image: "/images/mosque-social-role-seminar.webp",
        videoUrl: "https://www.youtube.com/watch?v=l9LqHKr_ZZg",
        hadithQuote: {
          arabic: "كُلُّكُمْ رَاعٍ، وَكُلُّكُمْ مَسْئُولٌ عَنْ رَعِيَّتِهِ",
          translation: t(
            "তোমাদের প্রত্যেকেই দায়িত্বশীল এবং প্রত্যেকেই নিজ অধীনস্থদের কল্যাণ ও নিরাপত্তা সম্পর্কে জিজ্ঞাসিত হবে।",
            "Every one of you is a shepherd and is responsible for his flock."
          ),
          source: t("সহিহ বুখারি: ৭১৩৮", "Sahih Bukhari: 7138"),
        },
        introText: t(
          "রাসুলুল্লাহ (সা.) মদিনায় হিজরতের পর সর্বপ্রথম যে ঐতিহাসিক পদক্ষেপ নিয়েছিলেন, তা হলো মসজিদে নববী প্রতিষ্ঠা। তিনি মসজিদকে এমনভাবে সাজিয়েছিলেন যে এটি ছিল ইসলামী রাষ্ট্রের প্রশাসনিক দফতর, পরামর্শ সভা (মজলিশে শুরা), নিঃস্ব জ্ঞানান্বেষীদের আশ্রয়স্থল (আসহাবুছ সুফফাহ) এবং যুদ্ধাহতদের চিকিৎসার জরুরি ক্যাম্প। কিন্তু কালের পরিক্রমায় আজ আমরা মসজিদকে কেবল নির্দিষ্ট কিছু আনুষ্ঠানিক ইবাদতের গণ্ডিতে সীমাবদ্ধ করে ফেলেছি।",
          "Upon his migration to Madinah, the first historic milestone established by Prophet Muhammad (pbuh) was the Prophetic Mosque (Masjid an-Nabawi). It functioned not just for prayers, but as the administrative hub of society, consultative assembly, shelter for scholars (Ahl al-Suffah), and clinic for the wounded."
        ),
        sections: [
          {
            heading: t(
              "১. ইমাম শুধু নামাজের ইমাম নন, সমাজের অভিভাবক",
              "1. The Imam as a Community Guardian, Beyond Ritual Prayers"
            ),
            paragraphs: [
              t(
                "একজন ইমামের প্রভাব সমাজে যেকোনো রাজনৈতিক বা প্রশাসনিক ব্যক্তির চেয়েও গভীর। প্রতিদিন পাঁচবার মুসল্লিরা তাঁর পেছনে দাঁড়ান, প্রতি জুমায় গভীর শ্রদ্ধায় তাঁর কথা শোনেন। ইমামের এই মর্যাদা কেবল মেহরাবে দাঁড়িয়ে কিরাত পড়ার মধ্যে সীমিত রাখা যাবে না। এলাকার বিধবা, এতিম ও ঋণগ্রস্তদের খোঁজখবর নেওয়া, পারিবারিক বিরোধ ও কলহ সালিসের মাধ্যমে মিটিয়ে দেওয়া ইমামের মৌলিক দ্বীনি দায়িত্ব।",
                "An Imam holds deeper ethical influence in community fabric than political leaders. Congregants assemble five times daily behind him and listen intently to Friday sermons. This authority must extend to arbitrating family disputes and looking after local orphans, widows, and vulnerable neighbors."
              ),
            ],
            actionPoints: [
              t(
                "মসজিদে একটি উন্মুক্ত 'পরামর্শ বক্স' বা 'পারিবারিক সহায়তা ডেস্ক' স্থাপন করা যেখানে মানুষ ব্যক্তিগত সমস্যা খুলে বলতে পারে।",
                "Install a confidential consultation desk or suggestion box in the mosque for counseling and family arbitration."
              ),
              t(
                "এলাকার যুবসমাজকে একত্রিত করে মসজিদভিত্তিক যুব পরিষদ ও ক্রীড়া/সমাজসেবামূলক দল গঠন করা।",
                "Establish a mosque youth council engaging young worshippers in volunteerism, sports, and educational circles."
              ),
            ],
          },
          {
            heading: t(
              "২. নাগরিক সচেতনতা ও নৈতিক জাগরণ",
              "2. Civic Responsibility and Moral Awakening"
            ),
            paragraphs: [
              t(
                "রাস্তাঘাটে ময়লা না ফেলা, ট্রাফিক আইন মেনে চলা, সরকারি সম্পদ রক্ষা করা, ওজনে কম না দেওয়া এবং খাদ্যে ভেজাল না মেশানো—এগুলো যে নিছক আইন নয়, বরং খাঁটি ঈমানের অবিচ্ছেদ্য অংশ, তা মিম্বর থেকে জোরালো কণ্ঠে তুলে ধরতে হবে। যে সমাজ পরিচ্ছন্ন ও দুর্নীতিমুক্ত নয়, সেখানে শুধু জিকির-আজকার দিয়ে সার্বিক কল্যাণ আসতে পারে না।",
                "Adhering to civic rules, preserving public property, refraining from food adulteration, and keeping roadways clean are essential tenets of genuine Iman, which must be championed from the pulpit."
              ),
            ],
            actionPoints: [
              t(
                "প্রতি মাসের অন্তত দুটি জুমার খুতবা নৈতিকতা, নাগরিক দায়িত্ব ও প্রতিবেশীর অধিকারের ওপর নির্দিষ্ট রাখা।",
                "Dedicate at least two Friday sermons every month specifically to civic duties and neighbors' rights."
              ),
              t(
                "মসজিদের দান বাক্স থেকে নির্দিষ্ট অংশ এলাকার অসহায় রোগীদের ওষুধ ও ছাত্রদের পড়ার খরচে বরাদ্দ রাখা।",
                "Allocate a transparent share of mosque charity funds for neighborhood healthcare and poor students."
              ),
            ],
          },
          {
            heading: t(
              "৩. দুর্যোগে মসজিদকে লোকাল ইমার্জেন্সি রিলিফ সেন্টার বানানো",
              "3. Transforming Mosques into Emergency Relief Hubs in Disasters"
            ),
            paragraphs: [
              t(
                "বন্যা, মহামারী বা অগ্নিকাণ্ডের সময় সরকারি সহায়তার অপেক্ষা না করে মসজিদকে প্রথম আশ্রয়কেন্দ্র হিসেবে খুলে দিতে হবে। আস-সুন্নাহ ফাউন্ডেশন সারা দেশে প্রশিক্ষণপ্রাপ্ত ইমামদের এমনভাবে গড়ে তুলছে যেন তারা যেকোনো জাতীয় দুর্যোগে ত্রাণ বিতরণ ও উদ্ধারকাজের স্থানীয় সেনাপতি হতে পারেন।",
                "During floods and fires, mosques should serve as immediate shelters and food distribution hubs, guided by trained Imams acting as grassroots humanitarian commanders."
              ),
            ],
          },
        ],
        conclusion: t(
          "আস-সুন্নাহ ফাউন্ডেশনের লক্ষ্য হলো সারা দেশের ৩ লক্ষাধিক মসজিদকে কেবল ইবাদতখানা নয়, বরং আলোকিত সমাজ গড়ার এক একটি সামাজিক বিপ্লবের দুর্গে পরিণত করা। ইমাম সাহেবরা যেদিন মাঠের দায়িত্ব বুঝে নেবেন, সেদিন এই দেশ সুন্দর হবে ইনশাআল্লাহ।",
          "As-Sunnah Foundation's vision is to empower 300,000+ mosques across Bangladesh to become luminous centers of community reformation."
        ),
      };
    }

    if (id === "art_2") {
      return {
        id: "art_2",
        title: t(
          "জুমার খুতবায় ডেঙ্গু প্রতিরোধ ও সামাজিক পরিচ্ছন্নতার গুরুত্ব তুলে ধরা",
          "Highlighting Dengue Prevention & Sanitation in Friday Khutbahs"
        ),
        author: t("মুফতি সাইফুল ইসলাম", "Mufti Saiful Islam"),
        authorRole: t("সিনিয়র প্রশিক্ষক ও খুতবা নিরীক্ষক", "Senior Instructor & Khutbah Reviewer"),
        date: t("১২ নভেম্বর ২০২৬", "November 12, 2026"),
        readTime: t("৪ মিনিট পাঠ", "4 min read"),
        excerpt: t(
          "পরিচ্ছন্নতা ঈমানের অঙ্গ—এই মূলনীতিকে বাস্তবায়নে সম্মানিত ইমামগণ কীভাবে খুতবাকে সামাজিক আন্দোলনে রূপান্তর করবেন।",
          "Transforming Friday sermons into actionable public health campaigns to eradicate dengue breeding spots."
        ),
        image: "/images/dengue-prevention-cleanliness-seminar.webp",
        hadithQuote: {
          arabic: "لاَ ضَرَرَ وَلاَ ضِرَارَ",
          translation: t(
            "ইসলামে নিজের ক্ষতি করা হারাম এবং অপরের ক্ষতি সাধন করাও সম্পূর্ণ নিষিদ্ধ।",
            "There should be neither harming nor reciprocating harm."
          ),
          source: t("সুনানে ইবনে মাজাহ: ২৩৪০", "Sunan Ibn Majah: 2340"),
        },
        introText: t(
          "প্রতি বছর বর্ষা মৌসুমে ডেঙ্গুর প্রকোপে আমাদের দেশে হাজারো নিরীহ মানুষ ও নিষ্পাপ শিশু মৃত্যুর কোলে ঢলে পড়ে। অথচ ইসলামি শরীয়তের দৃষ্টিতে এই মৃত্যুর অন্যতম কারণ হলো মানবীয় অবহেলা। বাড়ির ছাদ, ফুলের টব, টায়ার কিংবা ডাবের খোসায় জমে থাকা পানিতে এডিস মশার জন্ম হয়। কারও অবহেলায় জমা পানিতে মশা জন্মে যদি একজন প্রতিবেশীও ডেঙ্গুতে আক্রান্ত হয়, তবে ফিকহের দৃষ্টিতে সেই অবহেলাকারী ব্যক্তি অন্যের ক্ষতির জন্য পরকালে দায়ী থাকবে।",
          "Every rainy season, thousands suffer from dengue due to human carelessness. Standing water in rooftops, flowerpots, and discarded containers breed Aedes mosquitoes. Under Islamic jurisprudence, neglecting stagnant water that causes harm to neighbors violates the core prophetic mandate."
        ),
        sections: [
          {
            heading: t(
              "১. জুমার খুতবাকে কার্যকর করতে ইমামদের ৫-দফা কর্মপরিকল্পনা",
              "1. 5-Point Action Blueprint for Imams in Friday Khutbahs"
            ),
            paragraphs: [
              t(
                "খুতবায় কেবল হাদিসের বাক্য পাঠ করে শেষ করলে হবে না; মুসল্লিদের চোখের সামনে বর্তমান বাস্তবতা ও তাদের ব্যক্তিগত করণীয় স্পষ্ট করতে হবে। ইমামদের এই ৫টি সুনির্দিষ্ট পদক্ষেপ গ্রহণ করার আহ্বান জানানো হচ্ছে:",
                "Friday sermons must bridge classical texts with real-world preventive habits through these five decisive steps:"
              ),
            ],
            actionPoints: [
              t(
                "নামাজের পূর্বে ৫ মিনিট সচিত্র আলোচনা: এডিস মশার লার্ভা কোথায় জন্মায় এবং কীভাবে মাত্র ৫ মিনিটে নিজের ঘর ও ছাদ পরীক্ষা করা যায় তা সহজ ভাষায় বুঝিয়ে বলা।",
                "5-minute pre-prayer briefing: Demonstrating how Aedes larvae breed in clean stagnant water and how to inspect rooftops in 5 minutes."
              ),
              t(
                "জুমার পর ইমামের নেতৃত্বে পরিচ্ছন্নতা অভিযান: বয়ান শেষে ইমাম নিজে দস্তানা (গ্লাভস) ও ঝাড়ু হাতে মসজিদের চত্বর, নালা ও আঙিনা পরিষ্কারের নেতৃত্ব দেবেন। ইমামকে কাজ করতে দেখলে মুসল্লিরাও নামতে বাধ্য হবেন।",
                "Post-prayer cleanliness drive led by the Imam: The Imam leads congregants with gloves and brooms to clear mosque premises and nearby drains."
              ),
              t(
                "মসজিদ পরিচ্ছন্নতা টিম গঠন: মসজিদের সক্রিয় যুবকদের নিয়ে ১০-১৫ জনের একটি স্থায়ী 'পরিচ্ছন্নতা স্কোয়াড' গঠন করা যারা প্রতি শনিবার পাড়া-মহল্লা পরিদর্শন করবে।",
                "Formation of a Mosque Sanitation Squad: Organizing a youth volunteer team of 10-15 members to inspect neighborhood gutters and alleys every weekend."
              ),
              t(
                "ফুলের টব ও ছাদের পানি ফেলার শপথ: উপস্থিত সকল মুসল্লিকে হাত তুলে শপথ করানো যে আজই বাসায় ফিরে তারা নিজ নিজ ছাদ ও বারান্দার জমানো পানি উল্টে ফেলে দেবেন।",
                "Community Pledge: Asking worshippers to inspect and drain all flowerpots, trays, and buckets at their homes immediately after prayer."
              ),
              t(
                "আস-সুন্নাহ সচেতনতামূলক লিফলেট বিতরণ: নামাজ শেষে মসজিদের গেটে মুসল্লিদের হাতে ডেঙ্গু প্রতিরোধের রঙিন লিফলেট তুলে দেওয়া।",
                "Distributing As-Sunnah Dengue Prevention Leaflets at mosque exits as educational takeaway material."
              ),
            ],
          },
          {
            heading: t(
              "২. রাস্তা থেকে কষ্টদায়ক বস্তু সরানো ঈমানের দাবি",
              "2. Removing Harmful Objects as a Cardinal Sign of Faith"
            ),
            paragraphs: [
              t(
                "সহিহ মুসলিমের বিখ্যাত হাদিসে রাসুলুল্লাহ (সা.) বলেছেন, ঈমানের সর্বনিম্ন শাখা হলো রাস্তা থেকে কষ্টদায়ক বস্তু অপসারণ করা। অর্থাৎ ড্রেন বন্ধ হয়ে যে দুর্গন্ধ ছড়ায় কিংবা যে পাত্রে মশা জন্মায়, তা পরিষ্কার করা কোনো তুচ্ছ কাজ নয়, বরং সরাসরি জান্নাত লাভের উসিলা ও অন্যতম সেরা সাদাকাহ।",
                "In Sahih Muslim, the Prophet (pbuh) taught that the essential branch of faith is removing harmful objects from pathways. Unclogging drainage and eliminating mosquito containers is verified continuous charity (Sadaqah)."
              ),
            ],
          },
        ],
        conclusion: t(
          "সম্মানিত ইমামগণ যদি কেবল মসজিদের মিম্বর থেকে প্রতি জুমায় এই বার্তাটি পৌঁছে দেন এবং নিজেরা অগ্রণী হয়ে কাজ করেন, তবে কোনো এলাকার মানুষকে ডেঙ্গুতে অকালে প্রাণ হারাতে হবে না। এটিই সুন্নাহর বাস্তবায়ন।",
          "If our respected Khatibs champion this message from every minbar with proactive leadership, countless lives will be saved. This is the practical embodiment of the Sunnah."
        ),
      };
    }

    return null;
  };

  const activeArticle = selectedArticleId ? getFullArticle(selectedArticleId) : null;

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const activeArticleList =
    dbArticles.length > 0
      ? dbArticles.map((a) => ({
          ...a,
          title: localizeArticleTitle(a.title, lang),
          author: localizeArticleAuthor(a.author, lang),
          excerpt: localizeArticleExcerpt(a.excerpt, lang),
          date: localizeDateText(a.date, lang),
          readTime:
            lang === "en"
              ? `${toEnglishNumber(a.readTimeMinutes || 5)} min read`
              : `${toBengaliNumber(a.readTimeMinutes || 5)} মিনিট পাঠ`,
        }))
      : articles;

  const filteredArticles = activeArticleList.filter((art) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      art.title.toLowerCase().includes(q) ||
      art.author.toLowerCase().includes(q) ||
      art.excerpt.toLowerCase().includes(q) ||
      art.authorRole.toLowerCase().includes(q)
    );
  });

  const testimonials = [
    {
      id: "test_1",
      name: t("মাওলানা আব্দুর রহমান", "Mawlana Abdur Rahman"),
      role: t("খতিব, বায়তুল আমান জামে মসজিদ", "Khatib, Baytul Aman Jame Mosque"),
      location: t("কুমিল্লা", "Cumilla"),
      batch: t("ইমাম প্রশিক্ষণ ব্যাচ ৩", "Imam Training Batch 3"),
      impactTag: t("মসজিদ চত্বর ও ড্রেন পরিচ্ছন্নতা অভিযান", "Mosque Drainage & Cleanliness Drive"),
      initials: lang === "bn" ? "আ" : "AR",
      rating: 5,
      feedback: t(
        "আস-সুন্নাহ ফাউন্ডেশনের ৩ দিনের আবাসিক প্রশিক্ষণ আমার খুতবা ও সামাজিক দৃষ্টিভঙ্গি সম্পূর্ণ বদলে দিয়েছে। প্রশিক্ষণ শেষে প্রতি জুমায় ডেঙ্গু ও পরিচ্ছন্নতা বিষয়ক বয়ানের পর মুসল্লিদের নিয়ে ড্রেন ও চত্বর পরিষ্কার করার আনন্দ ভাষায় প্রকাশ করার মতো নয়।",
        "The 3-day residential training completely transformed my sermon delivery and social outlook. Cleaning local drainage and courtyards with congregants after Friday prayers brings indescribable fulfillment."
      ),
    },
    {
      id: "test_2",
      name: t("মুফতি মাহমুদুল হাসান", "Mufti Mahmudul Hasan"),
      role: t("পেশ ইমাম, মিঠাপুকুর জামে মসজিদ", "Pesh Imam, Mithapukur Jame Mosque"),
      location: t("রংপুর", "Rangpur"),
      batch: t("ইমাম প্রশিক্ষণ ব্যাচ ৩", "Imam Training Batch 3"),
      impactTag: t("বৃক্ষরোপণ কর্মসূচি ও ডিজিটাল খুতবা পোর্টাল", "Tree Plantation & Digital Sermon Portal"),
      initials: lang === "bn" ? "মু" : "MH",
      rating: 5,
      feedback: t(
        "পাসওয়ার্ডহীন ডিজিটাল ট্রেইনি পোর্টাল থেকে নিয়মিত খুতবার সারসংক্ষেপ ডাউনলোড করতে পারি। শায়খের পরামর্শ অনুযায়ী বৃক্ষরোপণ কর্মসূচি পরিচালনা করে আমাদের মসজিদ এখন এলাকার একটি অনুকরণীয় মডেল।",
        "I regularly access sermon outlines via the passwordless Trainee Portal. Implementing the tree plantation drives has turned our mosque into a role-model community hub in our region."
      ),
    },
    {
      id: "test_3",
      name: t("মাওলানা জাকারিয়া হোসাইন", "Mawlana Zakaria Hossain"),
      role: t("শিক্ষক ও মুহাদ্দিস, জামিয়া আরাবিয়া", "Teacher & Scholar, Jamia Arabia"),
      location: t("সিলেট", "Sylhet"),
      batch: t("মাদরাসা পরিচালনা সেমিনার", "Madrasa Governance Seminar"),
      impactTag: t("আধুনিক প্রশাসনিক শৃঙ্খলা ও মনস্তাত্ত্বিক যত্ন", "Administrative Discipline & Student Care"),
      initials: lang === "bn" ? "জা" : "ZH",
      rating: 5,
      feedback: t(
        "মাদরাসার আধুনিক প্রশাসনিক শৃঙ্খলা, হিসাবরক্ষণ ও শিক্ষার্থীদের মনস্তাত্ত্বিক যত্ন বিষয়ে এমন বাস্তবধর্মী কর্মশালা বাংলাদেশে অনন্য।",
        "Such a practical and disciplined workshop covering modern administration, accounts, and student psychological well-being is unprecedented in Bangladesh."
      ),
    },
  ];

  const eventReports = [
    {
      id: "rep_1",
      title: t(
        "ইমাম প্রশিক্ষণ ব্যাচ ৩ এর সফল সমাপ্তি: ১২০ জন ইমামের মাঝে সনদ বিতরণ",
        "Successful Completion of Imam Training Batch 3: 120 Imams Certified"
      ),
      date: t("০৭ সেপ্টেম্বর ২০২৬", "September 07, 2026"),
      summary: t(
        "আস-সুন্নাহ মিলনায়তনে ৩ দিনব্যাপী নিবিড় আবাসিক প্রশিক্ষণ শেষে সারা দেশের ৬৪ জেলা থেকে আগত ১২০ জন ইমামকে সনদপত্র ও দিকনির্দেশনা প্রদান করেন শায়খ আহমাদুল্লাহ।",
        "Shaikh Ahmadullah conferred completion certificates and strategic guidance to 120 selected Imams from 64 districts at the conclusion of the 3-day residential workshop."
      ),
    },
    {
      id: "rep_2",
      title: t(
        "মাদরাসা পরিচালনা ও প্রাতিষ্ঠানিক সুশাসন সেমিনার ২০২৬",
        "Madrasa Governance & Institutional Discipline Seminar 2026"
      ),
      date: t("২৮ আগস্ট ২০২৬", "August 28, 2026"),
      summary: t(
        "কওমি ও আলিয়া মাদরাসার ২০০ জন মুহতামিম ও শিক্ষাসচিবের উপস্থিতিতে আধুনিক বাজেট প্রণয়ন, স্বচ্ছতা ও শিক্ষক মূল্যায়নের রূপরেখা উপস্থাপিত হয়।",
        "Financial budgeting, transparent bookkeeping, and faculty evaluation guidelines were presented to 200 madrasa principals and academic heads."
      ),
    },
  ];

  return (
    <div className="py-14 bg-stone-50 min-h-screen">
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 space-y-10">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <Badge className="bg-emerald-100 text-emerald-900 border-emerald-300 text-xs px-3.5 py-1 font-semibold">
            {t("জ্ঞানের আলোকবর্তিকা ও মতবিনিময়", "Articles & Insights")}
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            {t("ব্লগ, প্রবন্ধ ও মাঠপর্যায়ের অভিজ্ঞতা", "Blog, Articles & Field Insights")}
          </h1>
          <p className="text-xs sm:text-sm text-stone-600">
            {t(
              "ইসলামী দাওয়াহ, সমাজসেবা, মসজিদ সংস্কার ও সফল প্রশিক্ষণার্থীদের মাঠপর্যায়ের অভিজ্ঞতা",
              "Reflections on Islamic Dawah, social reform, mosque revitalization, and trainee achievements"
            )}
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
            <TabsList className="bg-white border border-stone-200/90 p-1 sm:p-1.5 rounded-2xl shadow-xs gap-1 inline-flex h-auto max-w-full overflow-x-auto">
              <TabsTrigger
                value="articles"
                className="text-xs sm:text-sm px-3 sm:px-5 py-2 sm:py-2.5 font-bold gap-1.5 sm:gap-2 rounded-xl data-[state=active]:bg-emerald-800 data-[state=active]:text-white transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <BookOpen className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>
                  <span className="hidden sm:inline">{lang === "bn" ? "শিক্ষামূলক " : "Educational "}</span>
                  <span>{lang === "bn" ? "প্রবন্ধ" : "Articles"}</span>
                </span>
              </TabsTrigger>
              <TabsTrigger
                value="testimonials"
                className="text-xs sm:text-sm px-3 sm:px-5 py-2 sm:py-2.5 font-bold gap-1.5 sm:gap-2 rounded-xl data-[state=active]:bg-emerald-800 data-[state=active]:text-white transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <MessageSquareQuote className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>
                  <span className="hidden sm:inline">{lang === "bn" ? "প্রশিক্ষণার্থীদের " : "Trainee "}</span>
                  <span>{lang === "bn" ? "অভিমত ও অভিজ্ঞতা" : "Testimonials"}</span>
                </span>
              </TabsTrigger>
              <TabsTrigger
                value="reports"
                className="text-xs sm:text-sm px-3 sm:px-5 py-2 sm:py-2.5 font-bold gap-1.5 sm:gap-2 rounded-xl data-[state=active]:bg-emerald-800 data-[state=active]:text-white transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <FileText className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>
                  <span className="hidden sm:inline">{lang === "bn" ? "ইভেন্ট " : "Event "}</span>
                  <span>{lang === "bn" ? "প্রতিবেদন" : "Reports"}</span>
                </span>
              </TabsTrigger>
            </TabsList>

            {/* Clean Search Input for Articles & Authors */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("প্রবন্ধের শিরোনাম বা লেখক খুঁজুন...", "Search article or author...")}
                className="pl-9 pr-4 h-10 sm:h-11 bg-white border-stone-200 rounded-xl text-xs sm:text-sm focus:border-emerald-700 shadow-xs"
              />
            </div>
          </div>

          {/* Tab 1: Articles */}
          <TabsContent value="articles" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredArticles.length > 0 ? (
                filteredArticles.map((art) => (
                  <Card
                    key={art.id}
                    className="overflow-hidden border border-emerald-200 bg-[#f0fdf4] shadow-sm flex flex-col justify-between rounded-2xl hover:shadow-md transition-shadow group"
                  >
                    <div
                      onClick={() => setSelectedArticleId(art.id)}
                      className="cursor-pointer"
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden bg-stone-100 rounded-t-2xl relative">
                        <img
                          src={art.image}
                          alt={art.title}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute bottom-3 right-3 bg-black/75 backdrop-blur text-white text-[11px] font-medium px-2.5 py-1 rounded-md flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {art.readTime}
                        </span>
                      </div>
                      <CardContent className="p-6 space-y-3">
                        <div className="flex items-center gap-3 text-xs text-stone-500">
                          <span className="font-semibold text-emerald-800">{art.author}</span>
                          <span>•</span>
                          <span>{art.date}</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 leading-snug group-hover:text-emerald-800 transition-colors">
                          {art.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                          {art.excerpt}
                        </p>
                      </CardContent>
                    </div>

                    <div className="p-6 pt-0">
                      <button
                        type="button"
                        onClick={() => setSelectedArticleId(art.id)}
                        className="text-xs font-bold text-emerald-800 hover:text-emerald-950 inline-flex items-center gap-1.5 transition-colors cursor-pointer bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 px-4 py-2 rounded-xl"
                      >
                        {t("সম্পূর্ণ পড়ুন", "Read More")}
                        <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </Card>
                ))
              ) : (
                <div className="p-12 text-center bg-white rounded-2xl border border-stone-200 space-y-2 col-span-full">
                  <Search className="h-8 w-8 text-stone-400 mx-auto" />
                  <h3 className="text-base font-bold text-gray-800">
                    {t("কোনো প্রবন্ধ পাওয়া যায়নি", "No Articles Found")}
                  </h3>
                  <p className="text-xs text-stone-500">
                    {t(
                      "আপনার খোঁজা লেখক বা শিরোনামের সাথে মিল পাওয়া যায়নি। অন্য কিওয়ার্ড দিয়ে অনুসন্ধান করুন।",
                      "No articles match your query. Please search with another author name or topic."
                    )}
                  </p>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Tab 2: Trainee Testimonials */}
          <TabsContent value="testimonials" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((tItem) => (
                <Card
                  key={tItem.id}
                  className="relative border border-emerald-200 bg-[#f0fdf4] p-6 sm:p-7 shadow-xs hover:shadow-xl rounded-2xl flex flex-col justify-between transition-colors duration-200 group overflow-hidden"
                >
                  {/* Top Premium Gradient Accent Line */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-600 via-teal-500 to-amber-500" />

                  {/* Top Header: 5-Star Rating & Batch Award Badge */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      {/* 5-Star Rating */}
                      <div className="flex items-center gap-1" title={t("৫.০ তারকা রেটিং", "5.0 Star Rating")}>
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                        ))}
                        <span className="ml-1 text-[11px] font-bold text-amber-800 bg-amber-50/90 px-1.5 py-0.5 rounded-md border border-amber-200">
                          {t("৫.০", "5.0")}
                        </span>
                      </div>

                      {/* Batch Badge */}
                      <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/80">
                        <Award className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
                        <span className="truncate">{tItem.batch}</span>
                      </div>
                    </div>

                    {/* Quote Feedback with Left Accent & Clear Hind Siliguri Typography */}
                    <div className="relative pl-3.5 border-l-3 border-emerald-600/80 py-0.5">
                      <p className="text-[13.5px] sm:text-[14px] text-slate-800 font-medium leading-[1.8] tracking-normal selection:bg-emerald-100">
                        “{tItem.feedback}”
                      </p>
                    </div>

                    {/* Impact Activity Tag */}
                    {tItem.impactTag && (
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-900 bg-emerald-50/80 border border-emerald-200/80 px-2.5 py-1 rounded-md">
                        <Sparkles className="h-3 w-3 text-emerald-600 shrink-0" />
                        <span>{tItem.impactTag}</span>
                      </div>
                    )}
                  </div>

                  {/* Card Footer: Scholar Avatar + Identity + Verified Badge */}
                  <div className="pt-4 mt-5 border-t border-slate-100 flex items-center gap-3">
                    {/* Scholar Monogram Avatar */}
                    <div className="h-11 w-11 rounded-full bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-800 text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-xs border-2 border-emerald-100 ring-2 ring-emerald-500/20">
                      {tItem.initials}
                    </div>

                    <div className="min-w-0 flex-1">
                      {/* Name + Verified Seal */}
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h4 className="font-extrabold text-slate-900 text-sm leading-snug tracking-tight group-hover:text-emerald-900 transition-colors">
                          {tItem.name}
                        </h4>
                        <span
                          className="inline-flex items-center text-emerald-600"
                          title={t("আস-সুন্নাহ সনদপ্রাপ্ত ও যাচাইকৃত", "Verified As-Sunnah Trainee")}
                        >
                          <CheckCircle2 className="h-4 w-4 fill-emerald-100 text-emerald-700" />
                        </span>
                      </div>

                      {/* Mosque / Institution & Location */}
                      <div className="text-[11.5px] text-slate-600 leading-tight space-y-0.5 mt-0.5">
                        <p className="flex items-center gap-1 font-medium text-slate-700 truncate">
                          <Building2 className="h-3 w-3 text-slate-400 shrink-0" />
                          <span className="truncate">{tItem.role}</span>
                        </p>
                        {tItem.location && (
                          <p className="flex items-center gap-1 text-[11px] text-slate-500">
                            <MapPin className="h-3 w-3 text-emerald-600 shrink-0" />
                            <span>{tItem.location}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Tab 3: Completed Event Reports */}
          <TabsContent value="reports" className="space-y-4">
            {eventReports.map((r) => (
              <Card key={r.id} className="border border-emerald-200 bg-[#f0fdf4] p-6 rounded-2xl shadow-xs hover:shadow-md transition-shadow space-y-2.5">
                <div className="flex items-center justify-between text-xs text-stone-500">
                  <span className="flex items-center gap-1.5 text-emerald-800 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/60">
                    <FileText className="h-3.5 w-3.5 text-emerald-700" />
                    {t("অফিশিয়াল ইভেন্ট সারসংক্ষেপ", "Official Event Summary")}
                  </span>
                  <span className="font-medium text-stone-500">{r.date}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 hover:text-emerald-800 transition-colors">{r.title}</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">{r.summary}</p>
              </Card>
            ))}
          </TabsContent>
        </Tabs>

        {/* Full Article Reader Dialog / Modal */}
        <Dialog open={!!activeArticle} onOpenChange={(open) => !open && setSelectedArticleId(null)}>
          <DialogContent className="max-w-3xl max-h-[88vh] overflow-y-auto p-0 rounded-3xl bg-white border border-stone-200 shadow-2xl">
            {activeArticle && (
              <article className="space-y-6">
                {/* Banner Header Image */}
                <div className="relative aspect-[16/8] w-full overflow-hidden bg-stone-900">
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                    <div className="space-y-1.5 text-white">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="bg-emerald-600 font-bold px-2.5 py-0.5 rounded text-white">
                          {activeArticle.authorRole}
                        </span>
                        <span>•</span>
                        <span className="text-stone-300">{activeArticle.date}</span>
                        <span>•</span>
                        <span className="text-amber-300 font-semibold">{activeArticle.readTime}</span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-bold leading-snug text-white">
                        {activeArticle.title}
                      </h2>
                    </div>
                  </div>
                </div>

                {/* Article Body Content */}
                <div className="px-6 sm:px-8 pb-8 space-y-6">
                  {/* Author Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="h-11 w-11 rounded-full bg-emerald-100 border-2 border-emerald-300 flex items-center justify-center font-bold text-emerald-900 text-sm">
                        {activeArticle.author.slice(0, 1)}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm leading-tight">
                          {activeArticle.author}
                        </h4>
                        <p className="text-xs text-stone-500">{activeArticle.authorRole}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {activeArticle.videoUrl && (
                        <a
                          href={activeArticle.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button
                            size="sm"
                            className="bg-red-600 hover:bg-red-700 text-white text-xs gap-1.5 h-9 rounded-xl font-semibold shadow-xs cursor-pointer"
                          >
                            <Play className="h-3.5 w-3.5 fill-white" />
                            {t("ইউটিউব ভিডিও দেখুন", "Watch on YouTube")}
                          </Button>
                        </a>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={handleShare}
                        className="text-xs border-2 border-stone-300 text-stone-700 bg-white hover:bg-emerald-800 hover:border-emerald-800 hover:text-white transition-all duration-200 gap-1.5 h-9 rounded-xl font-bold cursor-pointer shadow-2xs"
                      >
                        {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Share2 className="h-3.5 w-3.5" />}
                        {copied ? t("লিংক কপি হয়েছে", "Copied!") : t("শেয়ার করুন", "Share Link")}
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => window.print()}
                        className="bg-emerald-800 hover:bg-emerald-900 text-white text-xs gap-1.5 h-9 rounded-xl font-semibold shadow-xs"
                      >
                        <Download className="h-3.5 w-3.5" />
                        {t("প্রিন্ট / সেভ করুন", "Print / Save")}
                      </Button>
                    </div>
                  </div>

                  {/* Hadith Callout Box */}
                  <div className="p-5 rounded-2xl bg-emerald-50/80 border border-emerald-200/90 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
                      <Sparkles className="h-4 w-4 text-amber-600" />
                      <span>{t("কুরআন ও হাদিসের দিকনির্দেশনা", "Prophetic Guidance")}</span>
                    </div>
                    <p className="text-base sm:text-lg font-serif text-right text-emerald-950 leading-relaxed font-semibold">
                      {activeArticle.hadithQuote.arabic}
                    </p>
                    <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed italic">
                      "{activeArticle.hadithQuote.translation}"
                    </p>
                    <p className="text-[11px] font-bold text-emerald-700 text-right">
                      — {activeArticle.hadithQuote.source}
                    </p>
                  </div>

                  {/* Intro */}
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-medium">
                    {activeArticle.introText}
                  </p>

                  {/* Detailed Sections */}
                  {activeArticle.sections.map((sec, idx) => (
                    <div key={idx} className="space-y-3 pt-2">
                      <h3 className="text-base sm:text-lg font-bold text-gray-900 border-l-4 border-emerald-700 pl-3">
                        {sec.heading}
                      </h3>
                      {sec.paragraphs.map((p, pIdx) => (
                        <p key={pIdx} className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                          {p}
                        </p>
                      ))}

                      {sec.actionPoints && sec.actionPoints.length > 0 && (
                        <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2 mt-2">
                          <span className="text-xs font-bold text-emerald-900 block">
                            {t("ইমাম ও খতিবদের জন্য সুনির্দিষ্ট অ্যাকশন পয়েন্ট:", "Specific Action Points for Imams:")}
                          </span>
                          <ul className="space-y-2 text-xs sm:text-sm text-stone-700">
                            {sec.actionPoints.map((pt, ptIdx) => (
                              <li key={ptIdx} className="flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Conclusion */}
                  <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 font-medium leading-relaxed">
                    <span className="font-bold block mb-1 text-amber-900">
                      {t("আস-সুন্নাহ ফাউন্ডেশনের আহ্বান:", "As-Sunnah Foundation's Call:")}
                    </span>
                    {activeArticle.conclusion}
                  </div>

                  {/* Footer Action Bar */}
                  <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <span className="text-xs text-stone-500">
                      {t("আস-সুন্নাহ প্রশিক্ষণ প্রকাশনা • সর্বস্বত্ব সংরক্ষিত", "As-Sunnah Training Publications • All Rights Reserved")}
                    </span>
                    <Button
                      onClick={() => setSelectedArticleId(null)}
                      variant="outline"
                      className="border-2 border-stone-300 text-stone-700 bg-white hover:bg-stone-800 hover:border-stone-800 hover:text-white transition-all duration-200 text-xs font-bold h-9 px-4 rounded-xl cursor-pointer shadow-2xs"
                    >
                      {t("পড়া শেষ (বন্ধ করুন)", "Close Reader")}
                    </Button>
                  </div>
                </div>
              </article>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
