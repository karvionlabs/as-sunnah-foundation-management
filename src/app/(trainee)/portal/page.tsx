"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { FieldReportModal } from "@/components/trainee/FieldReportModal";
import { PortalSidebar } from "@/components/portal/PortalSidebar";
import { PortalTopBar } from "@/components/portal/PortalTopBar";
import {
  Award,
  BookOpen,
  Calendar,
  Camera,
  CheckCircle2,
  Download,
  FileText,
  MapPin,
  Sparkles,
  Video,
  ExternalLink,
  Flame,
  Phone,
  UserCheck,
  MessageCircle,
  Clock,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { toBengaliNumber } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { TraineeActivityLog, INITIAL_TRAINEE_ACTIVITIES } from "@/lib/trainee-types";

export default function TraineeDashboardPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [points, setPoints] = useState<number>(220);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isFieldReportOpen, setIsFieldReportOpen] = useState(false);

  const [trainee, setTrainee] = useState({
    name: "মুহাম্মদ আসাদুল্লাহ",
    phone: "01884636312",
    designation: "খতিব ও সিনিয়র পেশ ইমাম",
    mosqueName: "বায়তুল জান্নাত জামে মসজিদ, ঢাকা",
    district: "ঢাকা",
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
    recentActivities: INITIAL_TRAINEE_ACTIVITIES as TraineeActivityLog[],
  });

  const [loading, setLoading] = useState(true);

  const fetchSession = async () => {
    try {
      const res = await fetch("/api/portal/me");
      if (res.status === 401) {
        router.push("/portal/auth?error=login_required");
        return;
      }
      const data = await res.json();
      if (data.success && data.trainee) {
        setPoints(data.trainee.totalPoints ?? 220);
        setTrainee((prev) => ({
          ...prev,
          ...data.trainee,
          recentActivities: data.trainee.recentActivities || INITIAL_TRAINEE_ACTIVITIES,
        }));
      }
    } catch (err) {
      console.error("Session fetch failed", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSession();
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/portal/me", { method: "DELETE" });
      window.location.href = "/portal/auth";
    } catch {
      window.location.href = "/portal/auth";
    }
  };

  const handleKhutbahDownload = async () => {
    try {
      const res = await fetch("/api/portal/khutbah-read", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ khutbahId: "khutbah_2026_dengue" }),
      });
      const data = await res.json();
      if (data.success && typeof data.totalPoints === "number") {
        setPoints(data.totalPoints);
      }
    } catch (err) {
      console.error(err);
    }
    // Open khutbah resource or download
    router.push("/portal/resources");
  };

  const upcomingSession = {
    title: t(
      "শায়খ আহমাদুল্লাহর সাথে ত্রৈমাসিক অনলাইন মতবিনিময় ও ফলো-আপ",
      "Quarterly Online Consultation & Follow-up with Shaikh Ahmadullah"
    ),
    dateTime: t("আগামীকাল রাত ৮:৩০ মিনিট", "Tomorrow at 8:30 PM"),
    type: t("Zoom মিটিং (স্বয়ংক্রিয় হাজিরা লিংক)", "Zoom Meeting (Automated Attendance Link)"),
  };

  const latestKhutbah = {
    title: t(
      "জুমার খুতবা: ডেঙ্গু প্রতিরোধে পরিচ্ছন্নতা ও নাগরিক দায়িত্ব",
      "Friday Khutbah: Cleanliness & Civic Responsibility for Dengue Prevention"
    ),
    date: t("২১ নভেম্বর ২০২৬", "21 November 2026"),
    fileSize: t("১.৮ মেগাবাইট (PDF)", "1.8 MB (PDF)"),
  };

  const activities = trainee.recentActivities || INITIAL_TRAINEE_ACTIVITIES;

  return (
    <div className="min-h-screen bg-stone-50/70 flex">
      {/* 1. Fixed Left Sidebar (w-64) */}
      <PortalSidebar
        isOpenMobile={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onOpenFieldReport={() => setIsFieldReportOpen(true)}
      />

      {/* 2. Main Content Layout (Offset by lg:pl-64) */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Slim Topbar with User, Clean Vector Points, Switcher, Logout */}
        <PortalTopBar
          traineeName={trainee.name}
          points={points}
          onLogout={handleLogout}
          onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
        />

        {/* 3. Full-width Bento Grid Dashboard without narrow constraints */}
        <main className="w-full px-4 sm:px-6 md:px-8 py-6 space-y-6">
          {/* Bento Top Row: Profile Card (2 cols) & Upcoming Zoom Session (1 col) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* Profile Overview Card (lg:col-span-2) */}
            <div className="lg:col-span-2 bg-gradient-to-r from-emerald-800 via-emerald-900 to-emerald-950 text-white rounded-2xl p-6 sm:p-7 shadow-md flex flex-col justify-between relative overflow-hidden border border-emerald-700/60">
              {/* Subtle islamic watermark */}
              <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 opacity-5 pointer-events-none">
                <ShieldCheck className="h-64 w-64 text-white" />
              </div>

              <div className="space-y-4 relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-700/60 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                      {t("একক আইডি (মোবাইল নম্বর):", "Unique ID (Mobile):")}
                    </span>
                    <Badge className="bg-emerald-900/90 text-emerald-200 border border-emerald-600/70 text-xs px-2.5 py-0.5 font-mono">
                      {trainee.phone}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-amber-300 font-semibold bg-emerald-900/80 px-2.5 py-1 rounded-lg border border-amber-400/30">
                    <Award className="h-3.5 w-3.5 text-amber-300" />
                    <span>{t("ভেরিফায়েড ইমাম নেটওয়ার্ক", "Verified Imam Network")}</span>
                  </div>
                </div>

                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                    {trainee.name}
                  </h1>
                  <p className="text-sm text-emerald-200 font-medium flex items-center gap-1.5 mt-1">
                    <UserCheck className="h-4 w-4 text-emerald-300 shrink-0" />
                    <span>{trainee.designation}</span>
                  </p>
                  <p className="text-xs text-emerald-300/90 flex items-center gap-1.5 mt-1">
                    <MapPin className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    <span>{trainee.mosqueName}</span>
                  </p>
                </div>
              </div>

              {/* Action Buttons with Robust Hover (No invisible text) */}
              <div className="pt-5 mt-4 border-t border-emerald-700/60 flex flex-wrap items-center gap-3 relative z-10">
                <Link
                  href="https://chat.whatsapp.com/demo"
                  target="_blank"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-800/90 hover:bg-emerald-700 text-white border border-emerald-600/70 transition-all shadow-2xs"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-300" />
                  <span>{t("WhatsApp-এ ফ্রি খুতবা ও নোটিফিকেশন চালু করুন", "Activate WhatsApp Khutbah & Alerts")}</span>
                </Link>

                <Button
                  type="button"
                  onClick={() => setIsFieldReportOpen(true)}
                  className="bg-amber-500 hover:bg-amber-600 text-emerald-950 font-extrabold text-xs h-9 px-4 rounded-xl gap-2 shadow-2xs border border-amber-400 transition-all cursor-pointer"
                >
                  <Camera className="h-4 w-4 text-emerald-950" />
                  <span>{t("মাঠপর্যায়ের কাজের ছবি ও রিপোর্ট আপলোড", "Upload Field Work Photo & Report")}</span>
                </Button>
              </div>
            </div>

            {/* Upcoming Online Session Card (lg:col-span-1) */}
            <div className="bg-amber-50/70 border border-amber-200/90 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900 bg-amber-100 border border-amber-300 px-3 py-1 rounded-full flex items-center gap-1.5">
                    <Video className="h-3.5 w-3.5 text-amber-800" />
                    {t("আসন্ন অনলাইন সেশন ও ভার্চুয়াল মিটিং", "Upcoming Online Session")}
                  </span>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-stone-900 leading-snug">
                    {upcomingSession.title}
                  </h3>
                  <p className="text-xs text-stone-600 flex items-center gap-1.5 mt-2">
                    <Calendar className="h-3.5 w-3.5 text-amber-700" />
                    <span>{t("সময়:", "Time:")} <b className="text-stone-900">{upcomingSession.dateTime}</b></span>
                  </p>
                  <p className="text-[11px] text-stone-500 mt-1">
                    {upcomingSession.type}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link href="/portal/join-session" className="block">
                  <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs h-10 px-2 rounded-xl gap-1.5 shadow-2xs cursor-pointer transition-all whitespace-normal text-center leading-tight">
                    <span>{t("১-ক্লিকে ক্লাসে যুক্ত হোন (অটো হাজিরা)", "1-Click Join Class (Auto Attendance)")}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Bento Row 2: 3 Core Action Cards (Jumuah Khutbah, Certificate, Resource Hub) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {/* 1. Weekly Khutbah Card */}
            <div style={{ backgroundColor: "#f0fdf4" }} className="rounded-2xl border border-emerald-200 shadow-sm hover:border-emerald-700 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden">
              <CardContent className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="h-11 w-11 rounded-xl bg-white text-emerald-950 border border-emerald-400 flex items-center justify-center shadow-2xs">
                      <FileText className="h-6 w-6 text-emerald-900" />
                    </div>
                    <Badge variant="secondary" className="bg-white text-black border border-emerald-400 text-xs sm:text-[13px] font-black px-3.5 py-1 shadow-2xs">
                      {t("এই সপ্তাহের খুতবা", "This Week's Khutbah")}
                    </Badge>
                  </div>
                  <div>
                    <h3 className="font-black text-black text-lg sm:text-xl xl:text-2xl leading-snug">
                      {latestKhutbah.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-bold text-black mt-1.5 font-mono">
                      {t("প্রকাশ:", "Published:")} {latestKhutbah.date} ({latestKhutbah.fileSize})
                    </p>
                    <p className="text-sm sm:text-base text-black font-semibold leading-relaxed mt-3">
                      {t(
                        "জুমার আলোচনার জন্য প্রস্তুতকৃত সাপ্তাহিক খুতবা। ডাউনলোডের সাথে সাথেই সিস্টেমে point (+৫) ও পঠন রেকর্ড যুক্ত হবে।",
                        "Weekly khutbah prepared for Friday prayers. Downloading records points (+5) and reading log automatically."
                      )}
                    </p>
                  </div>
                </div>

                <div className="pt-3">
                  <Button
                    type="button"
                    onClick={handleKhutbahDownload}
                    className="w-full bg-emerald-900 hover:bg-emerald-950 text-white font-black text-xs sm:text-sm h-11 px-3 rounded-xl gap-2 shadow-sm transition-all cursor-pointer whitespace-normal text-center leading-tight"
                  >
                    <Download className="h-4 w-4 shrink-0" />
                    <span>{t("PDF ডাউনলোড ও অধ্যয়ন (+৫ পয়েন্ট)", "Download PDF & Study (+5 Pts)")}</span>
                  </Button>
                </div>
              </CardContent>
            </div>

            {/* 2. Digital Certificate Card */}
            <div style={{ backgroundColor: "#f0fdf4" }} className="rounded-2xl border border-emerald-200 shadow-sm hover:border-emerald-700 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden">
              <CardContent className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="h-11 w-11 rounded-xl bg-white text-emerald-950 border border-emerald-400 flex items-center justify-center shadow-2xs">
                      <Award className="h-6 w-6 text-emerald-900" />
                    </div>
                    <Badge variant="secondary" className="bg-white text-black border border-emerald-400 text-xs sm:text-[13px] font-black px-3.5 py-1 shadow-2xs">
                      {t("ভেরিফায়েবল QR", "Verifiable QR")}
                    </Badge>
                  </div>
                  <div>
                    <h3 className="font-black text-black text-lg sm:text-xl xl:text-2xl leading-snug">
                      {t("ডিজিটাল সনদপত্র (Certificate)", "Digital Certificate")}
                    </h3>
                    <p className="text-xs sm:text-sm font-bold text-black mt-1.5 font-mono">
                      {t("কোড:", "Code:")} {trainee.completedBatches[0]?.certificateCode || "ASF-CERT-2026-0899"}
                    </p>
                    <p className="text-sm sm:text-base text-black font-semibold leading-relaxed mt-3">
                      {t(
                        "সফলভাবে কোর্স সম্পন্ন করার পর স্বয়ংক্রিয়ভাবে তৈরি হওয়া আস-সুন্নাহ ফাউন্ডেশনের ডিজিটাল ভেরিফায়েবল সার্টিফিকেট।",
                        "Automatically issued verifiable certificate after successful completion of training workshop."
                      )}
                    </p>
                  </div>
                </div>

                <div className="pt-3">
                  <Link href="/portal/certificate" className="block">
                    <Button
                      variant="outline"
                      className="w-full border-2 border-emerald-800 bg-white text-black hover:bg-emerald-900 hover:border-emerald-900 hover:text-white font-black text-xs sm:text-sm h-11 rounded-xl gap-2 transition-all cursor-pointer shadow-2xs"
                    >
                      <Download className="h-4 w-4" />
                      <span>{t("সনদপত্র দেখুন ও ডাউনলোড করুন", "View & Download Certificate")}</span>
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </div>

            {/* 3. Resource Hub & Video Lectures */}
            <div style={{ backgroundColor: "#f0fdf4" }} className="rounded-2xl border border-emerald-200 shadow-sm hover:border-emerald-700 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden">
              <CardContent className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="h-11 w-11 rounded-xl bg-white text-emerald-950 border border-emerald-400 flex items-center justify-center shadow-2xs">
                      <BookOpen className="h-6 w-6 text-emerald-900" />
                    </div>
                    <Badge variant="secondary" className="bg-white text-black border border-emerald-400 text-xs sm:text-[13px] font-black px-3.5 py-1 shadow-2xs">
                      {t("রিসোর্স হাব", "Resource Hub")}
                    </Badge>
                  </div>
                  <div>
                    <h3 className="font-black text-black text-lg sm:text-xl xl:text-2xl leading-snug">
                      {t("ক্লাস স্লাইড, বই ও লেকচার ভিডিও", "Class Slides, Books & Videos")}
                    </h3>
                    <p className="text-xs sm:text-sm font-bold text-black mt-1.5">
                      {t("কোর্সের সকল রেফারেন্স উপাদান", "All Course Reference Materials")}
                    </p>
                    <p className="text-sm sm:text-base text-black font-semibold leading-relaxed mt-3">
                      {t(
                        "শায়খ আহমাদুল্লাহ ও প্রশিক্ষকবৃন্দের ক্লাসের স্লাইড, গুরুত্বপূর্ণ রেফারেন্স বইয়ের PDF ও অডিও-ভিডিও ক্লিপ।",
                        "Class lecture presentations by Shaikh Ahmadullah and instructors, reference PDF books, and audio clips."
                      )}
                    </p>
                  </div>
                </div>

                <div className="pt-3">
                  <Link href="/portal/resources" className="block">
                    <Button
                      variant="outline"
                      className="w-full border-2 border-emerald-800 bg-white text-black hover:bg-emerald-900 hover:border-emerald-900 hover:text-white font-black text-xs sm:text-sm h-11 rounded-xl gap-2 transition-all cursor-pointer shadow-2xs"
                    >
                      <BookOpen className="h-4 w-4" />
                      <span>{t("রিসোর্স লাইব্রেরিতে যান", "Go to Resource Library")}</span>
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </div>
          </div>

          {/* Bento Row 3: 2 Equal Columns (Recent Activities / Points & Completed Batches) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Left Column: Recent Activities & Earned Points */}
            <div style={{ backgroundColor: "#f0fdf4" }} className="p-6 sm:p-7 rounded-2xl border border-emerald-200 shadow-xs flex flex-col justify-between h-full space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-200/80 pb-3">
                <div className="space-y-1">
                  <h3 className="text-lg sm:text-xl font-extrabold text-black flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-emerald-800" />
                    <span>{t("সাম্প্রতিক কার্যক্রম ও অর্জিত পয়েন্ট", "Recent Activities & Earned Points")}</span>
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-black/80">
                    {t("মাঠপর্যায়ে আপনার সম্পাদিত কাজের অনুমোদন অবস্থা ও পয়েন্ট হিস্ট্রি", "Verification status and points history of your grassroots work")}
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 bg-white border border-emerald-300 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold text-black self-start sm:self-auto shadow-2xs">
                  <Award className="h-4 w-4 text-emerald-700" />
                  <span>{t("সর্বমোট স্কোর:", "Total Score:")}</span>
                  <span className="text-black font-black">{toBengaliNumber(points)} {t("পয়েন্ট", "Pts")}</span>
                </div>
              </div>

              <div className="space-y-3">
                {activities.map((act) => {
                  const isApproved = act.status === "APPROVED";
                  return (
                    <div
                      key={act.id}
                      className="p-3.5 sm:p-4 rounded-xl bg-white hover:bg-stone-50 border border-emerald-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors shadow-2xs"
                    >
                      <div className="space-y-1">
                        <span className="font-bold text-sm text-black block">{act.title}</span>
                        {act.description && (
                          <p className="text-xs font-medium text-black/70 line-clamp-1">{act.description}</p>
                        )}
                        <span className="text-[11px] font-semibold text-black/60 block pt-0.5">
                          {t("তারিখ:", "Date:")} {act.date}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0 self-start sm:self-center">
                        {isApproved ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
                            <CheckCircle2 className="h-3 w-3 text-emerald-700" />
                            {t("অনুমোদিত", "Approved")}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800 border border-amber-300">
                            <Clock className="h-3 w-3 text-amber-700" />
                            {t("পর্যালোচনাধীন", "Under Review")}
                          </span>
                        )}

                        <span
                          className={`text-xs font-extrabold px-2.5 py-1 rounded-lg border ${
                            isApproved
                              ? "bg-emerald-50 text-emerald-900 border-emerald-200"
                              : "bg-amber-50 text-amber-900 border-amber-200"
                          }`}
                        >
                          {isApproved
                            ? `+${toBengaliNumber(act.points)} ${t("পয়েন্ট", "Pts")}`
                            : `${toBengaliNumber(act.points)} ${t("পয়েন্ট (প্রক্রিয়াধীন)", "Pts (Pending)")}`}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Completed Training & Batches - Perfectly Symmetrical & Evenly Spaced */}
            <div style={{ backgroundColor: "#f0fdf4" }} className="p-6 sm:p-7 rounded-2xl border border-emerald-200 shadow-xs flex flex-col justify-between h-full">
              <div className="flex flex-col h-full justify-between">
                <div className="border-b border-emerald-200/80 pb-3">
                  <h3 className="text-lg sm:text-xl font-extrabold text-black flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-emerald-800" />
                    <span>{t("আপনার সম্পন্নকৃত প্রশিক্ষণ ও ব্যাচসমূহ", "Your Completed Batches & Certifications")}</span>
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-black/80 mt-1">
                    {t("আস-সুন্নাহ ফাউন্ডেশনের অধীনে উত্তীর্ণ কোর্স ও অর্জিত সনদপত্রের তালিকা", "List of graduated courses and earned certificates under As-Sunnah Foundation")}
                  </p>
                </div>

                <div className="flex-1 flex flex-col justify-around py-5 gap-5">
                  {trainee.completedBatches.map((b) => (
                    <div
                      key={b.id}
                      className="p-5 sm:p-6 rounded-xl bg-white border border-emerald-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm transition-all shadow-2xs hover:shadow-xs"
                    >
                      <div className="space-y-1.5">
                        <h4 className="font-extrabold text-black text-sm sm:text-base">
                          {t(b.title, "Imam Training & Community Leadership Workshop")}
                        </h4>
                        <p className="text-black/80 text-xs sm:text-sm font-medium">
                          {t("সনদ নং:", "Cert No:")} <span className="font-mono font-bold text-emerald-900">{b.certificateCode}</span> • {t("তারিখ:", "Date:")} {t(b.date, "15 — 17 October 2026")}
                        </p>
                      </div>

                      <div className="flex items-center gap-2.5 self-start sm:self-center shrink-0">
                        <Badge className="bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold text-xs px-3 py-1.5">
                          {t("উত্তীর্ণ ও সনদপ্রাপ্ত", "Certified Graduate")}
                        </Badge>
                        <Link href="/portal/certificate">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-9 px-3 text-emerald-900 hover:text-emerald-950 hover:bg-emerald-100/80 rounded-lg text-xs font-bold gap-1 cursor-pointer"
                          >
                            {t("সনদ", "Cert")}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Field Report Modal */}
      {isFieldReportOpen && (
        <FieldReportModal
          onSuccess={(newPoints) => {
            setPoints(newPoints);
            setIsFieldReportOpen(false);
            fetchSession();
          }}
        />
      )}
    </div>
  );
}
