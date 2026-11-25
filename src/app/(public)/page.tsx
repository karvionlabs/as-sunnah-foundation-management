"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { HeroSlider } from "@/components/public/HeroSlider";
import { StatsCounter } from "@/components/public/StatsCounter";
import { EventCalendar } from "@/components/public/EventCalendar";
import { ApplicationForm } from "@/components/public/ApplicationForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Calendar,
  MapPin,
  Users,
  Bell,
  QrCode,
  FileCheck,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { MOCK_EVENTS, MOCK_NOTICES, MockEvent } from "@/lib/mock-data";
import {
  toBengaliNumber,
  toEnglishNumber,
  localizeEventTitle,
  localizeDateText,
  formatLocalizedNumber,
  localizeEventDescription,
  localizeVenue,
  localizeNoticeTitle,
  localizeNoticeContent,
  localizeArticleTitle,
  localizeArticleExcerpt,
  localizeArticleAuthor,
  localizeGalleryTag,
  localizeGalleryTitle,
} from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { useSystemConfig } from "@/context/SystemConfigContext";

interface NoticeData {
  id: string;
  title: string;
  category?: string;
  publishDate?: string;
  publishedAt?: string;
  content?: string;
  date?: string;
  isUrgent?: boolean;
  isPinned?: boolean;
}

interface ArticleData {
  id: string;
  title: string;
  author: string;
  publishDate?: string;
  date?: string;
  excerpt: string;
  imageUrl?: string;
  image?: string;
}

interface GalleryData {
  title: string;
  image: string;
  tag: string;
}

