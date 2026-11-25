"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MOCK_EVENTS, MockEvent } from "@/lib/mock-data";
import { ApplicationForm } from "@/components/public/ApplicationForm";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, CheckCircle, ArrowLeft, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  localizeEventTitle,
  localizeDateText,
  formatLocalizedNumber,
  localizeVenue,
  localizeEventDescription,
} from "@/lib/utils";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default function EventDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const { slug } = resolvedParams;
  const { lang, t, formatNum } = useLanguage();
  const [event, setEvent] = useState<MockEvent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/events", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.events)) {
          const found = data.events.find((e: MockEvent) => e.slug === slug);
          setEvent(found || MOCK_EVENTS.find((e) => e.slug === slug) || null);
        } else {
          setEvent(MOCK_EVENTS.find((e) => e.slug === slug) || null);
        }
      })
      .catch(() => {
        setEvent(MOCK_EVENTS.find((e) => e.slug === slug) || null);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (!loading && !event) {
    notFound();
  }

  if (loading || !event) {
    return (
      <div className="py-24 text-center">
        <div className="animate-pulse text-emerald-800 font-semibold">
          {t("ইভেন্ট লোড হচ্ছে...", "Loading event details...")}
        </div>
      </div>
    );
  }

  const getEventCategory = (cat: string) => {
    if (cat === "ইমাম প্রশিক্ষণ") return t("ইমাম প্রশিক্ষণ", "Imam Training");
    if (cat === "মাদ্রাসা পরিচালনা") return t("মাদ্রাসা পরিচালনা", "Madrasa Management");
    if (cat === "ত্রাণ ও পুনর্বাসন") return t("ত্রাণ ও পুনর্বাসন", "Relief & Rehabilitation");
    return cat;
  };

  const dynamicTitle = localizeEventTitle(event.title, lang);
  const formattedDates = event.eventStartDate
    ? `${localizeDateText(event.eventStartDate, lang)}${
        event.eventEndDate ? ` — ${localizeDateText(event.eventEndDate, lang)}` : ""
      }`
    : t("১৫ — ১৭ ডিসেম্বর ২০২৬", "15 — 17 December 2026");

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12">
        <Link
          href="/events"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-950 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("সকল ইভেন্টে ফিরে যান", "Back to all events")}
        </Link>

        {/* Hero Card */}
        <div className="bg-[#f0fdf4] rounded-3xl overflow-hidden border border-emerald-200 shadow-xs mb-8">
          <div className="h-64 sm:h-80 relative bg-emerald-950">
            <img
              src={event.bannerImage}
              alt={event.title}
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-6 sm:p-10">
              <div className="space-y-2 text-white">
                <Badge className="bg-emerald-600 text-white font-bold">
                  {getEventCategory(event.category)}
                </Badge>
                <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                  {dynamicTitle}
                </h1>
              </div>
            </div>
          </div>

          {/* Quick Details Bar */}
          <div className="p-6 bg-emerald-50/50 border-b border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-gray-700">
            <div className="flex items-center gap-2.5">
              <Calendar className="h-5 w-5 text-emerald-700 shrink-0" />
              <div>
                <span className="block text-gray-500 text-[11px]">
                  {t("প্রশিক্ষণ তারিখ", "Training Dates")}
                </span>
                <span className="font-bold">{formattedDates}</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <MapPin className="h-5 w-5 text-emerald-700 shrink-0" />
              <div>
                <span className="block text-gray-500 text-[11px]">
                  {t("ভেন্যু / স্থান", "Venue / Location")}
                </span>
                <span className="font-bold">
                  {lang === "en"
                    ? localizeVenue(event.venue, lang) || "As-Sunnah Auditorium, Dhaka"
                    : event.venue}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Users className="h-5 w-5 text-emerald-700 shrink-0" />
              <div>
                <span className="block text-gray-500 text-[11px]">
                  {t("আসন ক্ষমতা", "Seat Capacity")}
                </span>
                <span className="font-bold">
                  {formatLocalizedNumber(event.seatCapacity, lang)}{" "}
                  {t("জন (বাছাইকৃত)", "Seats (Screening-based)")}
                </span>
              </div>
            </div>
          </div>

          {/* Content Body */}
          <div className="p-6 sm:p-10 space-y-8">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-3">
                {t("উদ্দেশ্য ও সারসংক্ষেপ", "Objectives & Summary")}
              </h2>
              <p className="text-base text-gray-700 leading-relaxed">
                {localizeEventDescription(event.description, lang)}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-emerald-700" />
                  {t("প্রশিক্ষণের প্রধান মডিউল ও কারিকুলাম", "Key Training Modules & Curriculum")}
                </h3>
                <div className="text-sm text-gray-700 whitespace-pre-line leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-200">
                  {t(
                    event.curriculum || "",
                    "1. Modern Friday Khutbah Preparation & Public Speaking\n2. Mosque-based Community Social Reformation\n3. Leadership in Disaster Relief & Volunteer Mobilization\n4. Digital Ethics & Modern Media Engagement for Scholars"
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-emerald-700" />
                  {t("আবেদনের যোগ্যতা ও আবশ্যকীয় শর্তাবলী", "Eligibility & Prerequisites")}
                </h3>
                <div className="text-sm text-gray-700 whitespace-pre-line leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-200">
                  {t(
                    event.requirements || "",
                    "1. Must be an active serving Khatib or Pesh Imam\n2. Educational Qualification: Dawrah-e-Hadith or Fazil/Kamil\n3. Age between 22 and 50 years\n4. Commitment to actively participate in all 3 days of residential training"
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Application Form Section (If upcoming) */}
        {event.isUpcoming && (
          <div id="apply-section" className="space-y-4">
            <div className="text-center max-w-xl mx-auto mb-6">
              <span className="text-xs uppercase tracking-wider font-semibold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                {t("রেজিস্ট্রেশন", "Registration")}
              </span>
              <h2 className="text-2xl font-bold text-gray-900 mt-2">
                {t(
                  "অনলাইনে আবেদনের জন্য নিচের ফর্মটি পূরণ করুন",
                  "Complete the form below to apply online"
                )}
              </h2>
            </div>
            <ApplicationForm
              eventSlug={event.slug}
              eventTitle={dynamicTitle}
              customQuestions={event.customQuestions}
            />
          </div>
        )}
      </div>
    </div>
  );
}
