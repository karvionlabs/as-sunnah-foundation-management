"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  MapPin,
  Users,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import {
  toBengaliNumber,
  toEnglishNumber,
  localizeEventTitle,
  localizeDateText,
  formatLocalizedNumber,
} from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { useSystemConfig } from "@/context/SystemConfigContext";
import { MockEvent } from "@/lib/mock-data";

interface SlideData {
  id: string;
  badge: { bn: string; en: string };
  title: { bn: string; en: string };
  subtitle: { bn: string; en: string };
  dateText: { bn: string; en: string };
  venueText: { bn: string; en: string };
  capacityText: { bn: string; en: string };
  deadlineText: { bn: string; en: string };
  actionHref: string;
  actionText: { bn: string; en: string };
  bgImage: string;
  hasCountdown?: boolean;
}

export function HeroSlider() {
  const { lang, t } = useLanguage();
  const { getSetting } = useSystemConfig();
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [dbEvents, setDbEvents] = useState<MockEvent[]>([]);

  // Fetch dynamic events from Database API on mount
  useEffect(() => {
    let isMounted = true;
    async function loadEvents() {
      try {
        const res = await fetch("/api/events", { cache: "no-store" });
        const data = await res.json();
        if (isMounted && data.success && Array.isArray(data.events)) {
          setDbEvents(data.events);
        }
      } catch (err) {
        console.warn("HeroSlider event fetch fallback:", err);
      }
    }
    loadEvents();
    return () => {
      isMounted = false;
    };
  }, []);

  // Primary event from database (first upcoming event)
  const primaryEvent = dbEvents.find((e) => e.isUpcoming) || dbEvents[0];

  // Dynamic values with system settings fallback
  const heroTitleBn =
    primaryEvent?.title ||
    getSetting(
      "hero_title",
      "দেশব্যাপী ইমাম ও খতিবদের আধুনিক দক্ষতা উন্নয়ন কর্মশালা (ব্যাচ ৫)"
    );
  const heroTitleEn = localizeEventTitle(heroTitleBn, "en");

  const heroSubtitleBn =
    primaryEvent?.description ||
    getSetting(
      "hero_subtitle",
      "সমকালীন প্রেক্ষাপটে জুমার খুতবা প্রস্তুতকরণ, সামাজিক নেতৃত্ব, দাওয়াহ ও দুর্যোগ মোকাবেলায় ইমামদের সমন্বিত আবাসিক প্রশিক্ষণ।"
    );
  const heroSubtitleEn =
    "Comprehensive residential training on contemporary Friday Khutbah preparation, community leadership, Dawah, and disaster response for Imams.";

  const heroDateBn = primaryEvent
    ? `${primaryEvent.eventStartDate} হতে ${primaryEvent.eventEndDate}`
    : getSetting("hero_date_text", "১৫ — ১৭ ডিসেম্বর ২০২৬ (৩ দিনব্যাপী)");
  const heroDateEn = localizeDateText(heroDateBn, "en");

  const heroVenueBn =
    primaryEvent?.venue ||
    getSetting("hero_venue_text", "আস-সুন্নাহ মিলনায়তন, আফতাবনগর, ঢাকা");
  const heroVenueEn = t(heroVenueBn, "As-Sunnah Auditorium, Aftabnagar, Dhaka");

  const seatCap = primaryEvent?.seatCapacity || 160;
  const heroCapacityBn = `${toBengaliNumber(seatCap)} জন নির্বাচিত খতিব ও পেশ ইমাম`;
  const heroCapacityEn = `${toEnglishNumber(seatCap)} Selected Khatibs & Imams`;

  const heroDeadlineBn = primaryEvent?.applicationEnd
    ? `আবেদনের শেষ সময়: ${toBengaliNumber(primaryEvent.applicationEnd)}`
    : getSetting("hero_deadline_text", "আবেদনের শেষ সময়: ০৫ ডিসেম্বর ২০২৬");
  const heroDeadlineEn = primaryEvent?.applicationEnd
    ? `Application Deadline: ${toEnglishNumber(primaryEvent.applicationEnd)}`
    : localizeDateText(heroDeadlineBn, "en");

  const heroActionHref = primaryEvent
    ? `/events/${primaryEvent.slug}`
    : getSetting("hero_action_href", "/events/imam-training-batch-4");

  const slides: SlideData[] = [
    {
      id: "slide_1",
      badge: {
        bn: getSetting("hero_badge_text", "আসন্ন প্রধান আবাসিক প্রশিক্ষণ"),
        en: "Upcoming Prime Residential Training",
      },
      title: { bn: heroTitleBn, en: heroTitleEn },
      subtitle: { bn: heroSubtitleBn, en: heroSubtitleEn },
      dateText: { bn: heroDateBn, en: heroDateEn },
      venueText: { bn: heroVenueBn, en: heroVenueEn },
      capacityText: { bn: heroCapacityBn, en: heroCapacityEn },
      deadlineText: { bn: heroDeadlineBn, en: heroDeadlineEn },
      actionHref: heroActionHref,
      actionText: { bn: "সরাসরি আবেদন করুন", en: "Apply Directly" },
      bgImage: primaryEvent?.bannerImage || "/images/imam-training-group.webp",
      hasCountdown: true,
    },
    {
      id: "slide_2",
      badge: { bn: "প্রাতিষ্ঠানিক কর্মশালা", en: "Institutional Workshop" },
      title: {
        bn: "মাদরাসা পরিচালনা, প্রশাসনিক শৃঙ্খলা ও আর্থিক স্বচ্ছতা সেমিনার",
        en: "Madrasa Administration, Institutional Discipline & Financial Transparency Seminar",
      },
      subtitle: {
        bn: "কওমি ও আলিয়া মাদরাসাসমূহের প্রাতিষ্ঠানিক সুশাসন, আধুনিক হিসাবরক্ষণ এবং পাঠদান পদ্ধতির আধুনিকায়ন বিষয়ক বিশেষ অধিবেশন।",
        en: "Special session on institutional good governance, modern bookkeeping, and teaching methodology for Qawmi & Alia madrasas.",
      },
      dateText: { bn: "২৮ — ২৯ ডিসেম্বর ২০২৬", en: "28 — 29 December 2026" },
      venueText: { bn: "আস-সুন্নাহ অডিটোরিয়াম, ঢাকা", en: "As-Sunnah Auditorium, Dhaka" },
      capacityText: { bn: "২০০ জন মুহতামিম ও দায়িত্বশীল", en: "200 Madrasa Principals & Officials" },
      deadlineText: { bn: "আবেদনের শেষ সময়: ২০ ডিসেম্বর ২০২৬", en: "Application Deadline: 20 Dec 2026" },
      actionHref: "/events/madrasa-management-seminar",
      actionText: { bn: "বিস্তারিত ও আবেদন", en: "Details & Register" },
      bgImage: "/images/madrasa-management-orientation.webp",
      hasCountdown: false,
    },
    {
      id: "slide_3",
      badge: { bn: "মাঠপর্যায়ের স্থায়ী কার্যক্রম", en: "Grassroots Permanent Initiative" },
      title: {
        bn: "মসজিদভিত্তিক সমাজসেবা ও দেশব্যাপী পরিচ্ছন্নতা অভিযান",
        en: "Mosque-based Social Welfare & Nationwide Cleanliness Campaign",
      },
      subtitle: {
        bn: "মসজিদকে সামাজিক সংস্কারের কেন্দ্রবিন্দুতে রূপান্তর করে পরিচ্ছন্নতা, বৃক্ষরোপণ ও জনকল্যাণে ইমামদের কার্যকর ভূমিকা।",
        en: "Transforming mosques into centers of social reformation through hygiene, tree plantation, and welfare initiatives led by Imams.",
      },
      dateText: { bn: "সারা বছর চলমান মাঠপর্যায়ের ফলো-আপ", en: "Year-round active field follow-up" },
      venueText: { bn: "সারাদেশের ৬৪ জেলার রেজিস্টার্ড মসজিদসমূহ", en: "Registered mosques across 64 districts" },
      capacityText: { bn: "১,৫০০+ সক্রিয় প্রশিক্ষণপ্রাপ্ত ইমাম", en: "1,500+ Active trained Imams" },
      deadlineText: { bn: "সরাসরি ট্রেইনি পোর্টালে যুক্ত", en: "Directly linked to Trainee Portal" },
      actionHref: "/portal/auth",
      actionText: { bn: "প্রশিক্ষণার্থী পোর্টাল", en: "Trainee Portal" },
      bgImage: "/images/mosque-cleanliness-campaign.webp",
      hasCountdown: false,
    },
  ];

  // Countdown timer for next major event
  const [timeLeft, setTimeLeft] = useState({
    days: 27,
    hours: 14,
    minutes: 38,
    seconds: 45,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Auto slide change every 7 seconds
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isPaused, slides.length]);

  const slide = slides[current] || slides[0];
  const formatTimerNum = (n: number) =>
    lang === "en" ? String(n).padStart(2, "0") : toBengaliNumber(String(n).padStart(2, "0"));

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative min-h-[580px] lg:min-h-[640px] flex items-center bg-emerald-950 text-white overflow-hidden"
    >
      {/* Background Images with smooth crossfade */}
      {slides.map((s, idx) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === current ? "opacity-75 scale-100" : "opacity-0 scale-105 pointer-events-none"
          }`}
          style={{
            backgroundImage: `url(${s.bgImage})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
            transitionProperty: "opacity, transform",
          }}
        />
      ))}

      {/* Balanced Overlay: Keeps background people visible while preserving text contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/80 via-emerald-950/55 to-emerald-950/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/65 via-transparent to-black/25" />

      {/* Decorative Subtle Islamic Pattern Border Lines */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-emerald-800/60" />

      {/* Main Slide Content */}
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 relative z-10 py-12 lg:py-16">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Official Spec Header & Sub-header */}
          <div className="space-y-1 border-b border-white/10 pb-3">
            <span className="text-xs uppercase tracking-widest font-extrabold text-amber-400 block font-bangla">
              {t("আস-সুন্নাহ ইভেন্ট", "AS-SUNNAH EVENTS")}
            </span>
            <p className="text-xs sm:text-sm text-emerald-200/90 font-medium">
              {t(
                "আস-সুন্নাহ অডিটোরিয়ামে আয়োজিত প্রশিক্ষণ, কর্মশালা, সেমিনার ও অন্যান্য ইভেন্টের ওয়েবসাইট",
                "Official portal for trainings, workshops, seminars, and events held at As-Sunnah Auditorium"
              )}
            </p>
          </div>

          {/* Badge & Meta */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-emerald-800/80 text-emerald-200 border border-emerald-700/80 backdrop-blur-sm">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
              {t(slide.badge.bn, slide.badge.en)}
            </span>
            <span className="text-xs text-amber-300/90 font-medium">
              {t(slide.deadlineText.bn, slide.deadlineText.en)}
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-xl sm:text-3xl lg:text-5xl font-bold tracking-tight text-white leading-snug">
            {t(slide.title.bn, slide.title.en)}
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base lg:text-lg text-emerald-100/85 leading-relaxed max-w-3xl">
            {t(slide.subtitle.bn, slide.subtitle.en)}
          </p>

          {/* Key Facts Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs text-emerald-200/90">
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <Calendar className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>{t(slide.dateText.bn, slide.dateText.en)}</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <MapPin className="h-4 w-4 text-emerald-400 shrink-0" />
              <span className="truncate">{t(slide.venueText.bn, slide.venueText.en)}</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <Users className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>{t(slide.capacityText.bn, slide.capacityText.en)}</span>
            </div>
          </div>

          {/* Bottom Row: Countdown Timer & CTA Button */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            {slide.hasCountdown ? (
              <div>
                <p className="text-xs text-emerald-300 font-medium mb-1.5">
                  {t("আবেদন শুরু হতে আর সময় বাকি:", "Registration countdown:")}
                </p>
                <div className="flex items-center gap-2">
                  <div className="bg-emerald-900/90 border border-emerald-700/80 px-3 py-1.5 rounded-lg text-center min-w-[52px]">
                    <span className="text-lg font-bold text-white block">
                      {formatTimerNum(timeLeft.days)}
                    </span>
                    <span className="text-[10px] text-emerald-300">{t("দিন", "Days")}</span>
                  </div>
                  <span className="text-emerald-500 font-bold">:</span>
                  <div className="bg-emerald-900/90 border border-emerald-700/80 px-3 py-1.5 rounded-lg text-center min-w-[52px]">
                    <span className="text-lg font-bold text-white block">
                      {formatTimerNum(timeLeft.hours)}
                    </span>
                    <span className="text-[10px] text-emerald-300">{t("ঘণ্টা", "Hours")}</span>
                  </div>
                  <span className="text-emerald-500 font-bold">:</span>
                  <div className="bg-emerald-900/90 border border-emerald-700/80 px-3 py-1.5 rounded-lg text-center min-w-[52px]">
                    <span className="text-lg font-bold text-white block">
                      {formatTimerNum(timeLeft.minutes)}
                    </span>
                    <span className="text-[10px] text-emerald-300">{t("মিনিট", "Mins")}</span>
                  </div>
                  <span className="text-emerald-500 font-bold">:</span>
                  <div className="bg-emerald-900/90 border border-emerald-700/80 px-3 py-1.5 rounded-lg text-center min-w-[52px]">
                    <span className="text-lg font-bold text-amber-300 block">
                      {formatTimerNum(timeLeft.seconds)}
                    </span>
                    <span className="text-[10px] text-emerald-300">{t("সেকেন্ড", "Secs")}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-xs text-emerald-300/80">
                <span className="font-semibold block text-emerald-200">
                  {t("আস-সুন্নাহ মিলনায়তন ও মাঠপর্যায়ের সমন্বয়", "As-Sunnah Auditorium & Field Coordination")}
                </span>
                {t(
                  "অংশগ্রহণকারীদের বিনামূল্যে থাকা-খাওয়া ও উপকরণ সরবরাহ",
                  "Complimentary accommodation, meals, and training kits provided for all attendees"
                )}
              </div>
            )}

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Link href={slide.actionHref} className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-bold h-12 px-7 gap-2 shadow-lg rounded-xl text-base">
                  {t(slide.actionText.bn, slide.actionText.en)}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/events" className="hidden sm:inline-block">
                <Button
                  variant="ghost"
                  className="bg-emerald-900/80 hover:bg-emerald-800 text-white hover:text-white border border-emerald-600/80 hover:border-emerald-400 font-bold h-12 px-6 text-sm sm:text-base rounded-xl transition-all shadow-md cursor-pointer"
                >
                  {t("সকল ইভেন্ট", "All Events")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Manual Slide Navigation Buttons */}
      <div className="hidden lg:flex absolute bottom-8 right-8 items-center gap-2 z-20">
        <button
          onClick={() => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)}
          className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
          className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-2 rounded-full transition-all ${
              idx === current ? "w-8 bg-amber-400" : "w-2 bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
