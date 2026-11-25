"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  UserCheck,
  User,
  Menu,
  X,
  ShieldCheck,
  Award,
  Flame,
  LogOut,
  LayoutDashboard,
  HeartHandshake,
  Radio,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useSystemConfig } from "@/context/SystemConfigContext";
import { PaymentGatewayModal } from "@/components/public/PaymentGatewayModal";
import { LiveWebinarModal } from "@/components/public/LiveWebinarModal";
import { toBengaliNumber } from "@/lib/utils";

interface HeaderProps {
  isPortal?: boolean;
  points?: number;
  onLogout?: () => void;
}

export function Header({
  isPortal: isPortalProp,
  points: pointsProp,
  onLogout: onLogoutProp,
}: HeaderProps = {}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, setLang } = useLanguage();
  const { isFeatureEnabled } = useSystemConfig();
  const [clickCount, setClickCount] = useState(0);
  const [points, setPoints] = useState<number>(pointsProp ?? 80);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [webinarOpen, setWebinarOpen] = useState(false);

  // Automatically detect portal mode if prop is not explicitly passed
  const isPortal = isPortalProp ?? (pathname.startsWith("/portal") && pathname !== "/portal/auth");

  useEffect(() => {
    if (pointsProp !== undefined) {
      setPoints(pointsProp);
    } else if (isPortal) {
      fetch("/api/trainee/me")
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.trainee?.totalPoints !== undefined) {
            setPoints(data.trainee.totalPoints);
          }
        })
        .catch(() => {});
    }
  }, [pointsProp, isPortal]);

  const handleLangChange = (newLang: "bn" | "en") => {
    setLang(newLang);
  };

  const handleLogoClick = () => {
    const nextCount = clickCount + 1;
    setClickCount(nextCount);
    if (nextCount >= 5) {
      setClickCount(0);
      window.dispatchEvent(new CustomEvent("open-admin-trigger"));
    }
    setTimeout(() => setClickCount(0), 3000);
  };

  const handleLogout = async () => {
    if (onLogoutProp) {
      onLogoutProp();
      return;
    }
    try {
      await fetch("/api/trainee/me", { method: "DELETE" });
      window.location.href = "/portal/auth";
    } catch {
      window.location.href = "/portal/auth";
    }
  };

  // Main navigation items in exact order specified:
  // হোম, আমাদের সম্পর্কে, ইভেন্টসমূহ, নোটিশ, ব্লগ, গ্যালারি, যোগাযোগ
  const navItems = [
    { label: lang === "bn" ? "হোম" : "Home", href: "/" },
    { label: lang === "bn" ? "আমাদের সম্পর্কে" : "About Us", href: "/about" },
    { label: lang === "bn" ? "ইভেন্টসমূহ" : "Events", href: "/events" },
    { label: lang === "bn" ? "নোটিশ" : "Notices", href: "/notices" },
    { label: lang === "bn" ? "ব্লগ" : "Blog", href: "/blog" },
    { label: lang === "bn" ? "গ্যালারি" : "Gallery", href: "/gallery" },
    { label: lang === "bn" ? "যোগাযোগ" : "Contact", href: "/contact" },
  ];

  return (
    <header 
      style={{ backgroundColor: '#e8f7ee' }}
      className="sticky top-0 z-50 w-full border-b-2 border-emerald-300/80 shadow-sm"
    >
      <div className="w-full max-w-[1600px] mx-auto flex h-20 items-center justify-between px-6 md:px-12">
        
        {/* Left Side: Brand Logo + Text AND Desktop Nav Links together with guaranteed separation */}
        <div className="flex items-center gap-2.5 xl:gap-6 min-w-0">
          {/* Brand / Official As-Sunnah Logo & Dynamic Portal Subtitle */}
          <Link href="/" prefetch={true} className="flex items-center gap-2.5 sm:gap-3 shrink-0 group">
            <div
              onClick={handleLogoClick}
              className="relative h-11 w-11 sm:h-13 sm:w-13 shrink-0 flex items-center justify-center p-1 rounded-xl bg-white shadow-2xs border border-emerald-200 group-hover:border-emerald-400 transition-colors duration-150 cursor-pointer"
            >
              <Image
                src="/images/as-sunnah-logo.png"
                alt="আস-সুন্নাহ ফাউন্ডেশন"
                width={52}
                height={52}
                priority
                className="object-contain w-full h-full transition-transform group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col">
              <span className="block text-base sm:text-lg xl:text-xl font-extrabold tracking-tight text-emerald-950 leading-tight">
                {lang === "bn" ? "আস-সুন্নাহ ফাউন্ডেশন" : "As-Sunnah Foundation"}
              </span>
              <span className="block text-[10px] sm:text-xs font-semibold text-emerald-800 leading-tight max-w-[190px] sm:max-w-none truncate sm:overflow-visible">
                {lang === "bn"
                  ? "ইমাম ট্রেনিং অ্যান্ড ইভেন্ট ম্যানেজমেন্ট"
                  : "Imam Training & Event Portal"}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 shrink-0">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={true}
                  onMouseEnter={() => router.prefetch(item.href)}
                  className={`text-xs xl:text-[14px] font-semibold transition-colors duration-150 px-2 xl:px-3.5 py-1.5 xl:py-2 rounded-lg select-none cursor-pointer ${
                    isActive
                      ? "bg-emerald-800 text-white shadow-xs"
                      : "text-emerald-950 hover:bg-emerald-200/70 hover:text-emerald-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Action Elements */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {isPortal ? (
            <>
              {/* Trainee Achieved Points Badge */}
              <Link
                href="/portal"
                className="bg-emerald-50 border border-emerald-200 hover:border-emerald-300 px-2.5 sm:px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer"
                title={lang === "bn" ? "অর্জিত পয়েন্ট" : "Achieved Points"}
              >
                <Award className="h-4 w-4 text-amber-600" />
                <span className="hidden min-[480px]:inline text-xs text-gray-600 font-medium">
                  {lang === "bn" ? "পয়েন্ট:" : "Points:"}
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-emerald-800">
                  {lang === "bn" ? toBengaliNumber(points) : points}
                </span>
              </Link>

              {/* Language Switcher Toggle Pill [বাং | EN] */}
              <div className="hidden min-[420px]:flex items-center bg-gray-50 border border-emerald-200/70 rounded-xl p-0.5 shadow-2xs">
                <button
                  type="button"
                  onClick={() => handleLangChange("bn")}
                  className={`px-2.5 py-1 text-xs rounded-lg font-semibold transition-all cursor-pointer ${
                    lang === "bn"
                      ? "bg-emerald-700 text-white shadow-2xs"
                      : "text-gray-600 hover:text-emerald-800"
                  }`}
                  title="বাংলা ভাষা"
                >
                  বাং
                </button>
                <button
                  type="button"
                  onClick={() => handleLangChange("en")}
                  className={`px-2.5 py-1 text-xs rounded-lg font-semibold transition-all cursor-pointer ${
                    lang === "en"
                      ? "bg-emerald-700 text-white shadow-2xs"
                      : "text-gray-600 hover:text-emerald-800"
                  }`}
                  title="English"
                >
                  EN
                </button>
              </div>

              {/* Portal Logout Button */}
              <Button
                onClick={handleLogout}
                variant="ghost"
                size="sm"
                className="h-10 px-3 bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 hover:text-red-800 font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-2xs transition-all cursor-pointer text-xs"
                title={lang === "bn" ? "লগআউট করুন" : "Logout"}
                aria-label="Portal Logout"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden min-[480px]:inline">
                  {lang === "bn" ? "লগআউট" : "Logout"}
                </span>
              </Button>
            </>
          ) : (
            <>
              {/* Language Switcher Toggle Pill [বাং | EN] */}
              <div className="hidden min-[420px]:flex items-center bg-emerald-50/80 border border-emerald-300 rounded-xl p-0.5 shadow-2xs">
                <button
                  type="button"
                  onClick={() => handleLangChange("bn")}
                  className={`px-2.5 py-1 text-xs rounded-lg font-semibold transition-all cursor-pointer ${
                    lang === "bn"
                      ? "bg-emerald-800 text-white shadow-2xs"
                      : "text-emerald-900 hover:text-emerald-950"
                  }`}
                  title="বাংলা ভাষা"
                >
                  বাং
                </button>
                <button
                  type="button"
                  onClick={() => handleLangChange("en")}
                  className={`px-2.5 py-1 text-xs rounded-lg font-semibold transition-all cursor-pointer ${
                    lang === "en"
                      ? "bg-emerald-800 text-white shadow-2xs"
                      : "text-emerald-900 hover:text-emerald-950"
                  }`}
                  title="English"
                >
                  EN
                </button>
              </div>

              {/* Dynamic Live Webinar Module Trigger */}
              {isFeatureEnabled("live_webinar") && (
                <Button
                  onClick={() => setWebinarOpen(true)}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold gap-1.5 h-10 px-3 rounded-xl shadow-xs text-xs cursor-pointer animate-pulse"
                  title={lang === "bn" ? "লাইভ ওয়েবিনার" : "Live Webinar"}
                >
                  <Radio className="h-4 w-4" />
                  <span className="hidden sm:inline">
                    {lang === "bn" ? "লাইভ ওয়েবিনার" : "Live Webinar"}
                  </span>
                </Button>
              )}

              {/* Dynamic Payment Gateway Module Trigger */}
              {isFeatureEnabled("payment_gateway") && (
                <Button
                  onClick={() => setPaymentOpen(true)}
                  className="bg-pink-600 hover:bg-pink-700 text-white font-bold gap-1.5 h-10 px-3 rounded-xl shadow-xs text-xs cursor-pointer"
                  title={lang === "bn" ? "অনলাইন অনুদান ও ফি" : "Online Donation & Fee"}
                >
                  <HeartHandshake className="h-4 w-4 text-pink-100" />
                  <span className="hidden sm:inline">
                    {lang === "bn" ? "অনলাইন অনুদান / ফি" : "Donation / Fee"}
                  </span>
                </Button>
              )}

              {/* Trainee Portal Login Button */}
              <Link
                href="/portal/auth"
                prefetch={true}
                className="flex items-center"
              >
                <Button
                  className="bg-emerald-800 hover:bg-emerald-900 active:scale-95 transition-transform duration-75 text-white font-bold gap-1.5 sm:gap-2 h-10 px-3 sm:px-4 rounded-xl shadow-xs text-xs sm:text-sm cursor-pointer whitespace-nowrap"
                  title={lang === "bn" ? "প্রশিক্ষণার্থী পোর্টাল লগইন" : "Trainee Portal Login"}
                >
                  <UserCheck className="h-4 w-4 text-emerald-200 shrink-0" />
                  <span>
                    <span className="hidden sm:inline">
                      {lang === "bn" ? "প্রশিক্ষণার্থী পোর্টাল " : "Trainee Portal "}
                    </span>
                    <span>{lang === "bn" ? "লগইন" : "Login"}</span>
                  </span>
                </Button>
              </Link>
            </>
          )}

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="h-10 w-10 flex items-center justify-center rounded-xl text-emerald-950 bg-white border border-emerald-200 hover:bg-emerald-100 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div 
          style={{ backgroundColor: '#e8f7ee' }}
          className="lg:hidden border-t-2 border-emerald-200 px-4 py-4 shadow-lg animate-in slide-in-from-top-2"
        >
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-[15px] font-medium py-2.5 px-3.5 min-h-[44px] flex items-center rounded-xl transition-colors duration-150 select-none ${
                  pathname === item.href
                    ? "bg-emerald-800 text-white font-bold"
                    : "text-emerald-950 hover:bg-emerald-200/70 hover:text-emerald-900"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Mobile Language Switcher (Visible on < 420px) */}
            <div className="flex min-[420px]:hidden items-center justify-between p-2 rounded-xl bg-emerald-100/60 border border-emerald-300/80 mt-1">
              <span className="text-xs font-semibold text-emerald-950">
                {lang === "bn" ? "ভাষা নির্বাচন:" : "Select Language:"}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleLangChange("bn")}
                  className={`px-3 py-1 text-xs rounded-lg font-bold transition-all ${
                    lang === "bn" ? "bg-emerald-800 text-white shadow-xs" : "text-emerald-900 hover:bg-emerald-200/70"
                  }`}
                >
                  বাংলা
                </button>
                <button
                  type="button"
                  onClick={() => handleLangChange("en")}
                  className={`px-3 py-1 text-xs rounded-lg font-bold transition-all ${
                    lang === "en" ? "bg-emerald-800 text-white shadow-xs" : "text-emerald-900 hover:bg-emerald-200/70"
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <div className="pt-3 mt-2 border-t border-emerald-200 flex flex-col gap-2">
              {isPortal ? (
                <>
                  <Link
                    href="/portal"
                    prefetch={true}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Button className="w-full bg-emerald-800 hover:bg-emerald-900 text-white gap-2 rounded-xl h-10 font-bold">
                      <LayoutDashboard className="h-4 w-4" />
                      {lang === "bn" ? "ব্যক্তিগত ড্যাশবোর্ড" : "Personal Dashboard"}
                    </Button>
                  </Link>
                  <Button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleLogout();
                    }}
                    variant="outline"
                    className="w-full bg-red-50 text-red-700 hover:bg-red-700 hover:border-red-700 hover:text-white transition-all duration-200 border-2 border-red-200 rounded-xl h-10 font-bold gap-2 cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    {lang === "bn" ? "লগআউট" : "Logout"}
                  </Button>
                </>
              ) : (
                <>
                  <Link
                    href="/portal/auth"
                    prefetch={true}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Button className="w-full bg-emerald-800 hover:bg-emerald-900 text-white gap-2 rounded-xl h-11 font-bold">
                      <UserCheck className="h-4 w-4" />
                      {lang === "bn"
                        ? "প্রশিক্ষণার্থী পোর্টাল লগইন"
                        : "Trainee Portal Login"}
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Module Modals triggered on click */}
      <PaymentGatewayModal open={paymentOpen} onOpenChange={setPaymentOpen} />
      <LiveWebinarModal open={webinarOpen} onOpenChange={setWebinarOpen} />
    </header>
  );
}
