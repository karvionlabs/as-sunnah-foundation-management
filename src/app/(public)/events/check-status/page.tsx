"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Search, ArrowLeft, CheckCircle2, Clock, QrCode } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function CheckStatusPage() {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<{
    trackingNumber: string;
    candidateName: string;
    eventTitle: string;
    status: "SELECTED" | "PENDING" | "REJECTED";
    hasQrPass: boolean;
  } | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;

    setSearched(true);
    // Mock lookup: if query contains 8941 or similar, show Selected with QR Pass
    if (query.includes("8941") || query.includes("017")) {
      setResult({
        trackingNumber: "ASF-2026-8941",
        candidateName: t("মাওলানা আব্দুর রহমান", "Mawlana Abdur Rahman"),
        eventTitle: t(
          "ইমাম ও খতিবদের আধুনিক দক্ষতা উন্নয়ন কর্মশালা (ব্যাচ ৪)",
          "Nationwide Imam & Khatib Modern Skills Development Workshop (Batch 4)"
        ),
        status: "SELECTED",
        hasQrPass: true,
      });
    } else {
      setResult({
        trackingNumber: query.toUpperCase(),
        candidateName: t("মুহাম্মদ আব্দুল্লাহ", "Muhammad Abdullah"),
        eventTitle: t(
          "ইমাম ও খতিবদের আধুনিক দক্ষতা উন্নয়ন কর্মশালা (ব্যাচ ৪)",
          "Nationwide Imam & Khatib Modern Skills Development Workshop (Batch 4)"
        ),
        status: "PENDING",
        hasQrPass: false,
      });
    }
  };

  return (
    <div className="py-14 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-2xl">
        <Link
          href="/events"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-950 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("ইভেন্ট তালিকায় ফিরে যান", "Back to events")}
        </Link>

        <Card className="border border-gray-200 shadow-sm">
          <CardContent className="p-8 space-y-6">
            <div className="text-center space-y-2">
              <h1 className="text-2xl font-bold text-gray-900">
                {t("আবেদনের বর্তমান অবস্থা যাচাই", "Check Application Status")}
              </h1>
              <p className="text-sm text-gray-600">
                {t(
                  "আপনার আবেদনের সময় প্রাপ্ত ট্র্যাকিং নম্বর অথবা মোবাইল নম্বর লিখুন",
                  "Enter the tracking number or mobile number received during application"
                )}
              </p>
            </div>

            <form onSubmit={handleSearch} className="flex gap-2">
              <Input
                placeholder={t("যেমন: ASF-2026-8941 অথবা 017XXXXXXXX", "e.g. ASF-2026-8941 or 017XXXXXXXX")}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="h-12 text-base"
                required
              />
              <Button
                type="submit"
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold h-12 px-6 shrink-0 gap-2 cursor-pointer"
              >
                <Search className="h-4 w-4" />
                {t("যাচাই করুন", "Verify Status")}
              </Button>
            </form>

            {searched && result && (
              <div className="mt-6 pt-6 border-t border-gray-100 space-y-4 animate-in fade-in">
                <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-gray-500 font-bold">
                      {result.trackingNumber}
                    </span>
                    {result.status === "SELECTED" ? (
                      <Badge variant="success" className="gap-1 font-bold text-xs py-1">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {t("চূড়ান্ত নির্বাচিত", "Final Selected")}
                      </Badge>
                    ) : (
                      <Badge variant="amber" className="gap-1 font-bold text-xs py-1">
                        <Clock className="h-3.5 w-3.5" />
                        {t("প্রাথমিক বাছাই প্রক্রিয়াধীন", "Screening in Progress")}
                      </Badge>
                    )}
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-gray-900">{result.candidateName}</h4>
                    <p className="text-xs text-gray-600 mt-0.5">{result.eventTitle}</p>
                  </div>

                  {result.hasQrPass && (
                    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="space-y-1 text-center sm:text-left">
                        <span className="text-xs font-bold text-emerald-900 block">
                          {t("ডিজিটাল প্রবেশপত্র (QR Pass) প্রস্তুত!", "Digital Entry Pass (QR Pass) Ready!")}
                        </span>
                        <p className="text-[11px] text-emerald-700">
                          {t(
                            "ভেন্যুতে (আস-সুন্নাহ মিলনায়তন) প্রবেশের সময় এই QR কোডটি স্ক্যান করা হবে।",
                            "This QR code will be scanned upon entering the venue (As-Sunnah Auditorium)."
                          )}
                        </p>
                      </div>
                      <div className="p-2 bg-white rounded-lg border border-emerald-300 shrink-0">
                        <QrCode className="h-16 w-16 text-emerald-800" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
