"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import {
  LayoutDashboard,
  FileText,
  Award,
  BookOpen,
  Camera,
  Globe,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

interface PortalSidebarProps {
  onOpenFieldReport?: () => void;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

export function PortalSidebar({
  onOpenFieldReport,
  isOpenMobile = false,
  onCloseMobile,
}: PortalSidebarProps) {
  const pathname = usePathname();
  const { t } = useLanguage();

  const navItems = [
    {
      title: t("ড্যাশবোর্ড", "Dashboard"),
      href: "/portal",
      icon: LayoutDashboard,
      active: pathname === "/portal",
    },
    {
      title: t("সাপ্তাহিক জুমার খুতবা", "Weekly Jumu'ah Khutbah"),
      href: "/portal/resources",
      icon: FileText,
      active: pathname === "/portal/resources",
    },
    {
      title: t("ডিজিটাল সনদপত্র", "Digital Certificate"),
      href: "/portal/certificate",
      icon: Award,
      active: pathname === "/portal/certificate",
    },
    {
      title: t("রিসোর্স লাইব্রেরি", "Resource Library"),
      href: "/portal/resources?tab=library",
      icon: BookOpen,
      active: pathname.startsWith("/portal/resources") && typeof window !== "undefined" && window.location.search.includes("tab=library"),
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* Fixed Sidebar container (w-64) */}
      <aside
        className={`fixed top-0 bottom-0 left-0 w-64 bg-emerald-950 text-white z-50 flex flex-col justify-between border-r border-emerald-900/60 shadow-xl transition-transform duration-300 ease-in-out ${
          isOpenMobile ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo Brand Header */}
          <div className="p-5 border-b border-emerald-900/80 bg-emerald-950/95 flex items-center justify-between">
            <Link href="/portal" className="flex items-center gap-3 group" onClick={onCloseMobile}>
              <div className="h-10 w-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-md shrink-0">
                <Image
                  src="/images/as-sunnah-logo.png"
                  alt="আস-সুন্নাহ ফাউন্ডেশন"
                  width={34}
                  height={34}
                  className="object-contain"
                />
              </div>
              <div className="min-w-0">
                <span className="block font-bold text-sm text-emerald-100 tracking-tight leading-snug truncate">
                  {t("আস-সুন্নাহ ফাউন্ডেশন", "As-Sunnah Foundation")}
                </span>
                <span className="block text-[11px] font-semibold text-emerald-400/90 tracking-wide">
                  {t("প্রশিক্ষণার্থী পোর্টাল", "Trainee Portal")}
                </span>
              </div>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 py-4 px-3 space-y-1.5 overflow-y-auto">
            <div className="px-3 pb-2 text-[10px] uppercase font-bold tracking-wider text-emerald-400/70">
              {t("প্রধান মেনু", "Main Menu")}
            </div>

            {navItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={idx}
                  href={item.href}
                  onClick={onCloseMobile}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-[13px] font-medium transition-all ${
                    item.active
                      ? "bg-emerald-800 text-white font-bold shadow-xs border border-emerald-700/80"
                      : "text-emerald-100/80 hover:bg-emerald-900/80 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`h-4 w-4 ${item.active ? "text-amber-300" : "text-emerald-400"}`} />
                    <span>{item.title}</span>
                  </div>
                  {item.active && <ChevronRight className="h-3.5 w-3.5 text-amber-300" />}
                </Link>
              );
            })}

            {/* Field Report Action Trigger */}
            {onOpenFieldReport && (
              <button
                type="button"
                onClick={() => {
                  if (onCloseMobile) onCloseMobile();
                  onOpenFieldReport();
                }}
                className="w-full mt-2 flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold bg-emerald-900/90 text-emerald-100 hover:bg-emerald-800 hover:text-white border border-emerald-800/80 transition-all text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Camera className="h-4 w-4 text-emerald-300" />
                  <span>{t("মাঠপর্যায়ের কাজের রিপোর্ট", "Field Work Report")}</span>
                </div>
                <span className="text-[10px] bg-emerald-800 text-amber-300 px-1.5 py-0.5 rounded font-bold">
                  +২০
                </span>
              </button>
            )}
          </div>

          {/* Bottom Footer Section */}
          <div className="p-3 border-t border-emerald-900/80 bg-emerald-950 space-y-2">
            {/* Safe SSL & RBAC badge */}
            <div className="px-3 py-2 rounded-xl bg-emerald-900/40 border border-emerald-800/40 flex items-center gap-2 text-[11px] text-emerald-300/90">
              <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
              <span className="truncate">{t("নিরাপদ সেশন সংরক্ষিত", "Secure Session Active")}</span>
            </div>

            {/* Public Site Return Button */}
            <Link
              href="/"
              onClick={onCloseMobile}
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-emerald-200 hover:text-white hover:bg-emerald-900/90 transition-all border border-transparent hover:border-emerald-800"
            >
              <Globe className="h-4 w-4 text-emerald-400" />
              <span>{t("পাবলিক সাইটে ফিরুন", "Return to Public Site")}</span>
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
