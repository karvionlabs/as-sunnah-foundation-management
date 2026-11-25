"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { PortalSidebar } from "@/components/portal/PortalSidebar";
import { PortalTopBar } from "@/components/portal/PortalTopBar";
import {
  ArrowLeft,
  Download,
  FileText,
  Calendar,
  Eye,
  Sparkles,
} from "lucide-react";
import { toBengaliNumber, toEnglishNumber } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";

interface KhutbahItem {
  id: string;
  titleBn: string;
  titleEn: string;
  topicBn: string;
  topicEn: string;
  dateBn: string;
  dateEn: string;
  fileSizeBn: string;
  fileSizeEn: string;
  points: number;
  contentBn: string;
  contentEn: string;
  hadithRefBn: string;
  hadithRefEn: string;
  pdfUrl: string;
  downloadName: string;
}

export default function TraineeResourcesPage() {
  const router = useRouter();
  const { lang, t, formatNum } = useLanguage();
  const [downloadedIds, setDownloadedIds] = useState<string[]>([]);
  const [activePreview, setActivePreview] = useState<KhutbahItem | null>(null);
  const [pointsNotification, setPointsNotification] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [traineeName, setTraineeName] = useState("মুহাম্মদ আসাদুল্লাহ");
  const [points, setPoints] = useState(220);

  useEffect(() => {
    async function loadSession() {
      try {
        const res = await fetch("/api/portal/me");
        if (res.status === 401) {
          router.push("/portal/auth?error=login_required");
          return;
        }
        const data = await res.json();
        if (data.success && data.trainee) {
          setTraineeName(data.trainee.name);
          setPoints(data.trainee.totalPoints ?? 220);
        }
      } catch (err) {
        console.error(err);
      }
    }
    loadSession();
  }, [router]);

  const khutbahs: KhutbahItem[] = [
    {
      id: "khut_1",
      titleBn: "জুমার খুতবা: ডেঙ্গু প্রতিরোধে নাগরিক পরিচ্ছন্নতা ও ইসলামের নির্দেশনা",
      titleEn: "Friday Khutbah: Civic Cleanliness & Islamic Guidance on Dengue Prevention",
      topicBn: "সামাজিক পরিচ্ছন্নতা ও জনস্বাস্থ্য",
      topicEn: "Public Health & Civic Cleanliness",
      dateBn: "২১ নভেম্বর ২০২৬",
      dateEn: "21 November 2026",
      fileSizeBn: "১.৮ মেগাবাইট (PDF)",
      fileSizeEn: "1.8 MB (PDF)",
      points: 5,
      contentBn: `১. ভূমিকা ও হামদ-সানা: সমস্ত প্রশংসা মহান আল্লাহ তাআলার, যিনি মানবজাতিকে পরিচ্ছন্ন ও পবিত্র জীবনযাপনের নির্দেশ দিয়েছেন।\n\n২. মূল বয়ানের সারসংক্ষেপ: রাসুলুল্লাহ (সা.) ইরশাদ করেছেন— "পবিত্রতা ও পরিচ্ছন্নতা ঈমানের অর্ধেক।" (সহিহ মুসলিম)। ডেঙ্গু ও সংক্রামক ব্যাধি থেকে সমাজকে রক্ষা করতে বাড়ির চারপাশ, জমে থাকা পানি ও নর্দমা পরিষ্কার রাখা কেবল নাগরিক দায়িত্ব নয়, বরং দ্বীনি দায়িত্ব।\n\n৩. মুসল্লিদের প্রতি আহ্বান: প্রতি জুমার পর প্রত্যেকে নিজ আঙিনা পরিষ্কার রাখুন এবং কোনোভাবেই খোলা পাত্রে ৩ দিনের বেশি পানি জমতে দেবেন না।`,
      contentEn: `1. Introduction & Praise: All praise is due to Allah Almighty, who commands humanity to lead a clean, pure, and responsible life.\n\n2. Summary of Discourse: The Messenger of Allah (peace be upon him) said: "Purity and cleanliness are half of faith." (Sahih Muslim). Protecting communities from dengue and contagious diseases by eliminating stagnant water and sanitizing drains is both a civic duty and an Islamic obligation.\n\n3. Call to Action: After every Friday prayer, maintain your neighborhood cleanliness and never allow water to accumulate in open containers for more than 3 days.`,
      hadithRefBn: "সহিহ মুসলিম, হাদিস নং ২২৩",
      hadithRefEn: "Sahih Muslim, Hadith No. 223",
      pdfUrl: "/downloads/resources/khutbah-dengue-prevention.pdf",
      downloadName: "As-Sunnah_Friday_Khutbah_Dengue_Prevention.pdf",
    },
    {
      id: "khut_2",
      titleBn: "জুমার খুতবা: সামাজিক সহানুভূতি, প্রতিবেশী অধিকার ও রক্তদান",
      titleEn: "Friday Khutbah: Social Empathy, Rights of Neighbors & Blood Donation",
      topicBn: "আর্তমানবতার সেবা",
      topicEn: "Humanitarian Service",
      dateBn: "১৪ নভেম্বর ২০২৬",
      dateEn: "14 November 2026",
      fileSizeBn: "১.৪ মেগাবাইট (PDF)",
      fileSizeEn: "1.4 MB (PDF)",
      points: 5,
      contentBn: `১. ভূমিকা: ইসলামে মুমিনদের পারস্পরিক সম্পর্ক একটি দেহের মতো। দেহের কোনো অঙ্গ ব্যথিত হলে পুরো শরীর তা অনুভব করে।\n\n২. রক্তদান ও মানবসেবা: কোনো একজন মানুষের প্রাণ বাঁচানো সমগ্র মানবজাতির প্রাণ বাঁচানোর সমতুল্য (সুরা মায়িদা: ৩২)। মুমূর্ষু রোগীকে রক্ত দেওয়া সর্বোত্তম সদকায়ে জারিয়া।`,
      contentEn: `1. Introduction: Believers are like a single body; if one limb suffers, the entire body responds with sleeplessness and fever.\n\n2. Blood Donation & Social Welfare: Saving a single human life is equivalent to saving all of mankind (Surah Al-Ma'idah: 32). Donating blood for critical patients is among the finest forms of continuous charity (Sadaqah Jariyah).`,
      hadithRefBn: "সহিহ বুখারি ও মুসলিম",
      hadithRefEn: "Sahih al-Bukhari & Muslim",
      pdfUrl: "/downloads/resources/khutbah-social-sympathy.pdf",
      downloadName: "As-Sunnah_Friday_Khutbah_Social_Empathy.pdf",
    },
    {
      id: "khut_3",
      titleBn: "জুমার খুতবা: বৃক্ষরোপণ, পরিবেশ সংরক্ষণ ও প্রাকৃতিক বিপর্যয় রোধ",
      titleEn: "Friday Khutbah: Tree Plantation, Environmental Preservation & Disaster Mitigation",
      topicBn: "পরিবেশ ও সামাজিক বনায়ন",
      topicEn: "Environment & Afforestation",
      dateBn: "০৭ নভেম্বর ২০২৬",
      dateEn: "07 November 2026",
      fileSizeBn: "১.৬ মেগাবাইট (PDF)",
      fileSizeEn: "1.6 MB (PDF)",
      points: 5,
      contentBn: `১. ভূমিকা: রাসুলুল্লাহ (সা.) ইরশাদ করেছেন— "যদি কোনো মুসলমান একটি বৃক্ষ রোপণ করে আর তা থেকে কোনো মানুষ, পাখি বা চতুষ্পদ জন্তু ফল ভক্ষণ করে, তবে তা তার জন্য সদকা হিসেবে গণ্য হবে।" (সহিহ বুখারি)।\n\n২. মসজিদের মাধ্যমে উদ্বুদ্ধকরণ: মসজিদের ইমাম সাহেবগণ খুতবার মাধ্যমে প্রতিটি পরিবারকে অন্তত একটি ফলদ বা ওষধি গাছ লাগাতে উৎসাহিত করবেন।`,
      contentEn: `1. Prophetic Guidance: The Prophet (peace be upon him) said: "Never does a Muslim plant a tree except that what is eaten from it is charity for him, and what is stolen from it is charity." (Sahih al-Bukhari).\n\n2. Mosque Community Motivation: Imams are encouraged to inspire every household to plant at least one fruit or herbal tree in their home and community grounds.`,
      hadithRefBn: "সহিহ বুখারি, হাদিস নং ২৩২০",
      hadithRefEn: "Sahih al-Bukhari, Hadith No. 2320",
      pdfUrl: "/downloads/resources/khutbah-tree-plantation.pdf",
      downloadName: "As-Sunnah_Friday_Khutbah_Tree_Plantation.pdf",
    },
  ];

  const handleDownload = async (item: KhutbahItem) => {
    try {
      const res = await fetch("/api/portal/khutbah-read", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ khutbahId: item.id }),
      });
      const data = await res.json();
      if (data.success && typeof data.totalPoints === "number") {
        setPoints(data.totalPoints);
        if (!data.alreadyRead) {
          const itemTitle = lang === "en" ? item.titleEn : item.titleBn;
          setPointsNotification(
            lang === "en"
              ? `Alhamdulillah! You earned +5 points for downloading "${itemTitle}".`
              : `আলহামদুলিল্লাহ! "${itemTitle}" অধ্যয়নের জন্য আপনার অ্যাকাউন্টে +৫ পয়েন্ট যোগ হয়েছে।`
          );
          setTimeout(() => setPointsNotification(null), 4000);
        }
      }
    } catch (err) {
      console.error("Points award error", err);
    }

    if (!downloadedIds.includes(item.id)) {
      setDownloadedIds((prev) => [...prev, item.id]);
    }

    const a = document.createElement("a");
    a.href = item.pdfUrl;
    a.download = item.downloadName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/portal/me", { method: "DELETE" });
      window.location.href = "/portal/auth";
    } catch {
      window.location.href = "/portal/auth";
    }
  };

  return (
    <div className="min-h-screen bg-stone-50/70 flex">
      {/* 1. Fixed Left Sidebar */}
      <PortalSidebar
        isOpenMobile={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* 2. Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        <PortalTopBar
          traineeName={traineeName}
          points={points}
          onLogout={handleLogout}
          onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
        />

        <main className="w-full px-4 sm:px-6 md:px-8 py-6 space-y-6">
          {/* Top Bar Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200/90 pb-4">
            <div>
              <Link
                href="/portal"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-emerald-800 hover:text-emerald-950 mb-1"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{t("ড্যাশবোর্ডে ফিরে যান", "Back to Dashboard")}</span>
              </Link>
              <h1 className="text-xl sm:text-2xl font-extrabold text-stone-900">
                {t(
                  "সাপ্তাহিক জুমার খুতবা ও প্রশিক্ষণ রিসোর্স হাব",
                  "Weekly Jumu'ah Khutbah & Training Resource Hub"
                )}
              </h1>
              <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
                {t(
                  "আস-সুন্নাহ ফাউন্ডেশন কর্তৃক প্রণীত মানসম্মত খুতবার কপি, হাদিস রেফারেন্স ও স্টাডি মেটেরিয়াল",
                  "Standardized Khutbah manuscripts, Hadith references, and study materials developed by As-Sunnah Foundation"
                )}
              </p>
            </div>
          </div>

          {/* Points Notification banner */}
          {pointsNotification && (
            <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-2xl flex items-center justify-between text-xs sm:text-sm text-emerald-900 font-bold animate-in fade-in">
              <span className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-700 shrink-0" />
                {pointsNotification}
              </span>
              <span className="text-emerald-800 font-mono text-sm">
                +{formatNum(5)} {t("পয়েন্ট", "Pts")}
              </span>
            </div>
          )}

          {/* Khutbahs Grid with Rich Solid Mint/Sky Background Matching Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {khutbahs.map((k) => {
              const isDownloaded = downloadedIds.includes(k.id);
              const title = lang === "en" ? k.titleEn : k.titleBn;
              const topic = lang === "en" ? k.topicEn : k.topicBn;
              const date = lang === "en" ? k.dateEn : k.dateBn;
              const fileSize = lang === "en" ? k.fileSizeEn : k.fileSizeBn;
              const content = lang === "en" ? k.contentEn : k.contentBn;
              const hadithRef = lang === "en" ? k.hadithRefEn : k.hadithRefBn;

              return (
                <div
                  key={k.id}
                  style={{ backgroundColor: "#f0fdf4" }}
                  className="p-6 sm:p-7 rounded-2xl border border-emerald-200 shadow-sm hover:border-emerald-700 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-black bg-white border border-emerald-400 px-3 py-1 rounded-full shadow-2xs">
                        {topic}
                      </span>
                      <span className="text-xs font-bold text-black flex items-center gap-1 font-mono">
                        <Calendar className="h-3.5 w-3.5 text-emerald-900" />
                        {date}
                      </span>
                    </div>

                    <h3 className="font-black text-black text-lg sm:text-xl leading-snug">
                      {title}
                    </h3>

                    <p className="text-sm sm:text-[15px] text-black font-semibold line-clamp-3 leading-relaxed">
                      {content}
                    </p>

                    <div className="p-3 bg-white/90 rounded-xl border border-emerald-400 text-xs sm:text-sm text-black font-medium shadow-2xs">
                      <b className="text-emerald-950 font-black">{t("রেফারেন্স:", "Reference:")}</b> {hadithRef}
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-emerald-400/80">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="text-black font-bold font-mono">{fileSize}</span>
                      <span className="text-black font-black bg-white px-2.5 py-1 rounded-md border border-emerald-400 shadow-2xs">
                        +{formatNum(k.points)} {t("পয়েন্ট", "Pts")}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setActivePreview(k)}
                        className="w-full text-xs sm:text-sm h-11 bg-white border-2 border-emerald-800 text-black hover:bg-emerald-900 hover:border-emerald-900 hover:text-white font-black rounded-xl gap-1.5 cursor-pointer shadow-2xs transition-all"
                      >
                        <Eye className="h-4 w-4" />
                        <span>{t("পড়ুন", "Read")}</span>
                      </Button>
                      <Button
                        type="button"
                        onClick={() => handleDownload(k)}
                        className="w-full text-xs sm:text-sm h-11 bg-emerald-900 hover:bg-emerald-950 text-white font-black rounded-xl gap-1.5 shadow-sm transition-all cursor-pointer"
                      >
                        <Download className="h-4 w-4" />
                        <span>
                          {isDownloaded
                            ? t("পুনরায় ডাউনলোড", "Re-download")
                            : t("PDF ডাউনলোড", "Download PDF")}
                        </span>
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>

      {/* Reading Preview Modal */}
      {activePreview && (
        <Dialog open={!!activePreview} onOpenChange={(v) => !v && setActivePreview(null)}>
          <DialogContent className="sm:max-w-xl max-h-[85vh] overflow-y-auto rounded-3xl p-6 sm:p-8">
            <DialogHeader className="space-y-2">
              <span className="text-xs font-black text-black bg-emerald-100 border border-emerald-300 px-3 py-1 rounded-full inline-block w-fit">
                {lang === "en" ? activePreview.topicEn : activePreview.topicBn}
              </span>
              <DialogTitle className="text-lg sm:text-xl font-black text-stone-900 leading-snug">
                {lang === "en" ? activePreview.titleEn : activePreview.titleBn}
              </DialogTitle>
              <DialogDescription className="text-xs sm:text-sm text-stone-600 font-medium">
                {t("তারিখ:", "Date:")} {lang === "en" ? activePreview.dateEn : activePreview.dateBn} • {t("হাদিস সূত্র:", "Hadith Reference:")} {lang === "en" ? activePreview.hadithRefEn : activePreview.hadithRefBn}
              </DialogDescription>
            </DialogHeader>

            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200/90 text-sm sm:text-base text-stone-900 whitespace-pre-line leading-relaxed mt-3">
              {lang === "en" ? activePreview.contentEn : activePreview.contentBn}
            </div>

            <div className="pt-4 flex justify-end gap-2.5">
              <Button
                variant="outline"
                onClick={() => setActivePreview(null)}
                className="text-xs sm:text-sm h-10 px-4 rounded-xl border-stone-300 text-stone-800 hover:bg-stone-800 hover:text-white font-bold cursor-pointer"
              >
                {t("বন্ধ করুন", "Close")}
              </Button>
              <Button
                onClick={() => {
                  handleDownload(activePreview);
                  setActivePreview(null);
                }}
                className="bg-emerald-900 hover:bg-emerald-950 text-white text-xs sm:text-sm font-black h-10 px-5 rounded-xl gap-2 cursor-pointer shadow-sm"
              >
                <Download className="h-4 w-4" />
                <span>{t("PDF ডাউনলোড করুন", "Download PDF")}</span>
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
