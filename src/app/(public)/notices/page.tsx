"use client";

import { useState, useEffect } from "react";
import { MOCK_NOTICES } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Calendar, ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { localizeEventTitle, localizeDateText, localizeNoticeTitle, localizeNoticeContent } from "@/lib/utils";

interface NoticeItem {
  id: string;
  title: string;
  category: string;
  publishDate?: string;
  publishedAt?: string;
  content?: string;
  isUrgent?: boolean;
  isPinned?: boolean;
  date?: string;
}

export default function NoticesPage() {
  const { t, lang, formatNum } = useLanguage();
  const [notices, setNotices] = useState<NoticeItem[]>(
    MOCK_NOTICES.map((n) => ({
      ...n,
      content: "",
      category: (n as any).category || (n.id === "not_2" ? "জুমার খুতবা" : "প্রশিক্ষণ বিজ্ঞপ্তি"),
    }))
  );
  const [activeCategory, setActiveCategory] = useState<string>("সকল");
  const [searchQuery, setSearchQuery] = useState<string>("");

  useEffect(() => {
    let isMounted = true;
    async function fetchNotices() {
      try {
        const res = await fetch("/api/public/cms", { cache: "no-store" });
        const data = await res.json();
        if (isMounted && data.success && Array.isArray(data.notices) && data.notices.length > 0) {
          setNotices(
            data.notices.map((n: any) => ({
              id: n.id,
              title: n.title,
              category: n.category || "প্রশিক্ষণ বিজ্ঞপ্তি",
              publishDate: n.publishDate || n.publishedAt || "২০২৬-১১-১০",
              publishedAt: n.publishedAt || n.publishDate || "২০২৬-১১-১০",
              content: n.content,
              isUrgent: Boolean(n.isUrgent || n.isPinned),
            }))
          );
        }
      } catch (err) {
        console.warn("Notices dynamic fetch fallback:", err);
      }
    }
    fetchNotices();
    return () => {
      isMounted = false;
    };
  }, []);

  const categories = [
    { id: "সকল", label: { bn: "সকল নোটিশ", en: "All Notices" } },
    { id: "প্রশিক্ষণ বিজ্ঞপ্তি", label: { bn: "প্রশিক্ষণ বিজ্ঞপ্তি", en: "Training Notices" } },
    { id: "জুমার খুতবা", label: { bn: "জুমার খুতবা", en: "Friday Khutbah" } },
    { id: "ফলাফল", label: { bn: "ফলাফল", en: "Results & Selection" } },
    { id: "প্রশাসনিক নোটিশ", label: { bn: "প্রশাসনিক নোটিশ", en: "Admin Notices" } },
    { id: "ত্রাণ কার্যক্রম", label: { bn: "ত্রাণ কার্যক্রম", en: "Relief Operations" } },
  ];

  const getCategoryBadgeLabel = (cat: string) => {
    if (cat === "জুমার খুতবা") return t("জুমার খুতবা", "Friday Khutbah");
    if (cat === "ফলাফল") return t("ফলাফল", "Results");
    if (cat === "প্রশিক্ষণ বিজ্ঞপ্তি") return t("প্রশিক্ষণ বিজ্ঞপ্তি", "Training Notice");
    if (cat === "প্রশাসনিক নোটিশ") return t("প্রশাসনিক নোটিশ", "Admin Notice");
    if (cat === "ত্রাণ কার্যক্রম") return t("ত্রাণ কার্যক্রম", "Relief Operation");
    return t(cat, cat);
  };

  const getLocalizedNotice = (notice: NoticeItem) => {
    const title = localizeNoticeTitle(notice.title, lang);
    const content = localizeNoticeContent(notice.content, lang);
    return {
      title,
      content,
    };
  };

  const filteredNotices = notices.filter((notice) => {
    const category = notice.category || "প্রশিক্ষণ বিজ্ঞপ্তি";
    const matchesCategory = activeCategory === "সকল" || category === activeCategory;

    const data = getLocalizedNotice(notice);
    const q = searchQuery.toLowerCase().trim();
    const dateStr = notice.publishDate || notice.publishedAt || "";
    const matchesSearch =
      !q ||
      data.title.toLowerCase().includes(q) ||
      (data.content || "").toLowerCase().includes(q) ||
      dateStr.includes(q);

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-14 bg-stone-50 min-h-screen">
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 space-y-8">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto space-y-2">
          <Badge className="bg-emerald-100 text-emerald-900 border-emerald-300 text-xs px-3.5 py-1 font-semibold">
            {t("বিজ্ঞপ্তি ও নির্দেশনা", "Notices & Guidelines")}
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            {t("জরুরি নোটিশ বোর্ড", "Emergency Notice Board")}
          </h1>
          <p className="text-xs sm:text-sm text-stone-600">
            {t(
              "আসন্ন প্রশিক্ষণ, ফলাফল ঘোষণা এবং খুতবা সংক্রান্ত সর্বশেষ অফিসিয়াল নোটিশসমূহ",
              "Official announcements regarding upcoming trainings, selections, and Khutbah resources"
            )}
          </p>
        </div>

        {/* Filter Tabs and Search Bar Container */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-stone-200 rounded-2xl shadow-xs">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? "bg-emerald-800 text-white shadow-xs"
                      : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"
                  }`}
                >
                  {t(cat.label.bn, cat.label.en)}
                </button>
              ))}
            </div>

            {/* Clean Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("নোটিশ বা বিষয় দিয়ে খুঁজুন...", "Search notice or keyword...")}
                className="pl-9 pr-4 h-10 bg-white border-stone-200 rounded-xl text-xs sm:text-sm focus:border-emerald-700"
              />
            </div>
          </div>
        </div>

        {/* Notice List */}
        <div className="space-y-4">
          {filteredNotices.length > 0 ? (
            filteredNotices.map((notice) => {
              const data = getLocalizedNotice(notice);
              const category = notice.category || "প্রশিক্ষণ বিজ্ঞপ্তি";
              const dateVal = notice.publishDate || notice.publishedAt;
              return (
                <Card
                  key={notice.id}
                  className="border border-emerald-200 bg-[#f0fdf4] hover:border-emerald-600 hover:shadow-md transition-colors rounded-2xl shadow-xs overflow-hidden"
                >
                  <CardContent className="p-6 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs text-stone-500 font-medium">
                        <Calendar className="h-4 w-4 text-emerald-700 shrink-0" />
                        <span>
                          {t("প্রকাশের তারিখ:", "Published:")} {localizeDateText(dateVal, lang)}
                        </span>
                        <span className="text-stone-300">•</span>
                        <span className="text-emerald-800 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[11px]">
                          {getCategoryBadgeLabel(category)}
                        </span>
                      </div>
                      {notice.isUrgent && (
                        <Badge variant="amber" className="text-[10px] font-bold px-2.5 py-0.5">
                          {t("জরুরি", "Urgent")}
                        </Badge>
                      )}
                    </div>

                    <h2 className="text-xl font-bold text-gray-900 hover:text-emerald-800 transition-colors leading-snug">
                      {data.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {data.content}
                    </p>

                    <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                      <Link
                        href={notice.id.includes("3") ? "/portal/auth" : "/events"}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 transition-colors"
                      >
                        {notice.id.includes("3")
                          ? t("সার্টিফিকেট দেখতে পোর্টালে যান", "Go to Portal for Certificate")
                          : t("সংশ্লিষ্ট ইভেন্টে যান", "View Related Event")}{" "}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          ) : (
            <div className="p-12 text-center bg-white rounded-2xl border border-stone-200 space-y-2">
              <Search className="h-8 w-8 text-stone-400 mx-auto" />
              <h3 className="text-base font-bold text-gray-800">
                {t("কোনো নোটিশ পাওয়া যায়নি", "No Notices Found")}
              </h3>
              <p className="text-xs text-stone-500">
                {t(
                  "আপনার খোঁজা কিওয়ার্ড বা ফিল্টারে কোনো ফলাফল নেই। ফিল্টার পরিবর্তন করে পুনরায় চেষ্টা করুন।",
                  "No results match your search keywords or filter. Please adjust and try again."
                )}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
