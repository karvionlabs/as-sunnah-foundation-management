"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  QrCode,
  CheckCircle2,
  XCircle,
  Scan,
  UserCheck,
  MapPin,
  Sparkles,
  ArrowLeft,
  Camera,
} from "lucide-react";
import { toBengaliNumber } from "@/lib/utils";

export default function VenueQrScannerPage() {
  const [tokenInput, setTokenInput] = useState("");
  const [scanResult, setScanResult] = useState<{
    success: boolean;
    traineeName: string;
    phone: string;
    mosqueName: string;
    district: string;
    trackingNumber: string;
    timestamp: string;
  } | null>(null);

  const [recentCheckIns, setRecentCheckIns] = useState<any[]>([
    {
      name: "মুফতি জহিরুল ইসলাম",
      phone: "01811XXXXX2",
      district: "চট্টগ্রাম",
      time: "সকাল ০৮:৪৫ মি.",
    },
    {
      name: "হাফেজ মাওলানা জাকারিয়া",
      phone: "01911XXXXX3",
      district: "সিলেট",
      time: "সকাল ০৮:৪২ মি.",
    },
  ]);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tokenInput) return;

    // Simulate instant verification
    const verified = {
      success: true,
      traineeName: "মাওলানা আব্দুর রহমান",
      phone: "01711XXXXX1",
      mosqueName: "বায়তুল আমান জামে মসজিদ",
      district: "কুমিল্লা সদর",
      trackingNumber: "ASF-2026-8941",
      timestamp: new Date().toLocaleTimeString("bn-BD"),
    };

    setScanResult(verified);
    setRecentCheckIns([
      {
        name: verified.traineeName,
        phone: verified.phone,
        district: verified.district,
        time: verified.timestamp,
      },
      ...recentCheckIns,
    ]);
    setTokenInput("");
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <QrCode className="h-6 w-6 text-emerald-700" />
            আস-সুন্নাহ মিলনায়তন ভেন্যু প্রবেশপত্র (QR Pass) স্ক্যানার
          </h1>
          <p className="text-xs text-gray-600 mt-1">
            অডিটোরিয়ামে প্রবেশের সময় নির্বাচিত ইমামদের ডিজিটাল প্রবেশপত্র যাচাই ও তাৎক্ষণিক চেক-ইন
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Scanner Simulation Panel (7 cols) */}
        <div className="md:col-span-7 space-y-4">
          <Card className="border-2 border-emerald-600 bg-white p-6 shadow-md rounded-2xl">
            <div className="text-center space-y-4">
              {/* Camera Scanner Viewport Mock */}
              <div className="relative h-64 bg-emerald-950 rounded-2xl flex flex-col items-center justify-center text-white overflow-hidden border-2 border-emerald-500 shadow-inner">
                <div className="absolute inset-8 border-2 border-dashed border-emerald-400/80 rounded-xl pointer-events-none animate-pulse" />
                <Camera className="h-12 w-12 text-emerald-400 mb-2" />
                <span className="text-xs font-semibold text-emerald-200">
                  ক্যামেরা বা বারকোড স্ক্যানারের সামনে QR কোডটি ধরুন
                </span>
                <span className="text-[10px] text-emerald-400 mt-1">
                  স্বয়ংক্রিয় লেজার স্ক্যানিং সক্রিয়
                </span>
              </div>

              {/* Manual Entry or USB Scanner Input */}
              <form onSubmit={handleVerify} className="flex gap-2">
                <Input
                  placeholder="স্ক্যানার ইনপুট অথবা টোকেন লিখুন..."
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value)}
                  className="h-11 text-xs"
                />
                <Button type="submit" className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs h-11 px-5 shrink-0">
                  যাচাই ও প্রবেশ নিশ্চিত
                </Button>
              </form>
            </div>
          </Card>

          {/* Verification Result Card */}
          {scanResult && (
            <Card className="border border-emerald-300 bg-emerald-50/80 p-5 rounded-2xl shadow-sm animate-in fade-in">
              <div className="flex items-start gap-3.5">
                <div className="h-12 w-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between">
                    <Badge variant="success" className="text-[10px] font-bold">
                      উপস্থিতি নিশ্চিত হয়েছে (Checked-in)
                    </Badge>
                    <span className="text-xs text-gray-500 font-mono">{scanResult.timestamp}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{scanResult.traineeName}</h3>
                  <div className="text-xs text-gray-700 flex flex-wrap gap-2">
                    <span>{scanResult.mosqueName}</span>
                    <span>•</span>
                    <span className="text-emerald-800 font-bold">{scanResult.district}</span>
                    <span>•</span>
                    <span className="font-mono text-gray-500">{scanResult.trackingNumber}</span>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Recent Real-Time Check-In Stream (5 cols) */}
        <div className="md:col-span-5 space-y-4">
          <Card className="border border-gray-200 bg-white p-5 shadow-sm rounded-2xl space-y-3">
            <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-2 flex items-center justify-between">
              <span>আজকের প্রবেশ তালিকা</span>
              <Badge variant="secondary" className="text-[10px] bg-emerald-100 text-emerald-800">
                {toBengaliNumber(recentCheckIns.length)} জন উপস্থিত
              </Badge>
            </h3>

            <div className="space-y-2.5">
              {recentCheckIns.map((ci, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-gray-900 block">{ci.name}</span>
                    <span className="text-gray-500 text-[11px]">{ci.district}</span>
                  </div>
                  <span className="text-emerald-700 font-mono font-semibold text-[11px] bg-emerald-50 px-2 py-0.5 rounded">
                    {ci.time}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