export default function HomePage() {
  const { lang, t, formatNum } = useLanguage();
  const { isFeatureEnabled, getSetting } = useSystemConfig();
  const [events, setEvents] = useState<MockEvent[]>(MOCK_EVENTS);
  const [notices, setNotices] = useState<NoticeData[]>(MOCK_NOTICES);
  const [articles, setArticles] = useState<ArticleData[]>([
    {
      id: "art_1",
      title: "সমকালীন সমাজে মসজিদের সামাজিক ভূমিকা ও ইমামদের নাগরিক দায়িত্ব",
      author: "শায়খ আহমাদুল্লাহ",
      date: "১৫ নভেম্বর ২০২৬",
      excerpt:
        "মসজিদ কেবল পাঁচ ওয়াক্ত নামাজের স্থান নয়, বরং রাসুলুল্লাহ (সা.)-এর যুগে এটি ছিল সমাজ বিনির্মাণ, পরামর্শ সভা ও আর্তমানবতার সেবাকেন্দ্র।",
      image: "/images/mosque-social-role-seminar.webp",
    },
    {
      id: "art_2",
      title: "জুমার খুতবায় ডেঙ্গু প্রতিরোধ ও সামাজিক পরিচ্ছন্নতার গুরুত্ব তুলে ধরা",
      author: "মুফতি সাইফুল ইসলাম",
      date: "১২ নভেম্বর ২০২৬",
      excerpt:
        "পরিচ্ছন্নতা ঈমানের অঙ্গ—এই মূলনীতিকে বাস্তবায়নে সম্মানিত ইমামগণ কীভাবে খুতবাকে সামাজিক আন্দোলনে রূপান্তর করতে পারেন।",
      image: "/images/dengue-prevention-cleanliness-seminar.webp",
    },
  ]);
  const [galleryPreview, setGalleryPreview] = useState<GalleryData[]>([
    {
      title: "ইমাম প্রশিক্ষণ ব্যাচ ৩ — সমাপনী অধিবেশন",
      image: "/images/imam-training-auditorium-session.webp",
      tag: "আস-সুন্নাহ মিলনায়তন",
    },
    {
      title: "জুমার পর যুবকদের নিয়ে মসজিদ পরিচ্ছন্নতা অভিযান",
      image: "/images/mosque-cleanliness-campaign.webp",
      tag: "মাঠপর্যায়ের কার্যক্রম",
    },
    {
      title: "ইমামদের উদ্যোগে ফলজ ও বনজ চারা রোপণ",
      image: "/images/tree-plantation-campaign-shaikh-ahmadullah.webp",
      tag: "পরিবেশ ও বৃক্ষরোপণ",
    },
  ]);

  const [isFormOpen, setIsFormOpen] = useState(false);

  // Dynamically load Events and CMS data from Database APIs with zero-cache
  useEffect(() => {
    let isMounted = true;

    async function loadDynamicContent() {
      try {
        const [resEvts, resCms] = await Promise.all([
          fetch("/api/events", { cache: "no-store" }),
          fetch("/api/public/cms", { cache: "no-store" }),
        ]);

        const dataEvts = await resEvts.json();
        const dataCms = await resCms.json();

        if (isMounted) {
          if (dataEvts.success && Array.isArray(dataEvts.events)) {
            setEvents(dataEvts.events);
          }
          if (dataCms.success) {
            if (Array.isArray(dataCms.notices) && dataCms.notices.length > 0) {
              setNotices(dataCms.notices);
            }
            if (Array.isArray(dataCms.articles) && dataCms.articles.length > 0) {
              setArticles(
                dataCms.articles.map((a: any) => ({
                  id: a.id,
                  title: a.title,
                  author: a.author,
                  date: a.publishDate || a.date,
                  excerpt: a.excerpt,
                  image: a.imageUrl || a.image,
                }))
              );
            }
            if (Array.isArray(dataCms.galleryPhotos) && dataCms.galleryPhotos.length > 0) {
              setGalleryPreview(
                dataCms.galleryPhotos.slice(0, 3).map((g: any) => ({
                  title: g.title,
                  image: g.image,
                  tag: g.tag,
                }))
              );
            }
          }
        }
      } catch (err) {
        console.warn("HomePage dynamic fetch fallback:", err);
      }
    }

    loadDynamicContent();
    return () => {
      isMounted = false;
    };
  }, []);

  const upcomingEvents = events.filter((e) => e.isUpcoming);
  const primaryEvent = upcomingEvents[0] || events[0];

  const getEventCategory = (cat: string) => {
    if (cat === "ইমাম প্রশিক্ষণ") return t("ইমাম প্রশিক্ষণ", "Imam Training");
    if (cat === "মাদ্রাসা পরিচালনা") return t("মাদ্রাসা পরিচালনা", "Madrasa Management");
    if (cat === "ত্রাণ ও পুনর্বাসন") return t("ত্রাণ ও পুনর্বাসন", "Relief & Rehabilitation");
    return cat;
  };

  // Primary event details for the application card
  const activeEventTitle =
    primaryEvent?.title ||
    getSetting(
      "hero_title",
      "দেশব্যাপী ইমাম ও খতিবদের আধুনিক দক্ষতা উন্নয়ন কর্মশালা (ব্যাচ ৫)"
    );
  const activeEventTitleLocalized = localizeEventTitle(activeEventTitle, lang);

  const activeEventDateText = primaryEvent?.eventStartDate
    ? `${localizeDateText(primaryEvent.eventStartDate, lang)}${
        primaryEvent.eventEndDate
          ? ` — ${localizeDateText(primaryEvent.eventEndDate, lang)}`
          : ""
      }`
    : t("১৫ — ১৭ ডিসেম্বর ২০২৬ (আবাসিক)", "15 — 17 December 2026 (Residential)");

  return (
    <div className="flex flex-col bg-background">
      {/* 1. Hero Slider with Multiple Slides & Live Countdown */}
      <HeroSlider />

      {/* 2. Urgent Notice Alert Bar */}
      {notices.length > 0 && (
        <div className="bg-amber-500/10 border-b border-amber-600/20 py-3 px-4 sm:px-6">
          <div className="w-full max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm px-6 md:px-12">
            <div className="flex items-center gap-2.5 text-amber-950 font-medium min-w-0 w-full sm:w-auto">
              <span className="bg-amber-700 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full shrink-0 flex items-center gap-1">
                <Bell className="h-3 w-3" />
                {t("জরুরি নোটিশ", "Urgent Notice")}
              </span>
              <span className="truncate min-w-0 font-bangla">
                {getSetting("banner_alert_text") ||
                  t(
                    notices[0]?.title || "",
                    "Registration Open for Imam Training Batch-5 — Limited Seats"
                  )}
              </span>
            </div>
            <Link
              href="/notices"
              className="text-emerald-900 font-bold hover:underline shrink-0 text-xs flex items-center gap-1 self-end sm:self-auto"
            >
              {t("বিস্তারিত দেখুন", "View Details")} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* 3. Impact Statistics Counter */}
      <StatsCounter />

      {/* 4. About the Initiative & Pillars */}
      <section className="py-16 bg-white border-b border-stone-200">
        <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs uppercase tracking-wider font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-1 rounded-full">
                {t("আস-সুন্নাহ প্রশিক্ষণ উদ্যোগ", "As-Sunnah Training Initiative")}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                {t(
                  "জাতির বিবেক ইমাম ও শিক্ষকদের দক্ষ ও সময়োপযোগী নেতৃত্ব গঠন",
                  "Empowering Imams & Educators with Skilled & Progressive Leadership"
                )}
              </h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {t(
                  "আস-সুন্নাহ ফাউন্ডেশন বিশ্বাস করে, সমাজের স্থায়ী ইতিবাচক পরিবর্তন আনতে হলে সম্মানিত ইমাম, খতিব ও মাদরাসা শিক্ষকদের আধুনিক দক্ষতা, সুশাসন ও নেতৃত্বের গুণাবলি অর্জন অত্যন্ত জরুরি।",
                  "As-Sunnah Foundation believes that achieving permanent social reform requires equipping respected Imams, Khatibs, and Madrasa educators with modern competencies, governance, and leadership excellence."
                )}
              </p>

              <div className="space-y-3 pt-2">
                {[
                  {
                    bn: "নিয়মিত বিষয়ভিত্তিক জুমার খুতবা ও সামাজিক সচেতনতামূলক মডিউল",
                    en: "Regular theme-based Friday Khutbahs & social awareness modules",
                  },
                  {
                    bn: "মসজিদ কেন্দ্রিক পরিচ্ছন্নতা ও বৃক্ষরোপণে সরাসরি অংশগ্রহণ",
                    en: "Direct community engagement in mosque sanitation and tree plantation",
                  },
                  {
                    bn: "বন্যা বা জরুরি দুর্যোগে ইমামদের মাধ্যমে লোকাল রিলিফ সেন্টার পরিচালনা",
                    en: "Operating local emergency relief hubs via trained Imams during floods",
                  },
                  {
                    bn: "পাসওয়ার্ডহীন ডিজিটাল প্রশিক্ষণ পোর্টালে ধারাবাহিক মনিটরিং ও রিসোর্স",
                    en: "Continuous tracking & resources via passwordless Trainee Portal",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-gray-800">
                      {t(item.bn, item.en)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link href="/about" className="w-full sm:w-auto">
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto border-2 border-emerald-700 text-emerald-800 bg-white hover:bg-emerald-800 hover:border-emerald-800 hover:text-white transition-all duration-200 gap-2 h-11 justify-center font-bold rounded-xl cursor-pointer shadow-2xs"
                  >
                    {t("আমাদের লক্ষ্য ও উদ্দেশ্য", "Our Mission & Vision")}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/portal/auth" className="w-full sm:w-auto">
                  <Button className="w-full sm:w-auto bg-emerald-800 hover:bg-emerald-900 text-white font-semibold h-11 px-5 justify-center">
                    {t("প্রশিক্ষণার্থী পোর্টাল", "Trainee Portal")}
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-stone-100">
                <img
                  src="/images/imam-training-shaikh-ahmadullah.webp"
                  alt="ইমাম ও শিক্ষকদের আবাসিক দক্ষতা উন্নয়ন কর্মশালা — শায়খ আহমাদুল্লাহ"
                  className="w-full h-[400px] object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-transparent to-transparent flex items-end p-6">
                  <div className="text-white space-y-1">
                    <span className="text-xs text-amber-300 font-semibold block">
                      {t("আস-সুন্নাহ মিলনায়তন, ঢাকা", "As-Sunnah Auditorium, Dhaka")}
                    </span>
                    <h3 className="text-lg font-bold">
                      {t(
                        "ইমাম ও শিক্ষকদের আবাসিক দক্ষতা উন্নয়ন কর্মশালা",
                        "Residential Leadership & Capacity Building Workshop for Imams"
                      )}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive Event Calendar Section */}
      <EventCalendar />

      {/* 6. Upcoming Events Section */}
      <section className="py-16 bg-white border-b border-stone-200">
        <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-wider font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-1 rounded-full">
                {t("কর্মসূচি ও সম্মেলন", "Programs & Conferences")}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
                {t("আসন্ন ও পূর্ববর্তী প্রশিক্ষণ ইভেন্টসমূহ", "Upcoming & Past Training Events")}
              </h2>
            </div>
            <Link href="/events">
              <Button variant="link" className="text-emerald-800 font-bold p-0 gap-1 text-sm">
                {t("সকল ইভেন্ট দেখুন", "View All Events")} <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {upcomingEvents.map((evt) => (
              <Card
                key={evt.id}
                className="overflow-hidden border border-emerald-200 bg-[#f0fdf4] hover:border-emerald-600 transition-colors shadow-xs flex flex-col justify-between rounded-2xl h-full"
              >
                <div className="flex-1 flex flex-col">
                  <div className="relative aspect-video overflow-hidden bg-emerald-950">
                    <img
                      src={evt.bannerImage}
                      alt={evt.title}
                      className="w-full h-full object-cover object-top"
                    />
                    <Badge className="absolute top-4 left-4 bg-emerald-800 text-white font-bold text-xs">
                      {getEventCategory(evt.category)}
                    </Badge>
                    <span className="absolute bottom-3 right-3 text-xs bg-black/75 backdrop-blur text-white px-2.5 py-1 rounded-md font-medium">
                      {t("ডেডলাইন:", "Deadline:")} {formatNum(evt.applicationEnd)}
                    </span>
                  </div>

                  <CardContent className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <h3 className="text-xl font-bold text-gray-900 leading-snug min-h-[3.25rem] flex items-center">
                        {localizeEventTitle(evt.title, lang)}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-700 min-h-[4rem] line-clamp-3 leading-relaxed">
                        {localizeEventDescription(evt.description, lang)}
                      </p>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-emerald-200/60 text-xs text-gray-700">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-emerald-700 shrink-0" />
                        <span>
                          {t("তারিখ:", "Date:")} {formatNum(evt.eventStartDate)} —{" "}
                          {formatNum(evt.eventEndDate)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 min-h-[1.25rem]">
                        <MapPin className="h-4 w-4 text-emerald-700 shrink-0" />
                        <span className="line-clamp-1">
                          {lang === "en" ? `Venue: ${localizeVenue(evt.venue, lang)}` : `স্থান: ${evt.venue}`}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-emerald-700 shrink-0" />
                        <span>
                          {t("আসন:", "Capacity:")}{" "}
                          {lang === "en" ? evt.seatCapacity : toBengaliNumber(evt.seatCapacity)}{" "}
                          {t("জন (বাছাইকৃত)", "persons (selected)")}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </div>

                <div className="p-6 pt-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <Link href={`/events/${evt.slug}`} className="flex-1 w-full">
                    <Button className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs h-11 gap-1.5 rounded-xl justify-center">
                      {t("বিস্তারিত শর্ত ও আবেদন", "Requirements & Apply")}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <a href="#direct-apply" className="w-full sm:w-auto shrink-0">
                    <Button
                      variant="outline"
                      className="w-full sm:w-auto border-2 border-stone-300 text-stone-700 bg-white hover:bg-stone-800 hover:border-stone-800 hover:text-white transition-all duration-200 text-xs h-11 rounded-xl justify-center font-bold cursor-pointer shadow-2xs"
                    >
                      {t("নিচে আবেদন", "Apply Below")}
                    </Button>
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Quick Apply & QR Pass Verification Call-to-Action Section */}
      <section
        id="direct-apply"
        className="py-16 bg-gradient-to-b from-stone-50 via-white to-stone-50 border-b border-stone-200"
      >
        <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-wider font-semibold text-emerald-800 bg-emerald-100/70 border border-emerald-300 px-3.5 py-1 rounded-full">
              {t("দ্রুত আবেদন ও QR পাস", "Fast Apply & QR Pass")}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              {t("দ্রুত আবেদন ও QR পাস যাচাই", "Quick Application & QR Pass Verification")}
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              {t(
                "আসন্ন কর্মশালায় সরাসরি অনলাইনে আবেদন করুন অথবা পূর্বে আবেদন করে থাকলে আবেদনের বর্তমান স্ট্যাটাস ও ডিজিটাল কিউআর পাস সংগ্রহ করুন।",
                "Apply directly online for upcoming workshops or check your existing application status and download digital QR pass."
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: Fast Online Application */}
            <Card className="border border-emerald-200 bg-[#f0fdf4] hover:border-emerald-600 hover:shadow-md transition-colors rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="h-12 w-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                    <FileCheck className="h-6 w-6 text-emerald-800" />
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    {lang === "en"
                      ? `Seats Limited (${primaryEvent?.seatCapacity || 150})`
                      : `আসন সীমিত (${toBengaliNumber(primaryEvent?.seatCapacity || 150)} জন)`}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 leading-snug">
                    {activeEventTitleLocalized}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-700 mt-2 leading-relaxed">
                    {localizeEventDescription(primaryEvent?.description, lang)}
                  </p>
                </div>
                <div className="space-y-1.5 text-xs text-gray-700 pt-1">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-emerald-700 shrink-0" />
                    <span>{t(`তারিখ: ${activeEventDateText}`, `Date: ${activeEventDateText}`)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-emerald-700 shrink-0" />
                    <span>
                      {lang === "en"
                        ? `Venue: ${localizeVenue(primaryEvent?.venue, lang) || "As-Sunnah Auditorium, Dhaka"}`
                        : `স্থান: ${primaryEvent?.venue || "আস-সুন্নাহ মিলনায়তন, আফতাবনগর, ঢাকা"}`}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => setIsFormOpen(!isFormOpen)}
                  className="w-full py-3 px-4 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
                >
                  <FileCheck className="h-4 w-4" />
                  <span>
                    {isFormOpen
                      ? t("আবেদন ফর্ম আড়াল করুন", "Hide Application Form")
                      : t("অনলাইনে সরাসরি আবেদন করুন", "Apply Directly Online")}
                  </span>
                  {isFormOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
              </div>
            </Card>

            {/* Card 2: QR Pass & Verification */}
            <Card className="border border-emerald-200 bg-[#f0fdf4] hover:border-emerald-600 hover:shadow-md transition-colors rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="h-12 w-12 rounded-xl bg-stone-100 text-emerald-800 flex items-center justify-center font-bold">
                    <QrCode className="h-6 w-6 text-emerald-800" />
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-stone-100 text-stone-700 border border-stone-200">
                    {t("তাৎক্ষণিক স্ট্যাটাস", "Instant Status")}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 leading-snug">
                    {t("আবেদনের অবস্থা ও ভেন্যু QR পাস", "Application Status & Venue QR Pass")}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                    {t(
                      "আপনার মোবাইল নম্বর দিয়ে সহজেই বাছাইকৃত তালিকা এবং কর্মশালায় প্রবেশের অফিসিয়াল ডিজিটাল কিউআর পাস নিশ্চিত করুন।",
                      "Check selection status and download official venue QR entry pass using your registered phone number."
                    )}
                  </p>
                </div>
                <div className="space-y-2 text-xs text-gray-600 pt-1">
                  <div className="flex items-center gap-2 text-emerald-900 font-medium">
                    <ShieldCheck className="h-4 w-4 text-emerald-700 shrink-0" />
                    <span>
                      {t(
                        "বাছাইকৃত অংশগ্রহণকারীদের জন্য প্রবেশপত্র",
                        "Official Admit Card for Selected Participants"
                      )}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-stone-500">
                    <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                    <span>
                      {t("এসএমএস ও ট্র্যাকিং নম্বর ট্র্যাকিং", "SMS & Tracking Code Verification")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Link href="/events/check-status" className="block w-full">
                  <Button
                    variant="outline"
                    className="w-full border-2 border-emerald-700 text-emerald-800 bg-white hover:bg-emerald-800 hover:border-emerald-800 hover:text-white transition-all duration-200 font-bold h-12 rounded-xl gap-2 cursor-pointer shadow-2xs group"
                  >
                    <QrCode className="h-4 w-4 text-emerald-700 group-hover:text-white transition-colors" />
                    <span>{t("কিউআর পাস ও ফলাফল দেখুন", "Check QR Pass & Results")}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </Card>
          </div>

          {/* Collapsible Inline Application Form */}
          {isFormOpen && (
            <div className="pt-4 transition-all duration-300">
              <ApplicationForm
                eventSlug={primaryEvent?.slug || "imam-training-batch-4"}
                eventTitle={activeEventTitleLocalized}
                customQuestions={primaryEvent?.customQuestions}
              />
            </div>
          )}
        </div>
      </section>

      {/* 8. Notice Board & Educational Articles Section */}
      <section className="py-16 bg-white border-b border-stone-200">
        <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Notice Board Column */}
            <div className="lg:col-span-5 space-y-4 flex flex-col">
              <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Bell className="h-5 w-5 text-emerald-800" />
                  {t("জরুরি নোটিশ বোর্ড", "Notice Board")}
                </h3>
                <Link href="/notices" className="text-xs font-bold text-emerald-800 hover:underline">
                  {t("সকল নোটিশ", "All Notices")}
                </Link>
              </div>

              <div className="flex-1 flex flex-col">
                {notices.slice(0, 1).map((notice) => (
                  <Card
                    key={notice.id}
                    className="p-5 sm:p-6 rounded-2xl border border-emerald-200 hover:border-emerald-600 transition-colors shadow-xs bg-[#f0fdf4] flex-1 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-stone-500 font-mono">
                          {formatNum(notice.publishDate || notice.publishedAt)}
                        </span>
                        {(notice.isUrgent || notice.isPinned) && (
                          <span className="text-[11px] font-bold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                            {t("জরুরি বিজ্ঞপ্তি", "Urgent")}
                          </span>
                        )}
                      </div>
                      <h4 className="font-bold text-gray-900 text-base sm:text-lg leading-snug">
                        {localizeNoticeTitle(notice.title, lang)}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                        {localizeNoticeContent(notice.content, lang)}
                      </p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-emerald-200/60 flex items-center justify-between">
                      <Link
                        href="/notices"
                        className="text-xs sm:text-sm font-bold text-emerald-800 hover:underline inline-flex items-center gap-1.5"
                      >
                        {t("সম্পূর্ণ বিজ্ঞপ্তি ও নির্দেশিকা পড়ুন", "Read Full Notice & Guidelines")} <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/notices"
                        className="text-xs font-semibold text-stone-500 hover:text-emerald-800"
                      >
                        {t("আরও নোটিশ দেখুন →", "More Notices →")}
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Educational Articles Column */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-emerald-800" />
                  {t("প্রশিক্ষণমূলক প্রবন্ধ ও আর্টিকেল", "Educational Articles & Insights")}
                </h3>
                <Link href="/blog" className="text-xs font-bold text-emerald-800 hover:underline">
                  {t("সকল আর্টিকেল", "All Articles")}
                </Link>
              </div>

              <div className="space-y-4">
                {articles.map((art) => (
                  <Card
                    key={art.id}
                    className="p-4 rounded-2xl border border-emerald-200 hover:border-emerald-600 transition-colors shadow-xs bg-[#f0fdf4] flex flex-col sm:flex-row gap-4"
                  >
                    <img
                      src={art.image || "/images/mosque-social-role-seminar.webp"}
                      alt={art.title}
                      className="w-full sm:w-44 h-32 sm:h-28 object-cover object-top rounded-xl shrink-0"
                    />
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2 text-[11px] text-gray-500">
                        <span className="font-semibold text-emerald-800">{localizeArticleAuthor(art.author, lang)}</span>
                        <span>•</span>
                        <span>{localizeDateText(art.date, lang)}</span>
                      </div>
                      <h4 className="font-bold text-gray-900 text-sm sm:text-base leading-snug">
                        {localizeArticleTitle(art.title, lang)}
                      </h4>
                      <p className="text-xs text-gray-700 line-clamp-2">{localizeArticleExcerpt(art.excerpt, lang)}</p>
                      <div className="pt-1">
                        <Link
                          href="/blog"
                          className="text-xs font-bold text-emerald-800 hover:underline inline-flex items-center gap-1"
                        >
                          {t("সম্পূর্ণ পড়ুন", "Read More")} <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Event & Fieldwork Gallery Preview */}
      <section className="py-16 bg-stone-50">
        <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-wider font-semibold text-emerald-800 bg-emerald-100/70 border border-emerald-300 px-3.5 py-1 rounded-full">
                {t("স্থিরচিত্র ও প্রামাণ্য রূপরেখা", "Field Photos & Memories")}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
                {t("ইভেন্ট ও মাঠপর্যায়ের ফটো অ্যালবাম", "Event & Field Photo Album")}
              </h2>
            </div>
            <Link href="/gallery">
              <Button variant="link" className="text-emerald-800 font-bold p-0 gap-1 text-sm">
                {t("সম্পূর্ণ গ্যালারি দেখুন", "View Full Gallery")} <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {galleryPreview.map((item, idx) => (
              <Card
                key={idx}
                className="overflow-hidden border border-emerald-200 bg-[#f0fdf4] rounded-2xl shadow-xs group"
              >
                <div className="h-56 relative overflow-hidden bg-stone-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 text-[11px] bg-black/75 backdrop-blur text-white px-2.5 py-0.5 rounded font-medium">
                    {localizeGalleryTag(item.tag, lang)}
                  </span>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold text-gray-900 text-sm group-hover:text-emerald-800 transition-colors line-clamp-1">
                    {localizeGalleryTitle(item.title, lang)}
                  </h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
