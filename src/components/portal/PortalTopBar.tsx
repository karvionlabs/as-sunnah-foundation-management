"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Award, LogOut, Menu, User, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toBengaliNumber } from "@/lib/utils";

interface PortalTopBarProps {
  traineeName: string;
  points: number;
  onLogout: () => void;
  onToggleMobileMenu?: () => void;
}

export function PortalTopBar({
  traineeName,
  points,
  onLogout,
  onToggleMobileMenu,
}: PortalTopBarProps) {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-md border-b border-stone-200/90 shadow-2xs">
      <div className="w-full px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
        {/* Left: Mobile menu button & Trainee Greetings */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            className="p-2 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-stone-100 lg:hidden cursor-pointer"
            aria-label="Open Sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <div className="h-8 w-8 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 flex items-center justify-center shrink-0">
              <User className="h-4 w-4 text-emerald-700" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] text-stone-500 font-medium block leading-none">
                {t("স্বাগতম,", "Welcome,")}
              </span>
              <span className="text-xs sm:text-sm font-bold text-stone-900 truncate block leading-tight">
                {traineeName || t("প্রশিক্ষণার্থী", "Trainee")}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Clean Vector Points Badge, Language Switcher, Logout */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Points Badge (Clean Vector Icon, NO emoji) */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/90 text-emerald-900 text-xs font-bold shadow-2xs">
            <Award className="h-4 w-4 text-emerald-700 shrink-0" />
            <span className="hidden sm:inline font-semibold text-emerald-800 text-[11px]">
              {t("পয়েন্ট:", "Points:")}
            </span>
            <span className="text-emerald-900 font-extrabold">
              {toBengaliNumber(points)}
            </span>
          </div>

          {/* Bang / EN Switcher */}
          <div className="inline-flex items-center p-0.5 bg-stone-100 border border-stone-200 rounded-xl">
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`px-2 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                lang === "bn"
                  ? "bg-emerald-800 text-white shadow-2xs"
                  : "text-stone-600 hover:text-stone-900 hover:bg-stone-200/60"
              }`}
            >
              বাং
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                lang === "en"
                  ? "bg-emerald-800 text-white shadow-2xs"
                  : "text-stone-600 hover:text-stone-900 hover:bg-stone-200/60"
              }`}
            >
              EN
            </button>
          </div>

          {/* Logout Button (Robust Hover: no text turn white invisible) */}
          <Button
            type="button"
            onClick={onLogout}
            variant="outline"
            className="h-8.5 px-2.5 sm:px-3 text-xs font-bold border border-red-200 bg-red-50 text-red-700 hover:bg-red-600 hover:border-red-600 hover:text-white transition-all duration-150 rounded-xl cursor-pointer gap-1.5 shadow-2xs"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t("লগআউট", "Logout")}</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
