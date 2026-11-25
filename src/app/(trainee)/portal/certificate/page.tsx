"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PortalSidebar } from "@/components/portal/PortalSidebar";
import { PortalTopBar } from "@/components/portal/PortalTopBar";
import { ArrowLeft, Download, Award, Printer, QrCode } from "lucide-react";
import QRCode from "qrcode";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

export default function CertificatePage() {
  const router = useRouter();
  const { lang, t, formatNum } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [points, setPoints] = useState(220);

  const [certData, setCertData] = useState({
    code: "ASF-CERT-2026-0899",
    traineeNameBn: "মুহাম্মদ আসাদুল্লাহ",
    traineeNameEn: "Muhammad Asadullah",
    courseTitleBn: "দেশব্যাপী ইমাম ও খতিবদের আধুনিক দক্ষতা উন্নয়ন কর্মশালা (ব্যাচ ৩)",
    courseTitleEn: "Nationwide Imam & Khatib Modern Capacity Building Workshop (Batch 3)",
    issueDateBn: "১৭ অক্টোবর ২০২৬",
    issueDateEn: "17 October 2026",
    venueBn: "আস-সুন্নাহ মিলনায়তন, ঢাকা",
    venueEn: "As-Sunnah Auditorium, Dhaka",
    signatoryBn: "শায়খ আহমাদুল্লাহ",
    signatoryEn: "Shaikh Ahmadullah",
    designationBn: "চেয়ারম্যান, আস-সুন্নাহ ফাউন্ডেশন",
    designationEn: "Chairman, As-Sunnah Foundation",
  });

  const [qrUrl, setQrUrl] = useState<string>("");

  useEffect(() => {
    async function loadSession() {
      try {
        const res = await fetch("/api/portal/certificate");
        if (res.status === 401) {
          router.push("/portal/auth?error=login_required");
          return;
        }
        const data = await res.json();
        if (data.success && data.certificate) {
          setCertData((prev) => ({
            ...prev,
            traineeNameBn: data.certificate.traineeName || prev.traineeNameBn,
            courseTitleBn: data.certificate.courseTitle || prev.courseTitleBn,
            code: data.certificate.code || prev.code,
            issueDateBn: data.certificate.issueDate || prev.issueDateBn,
          }));
        }

        const meRes = await fetch("/api/portal/me");
        const meData = await meRes.json();
        if (meData.success && meData.trainee) {
          setPoints(meData.trainee.totalPoints ?? 220);
        }
      } catch (err) {
        console.error("Session fetch failed", err);
      }
    }
    loadSession();
  }, [router]);

  useEffect(() => {
    const verificationUrl = `https://assunnahfoundation.org/verify/certificate?code=${certData.code}`;
    QRCode.toDataURL(verificationUrl, { width: 140, margin: 1, color: { dark: "#064e3b", light: "#ffffff" } })
      .then((url) => setQrUrl(url))
      .catch((err) => console.error(err));
  }, [certData.code]);

  const handlePrint = () => {
    window.print();
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/portal/me", { method: "DELETE" });
      window.location.href = "/portal/auth";
    } catch {
      window.location.href = "/portal/auth";
    }
  };

  const traineeName = lang === "en" ? certData.traineeNameEn : certData.traineeNameBn;
  const courseTitle = lang === "en" ? certData.courseTitleEn : certData.courseTitleBn;
  const issueDate = lang === "en" ? certData.issueDateEn : certData.issueDateBn;
  const venue = lang === "en" ? certData.venueEn : certData.venueBn;
  const signatory = lang === "en" ? certData.signatoryEn : certData.signatoryBn;
  const designation = lang === "en" ? certData.designationEn : certData.designationBn;

  return (
    <div className="min-h-screen bg-stone-100 flex">
      {/* 1. Fixed Left Sidebar */}
      <PortalSidebar
        isOpenMobile={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* 2. Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        <PortalTopBar
          traineeName={traineeName}
          points={points}
          onLogout={handleLogout}
          onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
        />

        <main className="w-full px-4 sm:px-6 md:px-8 py-6 space-y-6 max-w-5xl mx-auto">
          {/* Header Action Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
            <Link
              href="/portal"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-800 hover:text-emerald-950 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{t("ড্যাশবোর্ডে ফিরে যান", "Back to Dashboard")}</span>
            </Link>

            <div className="flex items-center gap-2.5">
              <Button
                onClick={handlePrint}
                variant="outline"
                className="border-2 border-stone-300 text-stone-700 bg-white hover:bg-stone-800 hover:border-stone-800 hover:text-white transition-all duration-200 text-xs font-bold h-9.5 px-3.5 gap-1.5 rounded-xl cursor-pointer shadow-2xs"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>{t("প্রিন্ট / PDF সংরক্ষণ", "Print / Save PDF")}</span>
              </Button>
              <Button
                onClick={handlePrint}
                className="bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold h-9.5 px-4 gap-1.5 rounded-xl cursor-pointer shadow-2xs transition-all"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{t("সনদপত্র ডাউনলোড", "Download Certificate")}</span>
              </Button>
            </div>
          </div>

          {/* Certificate Sheet Display */}
          <div className="bg-white p-8 sm:p-14 rounded-3xl border-8 border-double border-amber-600/70 shadow-xl relative overflow-hidden text-center space-y-6">
            {/* Watermark Logo */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
              <Image
                src="/images/as-sunnah-logo-transparent.png"
                alt="Watermark"
                width={380}
                height={380}
                className="object-contain"
              />
            </div>

            <div className="space-y-2 relative z-10">
              <div className="h-20 w-20 mx-auto rounded-2xl bg-white p-1 flex items-center justify-center shadow-md border border-emerald-100">
                <Image
                  src="/images/as-sunnah-logo.png"
                  alt="আস-সুন্নাহ ফাউন্ডেশন"
                  width={70}
                  height={70}
                  className="object-contain"
                />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-emerald-950">
                {t("আস-সুন্নাহ ফাউন্ডেশন", "As-Sunnah Foundation")}
              </h2>
              <p className="text-xs text-stone-500 uppercase tracking-widest font-semibold">
                AS-SUNNAH FOUNDATION TRAINING ACADEMY
              </p>
            </div>

            <div className="pt-2 relative z-10">
              <span className="text-xs uppercase tracking-wider font-extrabold text-amber-800 bg-amber-50 border border-amber-300 px-5 py-1.5 rounded-full">
                {t("প্রশিক্ষণ সমাপ্তি ডিজিটাল সনদপত্র", "Training Completion Digital Certificate")}
              </span>
            </div>

            <div className="space-y-4 max-w-2xl mx-auto relative z-10 pt-2">
              <p className="text-sm text-stone-600">
                {t("এতদ্বারা প্রত্যয়ন করা যাচ্ছে যে,", "This is to certify that,")}
              </p>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-stone-900 border-b-2 border-emerald-700/30 pb-3 inline-block px-8">
                {traineeName}
              </h3>
              <p className="text-sm text-stone-700 leading-relaxed pt-2">
                {t(
                  "আস-সুন্নাহ ফাউন্ডেশনের অধীনে আয়োজিত",
                  "has actively participated and successfully completed all theoretical sessions and field workshops of"
                )}{" "}
                <br />
                <b className="text-emerald-900 text-base font-bold">{courseTitle}</b>
                {t(
                  "-এ সক্রিয়ভাবে অংশগ্রহণ করে সমস্ত সেশন এবং মাঠপর্যায়ের কর্মশালা সফলতার সাথে সম্পন্ন করেছেন।",
                  " organized under As-Sunnah Foundation."
                )}
              </p>
            </div>

            <div className="pt-8 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-stone-600 relative z-10 items-end">
              <div className="text-left">
                <span className="block font-bold text-stone-800">
                  {t("তারিখ ও স্থান:", "Date & Venue:")}
                </span>
                <span className="text-stone-700">{issueDate}</span>
                <span className="block text-[11px] text-stone-500">{venue}</span>
              </div>

              <div className="flex flex-col items-center justify-center">
                {qrUrl ? (
                  <img src={qrUrl} alt="Verification QR" className="h-20 w-20 border border-emerald-200 p-1 rounded-lg shadow-xs bg-white" />
                ) : (
                  <div className="h-20 w-20 bg-stone-100 flex items-center justify-center rounded-lg">
                    <QrCode className="h-8 w-8 text-stone-400" />
                  </div>
                )}
                <span className="text-[10px] text-emerald-800 font-mono mt-1 font-bold">
                  {certData.code}
                </span>
                <span className="text-[9px] text-stone-500">
                  {t("স্ক্যান করে সনদ যাচাই করুন", "Scan QR to verify certificate")}
                </span>
              </div>

              <div className="text-right">
                <div className="h-10 border-b border-stone-400 max-w-[160px] ml-auto mb-1 flex items-end justify-center font-serif text-emerald-950 font-bold italic text-lg">
                  Ahmadullah
                </div>
                <span className="font-bold text-stone-900 block">{signatory}</span>
                <span className="text-[11px] text-stone-500 block">{designation}</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
