"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Award,
  LayoutDashboard,
  Tv,
  Users,
  QrCode,
  FileCheck2,
  CalendarDays,
  Moon,
  PhoneCall,
  FileDown,
  ShieldAlert,
  Home,
  LogOut,
  Globe,
  Sliders,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();

  const navItems = [
    { label: t("ড্যাশবোর্ড সারসংক্ষেপ", "Dashboard Summary"), href: "/admin", icon: LayoutDashboard },
    { label: t("লাইভ মনিটরিং স্ক্রিন", "Live Monitoring Screen"), href: "/admin/live-feed", icon: Tv, highlight: true },
    { label: t("ইভেন্ট ও কাস্টম প্রশ্ন", "Events & Custom Questions"), href: "/admin/events", icon: CalendarDays },
    { label: t("আবেদন ও অটো-বাছাই", "Applications & Auto-filter"), href: "/admin/applications", icon: FileCheck2 },
    { label: t("ভেন্যু QR স্ক্যানার", "Venue QR Scanner"), href: "/admin/scanner", icon: QrCode },
    { label: t("ইমাম ও গোপন ৫-স্টার", "Imams & Secret Rating"), href: "/admin/trainees", icon: Users },
    { label: t("রেড-ফ্ল্যাগ ও CRM কল লগ", "Red-Flag & CRM Call Log"), href: "/admin/crm-calls", icon: PhoneCall },
    { label: t("যোগাযোগ ও বার্তা ইনবক্স", "Contact Inquiries"), href: "/admin/contact-messages", icon: MessageSquare },
    { label: t("অটোমেশন ও চাঁদ সমন্বয়", "Automation & Moon Calendar"), href: "/admin/automations", icon: Moon },
    { label: t("ফিচার ফ্ল্যাগ ও মডিউল", "Feature Flags & Modules"), href: "/admin/settings", icon: Sliders, highlight: true },
    { label: t("জরুরি দুর্যোগ টিম", "Emergency Relief Teams"), href: "/admin/relief-teams", icon: ShieldAlert },
    { label: t("১-ক্লিকে PDF রিপোর্ট", "1-Click PDF Report"), href: "/admin/reports", icon: FileDown },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Top Admin Navbar */}
      <header className="bg-emerald-950 text-white sticky top-0 z-40 shadow-md">
        <div className="px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white p-0.5 flex items-center justify-center shadow-xs shrink-0">
              <Image
                src="/images/as-sunnah-logo.png"
                alt="As-Sunnah Foundation"
                width={36}
                height={36}
                className="object-contain"
              />
            </div>
            <div>
              <span className="font-bold text-base block text-white">
                {t("আস-সুন্নাহ কেন্দ্রীয় কার্যালয়", "As-Sunnah Central Office")}
              </span>
              <span className="text-[11px] text-emerald-300 block font-medium">
                {t("প্রশাসনিক কন্ট্রোল কনসোল", "Administrative Control Console")}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Language Toggle in Admin Bar */}
            <div
              role="group"
              aria-label="Language selection"
              className="flex items-center bg-emerald-900 border border-emerald-700/80 rounded-xl p-0.5 text-xs font-bold"
            >
              <button
                type="button"
                onClick={() => setLang("bn")}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  lang === "bn"
                    ? "bg-emerald-600 text-white shadow-xs font-bold"
                    : "text-emerald-300 hover:text-white"
                }`}
              >
                বাং
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  lang === "en"
                    ? "bg-emerald-600 text-white shadow-xs font-bold"
                    : "text-emerald-300 hover:text-white"
                }`}
              >
                EN
              </button>
            </div>

            <Link href="/" target="_blank">
              <Button variant="ghost" size="sm" className="text-emerald-200 hover:text-white text-xs gap-1.5">
                <Home className="h-4 w-4" />
                {t("পাবলিক সাইট", "Public Site")}
              </Button>
            </Link>
            <Link href="/admin/live-feed">
              <Button size="sm" className="bg-amber-600 hover:bg-amber-700 text-white text-xs gap-1.5 font-bold shadow">
                <Tv className="h-3.5 w-3.5" />
                {t("লাইভ বিগ-স্ক্রিন মোড", "Live Big-Screen")}
              </Button>
            </Link>
          </div>
        </div>

        {/* Secondary Admin Menu Bar */}
        <div className="bg-emerald-900/90 border-t border-emerald-800/80 px-4 sm:px-6 overflow-x-auto">
          <nav className="flex items-center space-x-1 py-1.5 text-xs font-semibold whitespace-nowrap">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors ${
                    isActive
                      ? "bg-emerald-700 text-white font-bold shadow-sm"
                      : item.highlight
                      ? "text-amber-300 hover:bg-emerald-800"
                      : "text-emerald-100 hover:bg-emerald-800"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Body */}
      <main className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto w-full">{children}</main>
    </div>
  );
}
