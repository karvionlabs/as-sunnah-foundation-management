"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Users,
  FileCheck2,
  Tv,
  AlertTriangle,
  QrCode,
  Flame,
  ArrowRight,
  TrendingUp,
  MapPin,
  CalendarCheck,
} from "lucide-react";
import { toBengaliNumber } from "@/lib/utils";
import { MOCK_LIVE_FEED, MOCK_STATS } from "@/lib/mock-data";
import { useLanguage } from "@/context/LanguageContext";

export default function AdminDashboardPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            {t("আস-সুন্নাহ কেন্দ্রীয় প্রশাসনিক ড্যাশবোর্ড", "As-Sunnah Central Administrative Dashboard")}
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            {t(
              "সারা দেশের ইমাম প্রশিক্ষণ, অটো-বাছাই, মাঠপর্যায়ের লাইভ রিপোর্ট ও সমন্বয় ব্যবস্থা",
              "Nationwide Imam training, automated screening, live field reports & operational coordination"
            )}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/admin/live-feed">
            <Button className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold gap-2 text-xs">
              <Tv className="h-4 w-4 text-amber-400" />
              {t("লাইভ অ্যাক্টিভিটি ফিড খুলুন", "Open Live Activity Feed")}
            </Button>
          </Link>
        </div>
      </div>

      {/* 4 Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500">
              {t("মোট সার্টিফাইড ইমাম", "Total Certified Imams")}
            </span>
            <div className="p-2 rounded-lg bg-emerald-100 text-emerald-800">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-gray-900">
              {lang === "en" ? MOCK_STATS.imamTrained : toBengaliNumber(MOCK_STATS.imamTrained)}{" "}
              {t("জন", "people")}
            </h3>
            <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3" />{" "}
              {t("৬৪ জেলায় নেটওয়ার্ক সক্রিয়", "Active across 64 districts")}
            </span>
          </div>
        </Card>

        <Card className="border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500">
              {t("আসন্ন ব্যাচ ৪ আবেদন", "Upcoming Batch 4 Applications")}
            </span>
            <div className="p-2 rounded-lg bg-blue-100 text-blue-800">
              <FileCheck2 className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-gray-900">
              {lang === "en" ? "950" : "৯৫০ টি"}
            </h3>
            <span className="text-xs text-blue-700 font-semibold mt-1 block">
              {t("অটো-স্ক্রিনিং চালু আছে", "Auto-screening active")}
            </span>
          </div>
        </Card>

        <Card className="border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500">
              {t("জুমার খুতবা পঠন হার", "Khutbah Delivery Rate")}
            </span>
            <div className="p-2 rounded-lg bg-purple-100 text-purple-800">
              <CalendarCheck className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-gray-900">
              {lang === "en" ? "74%" : "৭৪%"}
            </h3>
            <span className="text-xs text-purple-700 font-semibold mt-1 block">
              {t("লক্ষ্যমাত্রা ৬০% (অর্জিত)", "Target: 60% (Achieved)")}
            </span>
          </div>
        </Card>

        <Card className="border border-red-200 bg-red-50/50 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-red-700">
              {t("নিষ্ক্রিয় ইমাম (Red Flag)", "Inactive Imams (Red Flag)")}
            </span>
            <div className="p-2 rounded-lg bg-red-100 text-red-800">
              <AlertTriangle className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-red-900">
              {lang === "en" ? "22" : "২২ জন"}
            </h3>
            <span className="text-xs text-red-700 font-semibold mt-1 block">
              {t("টানা ৬০ দিন কোনো আপডেট নেই", "No activity in 60+ days")}
            </span>
          </div>
        </Card>
      </div>

      {/* Main Grid: Feed & Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Real-time Live Feed Preview (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
              <h3 className="font-bold text-gray-900 text-base">
                {t("মাঠপর্যায়ের সর্বশেষ লাইভ আপডেট ফিড", "Latest Real-time Field Activity Feed")}
              </h3>
            </div>
            <Link href="/admin/live-feed" className="text-xs text-emerald-700 font-bold hover:underline">
              {t("সবগুলো দেখুন", "View All")}
            </Link>
          </div>

          <div className="space-y-3">
            {MOCK_LIVE_FEED.slice(0, 3).map((feed) => (
              <div
                key={feed.id}
                className="p-3.5 rounded-xl border border-gray-100 hover:border-emerald-200 transition-colors flex items-start gap-3 bg-gray-50/60"
              >
                <div className="h-9 w-9 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center shrink-0 text-xs">
                  {feed.imamName.slice(0, 1)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-gray-900 text-xs sm:text-sm truncate">
                      {feed.imamName}
                    </h4>
                    <span className="text-[11px] text-gray-400 shrink-0">{feed.timeAgo}</span>
                  </div>
                  <p className="text-[11px] text-emerald-800 flex items-center gap-1 font-medium">
                    <MapPin className="h-3 w-3" />
                    {feed.mosqueName}
                  </p>
                  <p className="text-xs text-gray-600 line-clamp-2 mt-1">{feed.description}</p>
                  <div className="pt-1 flex items-center gap-2">
                    <Badge variant="success" className="text-[10px] font-bold">
                      +{lang === "en" ? feed.points : toBengaliNumber(feed.points)}{" "}
                      {t("পয়েন্ট যোগ", "points added")}
                    </Badge>
                    <span className="text-[10px] text-gray-500">
                      {t("বর্তমান মোট পয়েন্ট:", "Current total points:")}{" "}
                      {lang === "en" ? feed.currentTotalPoints : toBengaliNumber(feed.currentTotalPoints)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Operations & Quick Navigation (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <Card className="border border-gray-200 bg-white p-5 shadow-sm space-y-3">
            <h4 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-2">
              {t("দ্রুত প্রশাসনিক অ্যাকশন", "Quick Administrative Actions")}
            </h4>
            <div className="space-y-2">
              <Link href="/admin/applications" className="block">
                <Button variant="outline" className="w-full justify-between text-xs h-10 border-gray-200 hover:bg-emerald-50 hover:text-emerald-900">
                  <span className="flex items-center gap-2">
                    <FileCheck2 className="h-4 w-4 text-emerald-700" />
                    {t("আবেদন অটো-বাছাই ও SMS", "Application Auto-Screening & SMS")}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>

              <Link href="/admin/scanner" className="block">
                <Button variant="outline" className="w-full justify-between text-xs h-10 border-gray-200 hover:bg-emerald-50 hover:text-emerald-900">
                  <span className="flex items-center gap-2">
                    <QrCode className="h-4 w-4 text-emerald-700" />
                    {t("মিলনায়তন ভেন্যু QR স্ক্যানার", "Auditorium Venue QR Scanner")}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>

              <Link href="/admin/trainees" className="block">
                <Button variant="outline" className="w-full justify-between text-xs h-10 border-gray-200 hover:bg-emerald-50 hover:text-emerald-900">
                  <span className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-emerald-700" />
                    {t("গোপন ১-৫ স্টার ট্রেইনি তালিকা", "Confidential 1-5 Star Trainees")}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>

              <Link href="/admin/crm-calls" className="block">
                <Button
                  variant="outline"
                  className="w-full justify-between text-xs h-10 border-2 border-red-300 text-red-800 bg-white hover:bg-red-700 hover:border-red-700 hover:text-white transition-all duration-200 font-bold"
                >
                  <span className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                    {t("নিষ্ক্রিয় ইমাম কল লগ", "Inactive Imams Follow-up Call Log")}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>

              <Link href="/admin/reports" className="block">
                <Button className="w-full justify-between text-xs h-10 bg-emerald-700 hover:bg-emerald-800 text-white font-bold">
                  <span>{t("১-ক্লিকে মাসিক/বার্ষিক PDF রিপোর্ট", "1-Click Monthly/Annual PDF Report")}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </Card>

          {/* Lunar Status Badge */}
          <div className="p-4 rounded-2xl bg-emerald-950 text-white space-y-2">
            <span className="text-[11px] text-emerald-300 font-bold uppercase tracking-wider block">
              {t("বর্তমান চান্দ্রমাস ও আমল", "Current Hijri Month & Deeds")}
            </span>
            <p className="text-base font-bold">
              {t("৮ শা'বান, ১৪৪৮ হিজরি", "8 Sha'ban, 1448 Hijri")}
            </p>
            <p className="text-xs text-emerald-200/80">
              {t(
                "আইয়ামে বীজের রোজা আর বাকি: ৪ দিন। চাঁদ দেখা সমন্বয় সক্রিয় (+০ দিন)।",
                "Ayyam al-Beed fasts remaining: 4 days. Moon sighting adjustment active (+0 days)."
              )}
            </p>
            <Link href="/admin/automations" className="block pt-1">
              <span className="text-xs text-amber-300 underline font-semibold">
                {t("চাঁদ সমন্বয় পরিবর্তন করুন (+১/-১ দিন)", "Adjust Moon Calendar (+1/-1 Day)")}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
