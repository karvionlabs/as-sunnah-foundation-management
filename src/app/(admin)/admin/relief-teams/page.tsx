"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  ShieldAlert,
  Send,
  Building2,
  MapPin,
  CheckCircle2,
  Phone,
  Flame,
  Users,
  Loader2,
  AlertTriangle,
  Radio,
  Clock,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { toBengaliNumber } from "@/lib/utils";

interface ReliefMosque {
  id: string;
  crisisTitle: string;
  district: string;
  upazila: string;
  mosqueName: string;
  imamName: string;
  phone: string;
  isReadyCenter: boolean;
  shelterCapacity: number;
  status: "READY" | "ALERTED" | "RELIEF_DISPATCHED";
  damageReport?: string;
}

export default function AdminReliefTeamsPage() {
  const [targetDistrict, setTargetDistrict] = useState("ফেনী ও নোয়াখালী");
  const [broadcasting, setBroadcasting] = useState(false);
  const [broadcastSent, setBroadcastSent] = useState(false);
  const [customNotice, setCustomNotice] = useState(
    "বন্যা কবলিত এলাকায় আশ্রয়কেন্দ্র হিসেবে মসজিদ উন্মুক্ত করুন এবং দ্রুত আটকে পড়া মানুষের তালিকা পাঠান।"
  );

  const [reliefCenters, setReliefCenters] = useState<ReliefMosque[]>([
    {
      id: "rel_1",
      crisisTitle: "বন্যা জরুরি ত্রাণ কার্যক্রম ২০২৬",
      district: "ফেনী",
      upazila: "ফুলগাজী",
      mosqueName: "মুন্সীরহাট কেন্দ্রীয় জামে মসজিদ",
      imamName: "মাওলানা আব্দুল বারী",
      phone: "01711000010",
      isReadyCenter: true,
      shelterCapacity: 350,
      status: "READY",
      damageReport: "মসজিদের নিচতলা শুকনো আছে, ২৫০+ মানুষ আশ্রয় নিতে পারবেন।",
    },
    {
      id: "rel_2",
      crisisTitle: "বন্যা জরুরি ত্রাণ কার্যক্রম ২০২৬",
      district: "ফেনী",
      upazila: "পরশুরাম",
      mosqueName: "পরশুরাম বাজার জামে মসজিদ",
      imamName: "মুফতি তাওহীদুল ইসলাম",
      phone: "01811000020",
      isReadyCenter: true,
      shelterCapacity: 400,
      status: "RELIEF_DISPATCHED",
      damageReport: "প্রথম চালানের শুকনা খাবার ও বিশুদ্ধ পানি বিতরণ চলমান।",
    },
    {
      id: "rel_3",
      crisisTitle: "বন্যা জরুরি ত্রাণ কার্যক্রম ২০২৬",
      district: "নোয়াখালী",
      upazila: "সেনবাগ",
      mosqueName: "সেনবাগ উত্তর জামে মসজিদ",
      imamName: "হাফেজ মাওলানা জসীম উদ্দিন",
      phone: "01911000030",
      isReadyCenter: true,
      shelterCapacity: 300,
      status: "READY",
      damageReport: "যুবকদের নিয়ে ভলান্টিয়ার রেসকিউ বোট প্রস্তুত করা হয়েছে।",
    },
    {
      id: "rel_4",
      crisisTitle: "বন্যা জরুরি ত্রাণ কার্যক্রম ২০২৬",
      district: "কুমিল্লা",
      upazila: "বুড়িচং",
      mosqueName: "বুড়িচং কেন্দ্রীয় জামে মসজিদ",
      imamName: "মাওলানা আব্দুর রহমান",
      phone: "01711000001",
      isReadyCenter: true,
      shelterCapacity: 500,
      status: "READY",
      damageReport: "বন্যা দুর্গতদের জন্য খিচুড়ি রান্না ও রান্না করা খাবার বিতরণ কেন্দ্র।",
    },
  ]);

  // Broadcast Emergency Alert (Requirement 7)
  const handleSendSurvey = () => {
    setBroadcasting(true);
    setTimeout(() => {
      setBroadcasting(false);
      setBroadcastSent(true);
      // Update all ready centers to ALERTED
      setReliefCenters((prev) =>
        prev.map((r) => (r.status === "READY" ? { ...r, status: "ALERTED" as const } : r))
      );
    }, 1200);
  };

  const totalShelterCapacity = reliefCenters.reduce((sum, r) => sum + r.shelterCapacity, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <ShieldAlert className="h-6 w-6 text-red-600" />
            দুর্যোগকালীন লোকাল রিলিফ টিম ও মসজিদ আশ্রয়কেন্দ্র অ্যালার্ট
          </h1>
          <p className="text-xs text-gray-600 mt-1">
            বন্যা বা জরুরি পরিস্থিতিতে প্রশিক্ষণপ্রাপ্ত ইমাম ও মসজিদভিত্তিক ত্রাণ কেন্দ্র সক্রিয়করণ কনসোল
          </p>
        </div>

        <Badge variant="destructive" className="text-xs px-3 py-1 font-bold animate-pulse flex items-center gap-1.5 w-fit">
          <Radio className="h-3.5 w-3.5" />
          ইমার্জেন্সি রেসপন্স উইং সক্রিয়
        </Badge>
      </div>

      {/* Emergency Broadcast Card (Requirement 7) */}
      <Card className="border-2 border-red-500 bg-red-950 text-white p-6 sm:p-8 rounded-3xl shadow-xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-red-900 pb-5">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
              <AlertTriangle className="h-4 w-4" />
              জরুরি মেসেজ সম্প্রচার ইঞ্জিন (Emergency Fan-out SMS)
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              টার্গেট এলাকার ইমামদের কাছে ১-ক্লিকে অ্যালার্ট প্রেরণ
            </h3>
            <p className="text-xs text-red-200/90 leading-relaxed max-w-xl">
              দুর্গত জেলার বাছাইকৃত সকল সার্টিফাইড ইমামদের ফোনে তাৎক্ষণিক আশ্রয়কেন্দ্র খোলা ও চাহিদা নিরূপণ ফর্মের লিংক পৌঁছে যাবে।
            </p>
          </div>

          <div className="bg-red-900/80 border border-red-800 p-4 rounded-2xl text-center shrink-0">
            <span className="text-xs text-red-200 block">মোট আশ্রয় ধারণক্ষমতা:</span>
            <span className="text-2xl font-extrabold text-amber-300">
              {toBengaliNumber(totalShelterCapacity)} জন
            </span>
            <span className="text-[10px] text-red-300 block mt-1">
              ({toBengaliNumber(reliefCenters.length)} টি নির্ধারিত মসজিদ)
            </span>
          </div>
        </div>

        {/* Message Input & Dispatch Trigger */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="w-full sm:w-1/3">
              <label className="text-xs font-bold text-red-200 block mb-1">দুর্যোগপূর্ণ টার্গেট জেলা:</label>
              <select
                value={targetDistrict}
                onChange={(e) => setTargetDistrict(e.target.value)}
                className="w-full h-11 text-xs bg-red-900/80 border border-red-700 text-white rounded-xl px-3 font-semibold focus:outline-none"
              >
                <option value="ফেনী ও নোয়াখালী">ফেনী ও নোয়াখালী (বন্যা দুর্গত)</option>
                <option value="কুমিল্লা ও চাঁদপুর">কুমিল্লা ও চাঁদপুর</option>
                <option value="সিলেট ও সুনামগঞ্জ">সিলেট ও সুনামগঞ্জ</option>
                <option value="চট্টগ্রাম ও কক্সবাজার">চট্টগ্রাম ও কক্সবাজার</option>
                <option value="কুড়িগ্রাম ও গাইবান্ধা">কুড়িগ্রাম ও গাইবান্ধা</option>
              </select>
            </div>

            <div className="w-full sm:w-2/3">
              <label className="text-xs font-bold text-red-200 block mb-1">জরুরি নোটিশ বার্তা ও দিকনির্দেশনা:</label>
              <Input
                value={customNotice}
                onChange={(e) => setCustomNotice(e.target.value)}
                className="h-11 text-xs bg-red-900/80 border border-red-700 text-white placeholder:text-red-300"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <span className="text-[11px] text-red-300 flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-amber-300" />
              এসএমএসে স্বয়ংক্রিয়ভাবে ইমামদের ক্ষয়ক্ষতি ও ত্রাণ চাহিদার দ্রুত সার্ভে লিংক যুক্ত থাকবে
            </span>

            <Button
              onClick={handleSendSurvey}
              disabled={broadcasting}
              className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-red-950 font-black text-xs h-11 px-6 gap-2 shadow-lg"
            >
              {broadcasting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              {broadcasting ? "অ্যালার্ট পাঠানো হচ্ছে..." : "১-ক্লিকে জরুরি SMS সম্প্রচার করুন"}
            </Button>
          </div>
        </div>

        {broadcastSent && (
          <div className="p-3.5 bg-red-900 border border-red-700 text-white rounded-2xl text-xs flex items-center gap-2 font-semibold">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            {targetDistrict} জেলার সকল তালিকাভুক্ত ইমামদের মোবাইলে জরুরি অ্যালার্ট ও সার্ভে লিঙ্ক সফলভাবে পাঠানো হয়েছে!
          </div>
        )}
      </Card>

      {/* Mosque Shelter Grid */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Building2 className="h-5 w-5 text-emerald-700" />
            প্রস্তুতকৃত মসজিদ আশ্রয়কেন্দ্র ও দায়িত্বপ্রাপ্ত ইমামদের তালিকা
          </h3>
          <Badge className="bg-emerald-100 text-emerald-900 border-emerald-300 text-xs">
            {toBengaliNumber(reliefCenters.length)} টি কেন্দ্র তালিকাভুক্ত
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reliefCenters.map((item) => (
            <Card key={item.id} className="border border-gray-200 bg-gray-50/60 p-5 rounded-2xl hover:border-emerald-300 transition">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-gray-900 text-base">{item.mosqueName}</h4>
                  </div>
                  <p className="text-xs text-gray-600 flex items-center gap-1 font-semibold">
                    <MapPin className="h-3.5 w-3.5 text-emerald-700" />
                    {item.upazila}, {item.district}
                  </p>
                  <span className="text-xs text-gray-700 block pt-1">
                    দায়িত্বপ্রাপ্ত ইমাম: <b>{item.imamName}</b> ({item.phone})
                  </span>
                </div>

                <div className="text-right space-y-1">
                  <Badge
                    variant={
                      item.status === "RELIEF_DISPATCHED"
                        ? "success"
                        : item.status === "ALERTED"
                        ? "secondary"
                        : "outline"
                    }
                    className="text-xs font-bold"
                  >
                    {item.status === "RELIEF_DISPATCHED"
                      ? "ত্রাণ বিতরণ চলছে"
                      : item.status === "ALERTED"
                      ? "অ্যালার্ট প্রেরিত"
                      : "প্রস্তুত (Ready)"}
                  </Badge>
                  <span className="text-[11px] text-gray-500 block font-semibold">
                    ধারণক্ষমতা: {toBengaliNumber(item.shelterCapacity)} জন
                  </span>
                </div>
              </div>

              {item.damageReport && (
                <div className="mt-3 p-3 bg-white border border-gray-200 rounded-xl text-xs text-gray-700 flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item.damageReport}</span>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
