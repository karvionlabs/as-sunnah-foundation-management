"use client";

import { Users, GraduationCap, Building2, BookOpenCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSystemConfig } from "@/context/SystemConfigContext";
import { toBengaliNumber, toEnglishNumber } from "@/lib/utils";

export function StatsCounter() {
  const { lang, t } = useLanguage();
  const { getSetting } = useSystemConfig();

  const formatStatValue = (val: string, defBn: string, defEn: string) => {
    const raw = val || (lang === "en" ? defEn : defBn);
    return lang === "en" ? toEnglishNumber(raw) : toBengaliNumber(raw);
  };

  const stats = [
    {
      label: t("প্রশিক্ষণপ্রাপ্ত ইমাম ও খতিব", "Trained Imams & Khatibs"),
      value: formatStatValue(getSetting("stats_imams_trained"), "১,২৫০+", "1,250+"),
      sub: t("৬৪ জেলার নির্বাচিত দ্বীনি নেতৃবৃন্দ", "Selected leaders across 64 districts"),
      icon: Users,
    },
    {
      label: t("মাদরাসা মুহতামিম ও শিক্ষক", "Madrasa Principals & Teachers"),
      value: formatStatValue(getSetting("stats_teachers_trained"), "৩০০+", "300+"),
      sub: t("প্রাতিষ্ঠানিক সুশাসন ও ব্যবস্থাপনা", "Institutional governance & management"),
      icon: GraduationCap,
    },
    {
      label: t("অন্যান্য অংশগ্রহণকারী ও ভলান্টিয়ার", "Other Participants & Volunteers"),
      value: formatStatValue(getSetting("stats_volunteers"), "১,৫০০+", "1,500+"),
      sub: t("দাওয়াহ ও সামাজিক কার্যক্রমে সম্পৃক্ত", "Engaged in Dawah & social welfare"),
      icon: Building2,
    },
    {
      label: t("সক্রিয় জুমার খুতবা ও আমল চর্চাকারী", "Active Khutbah Practitioners"),
      value: formatStatValue(getSetting("stats_khutbah_practitioners"), "৫৫০+", "550+"),
      sub: t("সাপ্তাহিক ও মাসিক ফলো-আপে যুক্ত", "Enrolled in weekly & monthly follow-up"),
      icon: BookOpenCheck,
    },
  ];

  return (
    <section className="py-14 bg-white border-y border-stone-200">
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="text-xs uppercase tracking-wider font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full inline-block">
            {t("এক নজরে ধারাবাহিক অগ্রগতি", "Consistent Progress at a Glance")}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-3 leading-snug">
            {t(
              "সারাদেশে আস-সুন্নাহ প্রশিক্ষণ ও সামাজিক নেটওয়ার্ক",
              "As-Sunnah Training & Social Network Nationwide"
            )}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#f0fdf4] border border-emerald-200 shadow-xs hover:shadow-md transition-shadow flex items-start gap-4"
              >
                <div className="p-3 rounded-xl bg-emerald-800 text-white shrink-0 shadow-sm">
                  <Icon className="h-6 w-6 text-emerald-100" />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 font-bangla">
                    {stat.value}
                  </h3>
                  <p className="text-sm font-bold text-gray-800 mt-0.5">
                    {stat.label}
                  </p>
                  <p className="text-xs text-stone-500 mt-0.5">{stat.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
