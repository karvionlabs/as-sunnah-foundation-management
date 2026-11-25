"use client";

import { AlertTriangle, ArrowRight, HeartHandshake, ShieldAlert, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { useSystemConfig } from "@/context/SystemConfigContext";
import { useLanguage } from "@/context/LanguageContext";

export function EmergencyReliefBanner() {
  const { getSetting } = useSystemConfig();
  const { t } = useLanguage();
  const [dismissed, setDismissed] = useState(false);

  const isEnabled = getSetting("emergency_relief_banner", "true") === "true";

  if (!isEnabled || dismissed) return null;

  return (
    <aside
      aria-label="জরুরি ত্রাণ ঘোষণা"
      className="bg-gradient-to-r from-emerald-950 via-[#064e3b] to-emerald-950 text-white px-2.5 py-1.5 sm:px-4 sm:py-2.5 shadow-md relative z-40 transition-colors border-b border-amber-500/30"
    >
      <div className="w-full max-w-[1600px] mx-auto flex flex-row items-center justify-between gap-2 sm:gap-3 text-[11px] sm:text-sm px-2 sm:px-6 md:px-12">
        <div className="flex items-center gap-1.5 sm:gap-2.5 font-medium min-w-0 flex-1">
          <span className="p-1 rounded-md sm:rounded-lg bg-amber-400/20 text-amber-300 shrink-0">
            <ShieldAlert className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-400" />
          </span>
          <span className="truncate text-[11px] sm:text-sm">
            <strong className="font-bold text-amber-300 sm:underline sm:decoration-amber-400/60 mr-1.5">
              <span className="hidden sm:inline">
                {t("জাতীয় জরুরি দুর্যোগ নোটিশ:", "National Emergency Notice:")}
              </span>
              <span className="sm:hidden">{t("জরুরি নোটিশ:", "Notice:")}</span>
            </strong>
            <span className="hidden md:inline">
              {t(
                "বন্যা ও প্রাকৃতিক দুর্যোগে ক্ষতিগ্রস্ত পরিবারসমূহে আস-সুন্নাহ ফাউন্ডেশনের জরুরি ত্রাণ সহায়তা কর্মসূচি সক্রিয় রয়েছে।",
                "As-Sunnah Foundation emergency relief and medical operations are currently active for disaster victims."
              )}
            </span>
            <span className="md:hidden">
              {t(
                "আস-সুন্নাহ জরুরি ত্রাণ সহায়তা কর্মসূচি সক্রিয় রয়েছে।",
                "As-Sunnah emergency relief operations are active."
              )}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <Link
            href="/events"
            className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:px-3 sm:py-1 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-[11px] sm:text-xs rounded-md sm:rounded-lg shadow-xs transition-colors shrink-0"
          >
            <HeartHandshake className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span className="hidden sm:inline">
              {t("ত্রাণ টিমে ইমাম ভলান্টিয়ার যুক্ত হোন", "Join Relief Volunteer Team")}
            </span>
            <span className="sm:hidden">{t("যুক্ত হোন", "Join")}</span>
            <ArrowRight className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
          </Link>
          <button
            onClick={() => setDismissed(true)}
            className="p-1 hover:bg-white/10 rounded text-emerald-200/80 hover:text-white transition-colors shrink-0"
            title="Dismiss"
          >
            <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
