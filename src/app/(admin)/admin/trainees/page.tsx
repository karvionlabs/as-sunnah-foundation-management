"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  Users,
  Star,
  AlertTriangle,
  PhoneCall,
  Search,
  MapPin,
  Flame,
  CheckCircle2,
  ShieldAlert,
  Save,
  MessageSquare,
  Lock,
  Phone,
  Clock,
  Filter,
} from "lucide-react";
import { toBengaliNumber } from "@/lib/utils";

interface TraineeRecord {
  id: string;
  name: string;
  phone: string;
  mosqueName: string;
  district: string;
  totalPoints: number;
  internalStars: number; // 1 to 5 Stars (Strictly Internal to Admin)
  daysInactive: number;
  isRedFlagged: boolean; // Inactive >= 60 days
  lastActive: string;
  callLog?: {
    date: string;
    outcome: string;
    notes: string;
    status: "PENDING_CALL" | "CALLED_RESOLVED" | "NEEDS_REPLACEMENT";
  };
}

export default function AdminTraineesPage() {
  const [search, setSearch] = useState("");
  const [filterStars, setFilterStars] = useState<string>("ALL");
  const [filterRedFlagOnly, setFilterRedFlagOnly] = useState<boolean>(false);

  // Trainees state with demo records including red flags
  const [trainees, setTrainees] = useState<TraineeRecord[]>([
    {
      id: "trn_1",
      name: "মাওলানা আব্দুর রহমান",
      phone: "01711000001",
      mosqueName: "বায়তুল আমান জামে মসজিদ",
      district: "কুমিল্লা সদর",
      totalPoints: 260,
      internalStars: 5,
      daysInactive: 1,
      isRedFlagged: false,
      lastActive: "আজ সকালে (পরিচ্ছন্নতা অভিযান)",
    },
    {
      id: "trn_2",
      name: "মুফতি জহিরুল ইসলাম",
      phone: "01811000002",
      mosqueName: "চান্দগাঁও কেন্দ্রীয় জামে মসজিদ",
      district: "চট্টগ্রাম",
      totalPoints: 180,
      internalStars: 4,
      daysInactive: 2,
      isRedFlagged: false,
      lastActive: "গতকাল (খুতবা ডাউনলোড)",
    },
    {
      id: "trn_3",
      name: "হাফেজ মাওলানা জাকারিয়া",
      phone: "01911000003",
      mosqueName: "শাহপরাণ জামে মসজিদ",
      district: "সিলেট",
      totalPoints: 110,
      internalStars: 3,
      daysInactive: 4,
      isRedFlagged: false,
      lastActive: "৪ দিন আগে (যুব হালাকা)",
    },
    {
      id: "trn_4",
      name: "মাওলানা আনোয়ার হোসেন",
      phone: "01511000004",
      mosqueName: "কাশিমনগর বাইতুর রহমান মসজিদ",
      district: "ফেনী",
      totalPoints: 15,
      internalStars: 1,
      daysInactive: 64, // > 60 days!
      isRedFlagged: true,
      lastActive: "৬৪ দিন পূর্বে (কোনো সাড়া নেই)",
      callLog: {
        date: "১৫ নভেম্বর ২০২৬",
        outcome: "অসুস্থতার কারণে ২ মাস মসজিদে ছিলেন না",
        notes: "ফোন করে খোঁজ নেওয়া হয়েছে। তিনি সুস্থ হয়েছেন এবং আগামী জুমায় খুতবা পাঠ করবেন।",
        status: "CALLED_RESOLVED",
      },
    },
    {
      id: "trn_5",
      name: "মাওলানা কায়সার হামিদ",
      phone: "01711000088",
      mosqueName: "রৌমারী কেন্দ্রীয় জামে মসজিদ",
      district: "কুড়িগ্রাম",
      totalPoints: 20,
      internalStars: 2,
      daysInactive: 72, // > 60 days!
      isRedFlagged: true,
      lastActive: "৭২ দিন পূর্বে (নিষ্ক্রিয়)",
    },
    {
      id: "trn_6",
      name: "মুফতি মাহমুদুল হাসান",
      phone: "01711000005",
      mosqueName: "মিঠাপুকুর জামে মসজিদ",
      district: "রংপুর",
      totalPoints: 285,
      internalStars: 5,
      daysInactive: 1,
      isRedFlagged: false,
      lastActive: "আজকে (বৃক্ষরোপণ কর্মসূচি)",
    },
  ]);

  // Call Log Modal State
  const [activeCallTrainee, setActiveCallTrainee] = useState<TraineeRecord | null>(null);
  const [callOutcome, setCallOutcome] = useState("");
  const [callNotes, setCallNotes] = useState("");
  const [callStatus, setCallStatus] = useState<"PENDING_CALL" | "CALLED_RESOLVED" | "NEEDS_REPLACEMENT">("CALLED_RESOLVED");

  // Admin star rating update handler (Requirement 3)
  const handleStarChange = (id: string, newStars: number) => {
    setTrainees((prev) =>
      prev.map((t) => (t.id === id ? { ...t, internalStars: newStars } : t))
    );
  };

  // Open call log modal (Requirement 4)
  const handleOpenCallModal = (t: TraineeRecord) => {
    setActiveCallTrainee(t);
    setCallOutcome(t.callLog?.outcome || "");
    setCallNotes(t.callLog?.notes || "");
    setCallStatus(t.callLog?.status || "CALLED_RESOLVED");
  };

  // Save call log note
  const handleSaveCallLog = () => {
    if (!activeCallTrainee) return;
    setTrainees((prev) =>
      prev.map((t) =>
        t.id === activeCallTrainee.id
          ? {
              ...t,
              callLog: {
                date: new Date().toLocaleDateString("bn-BD"),
                outcome: callOutcome || "টেলিফোনে ফলো-আপ সম্পন্ন",
                notes: callNotes || "কেন্দ্রীয় ফলো-আপ টিম কর্তৃক কথা হয়েছে।",
                status: callStatus,
              },
            }
          : t
      )
    );
    setActiveCallTrainee(null);
  };

  const filtered = trainees.filter((t) => {
    const matchesSearch =
      t.name.includes(search) ||
      t.district.includes(search) ||
      t.mosqueName.includes(search) ||
      t.phone.includes(search);

    const matchesStars =
      filterStars === "ALL" ? true : t.internalStars === parseInt(filterStars, 10);

    const matchesRedFlag = filterRedFlagOnly ? t.isRedFlagged : true;

    return matchesSearch && matchesStars && matchesRedFlag;
  });

  const redFlagCount = trainees.filter((t) => t.isRedFlagged).length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Users className="h-6 w-6 text-emerald-700" />
            সারাদেশের প্রশিক্ষিত ইমাম ও ভলান্টিয়ার তালিকা
          </h1>
          <p className="text-xs text-gray-600 mt-1">
            একক প্রোফাইল ডাটাবেজ, গোপন পারফরম্যান্স রেটিং এবং ফলো-আপ কনসোল
          </p>
        </div>

        <Link href="/admin/crm-calls">
          <Button variant="outline" className="border-2 border-red-300 text-red-700 bg-white hover:bg-red-700 hover:border-red-700 hover:text-white transition-all duration-200 text-xs font-bold gap-1.5 h-10 cursor-pointer">
            <PhoneCall className="h-4 w-4" />
            রেড ফ্ল্যাগ কল লগ কনসোল ({toBengaliNumber(redFlagCount)} জন)
          </Button>
        </Link>
      </div>

      {/* Secret Admin Ranking Alert Banner (Requirement 3) */}
      <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 flex items-center gap-3 text-xs text-amber-900 shadow-xs">
        <Lock className="h-5 w-5 text-amber-700 shrink-0" />
        <div>
          <span className="font-bold">⚠️ সম্পূর্ণ গোপন ১-৫ স্টার অ্যাডমিন রেটিং:</span>
          <span className="block text-amber-800 text-[11px] pt-0.5">
            এই স্টার রেটিং শুধুমাত্র কেন্দ্রীয় অ্যাডমিন টিমের অভ্যন্তরীণ পর্যালোচনার জন্য। কোনো প্রশিক্ষণার্থী তাদের পোর্টালে এই রেটিং দেখতে পাবে না।
          </span>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <Card className="border border-gray-200 bg-white shadow-sm p-4 rounded-2xl">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="h-4 w-4 text-gray-400 absolute left-3 top-3" />
            <Input
              placeholder="নাম, ফোন নম্বর, মসজিদ বা জেলা দিয়ে খুঁজুন..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-10 text-xs w-full"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              value={filterStars}
              onChange={(e) => setFilterStars(e.target.value)}
              className="h-10 text-xs border border-gray-300 rounded-xl px-3 bg-white text-gray-700"
            >
              <option value="ALL">সকল স্টার রেটিং</option>
              <option value="5">৫ স্টার (সর্বোচ্চ সক্রিয়)</option>
              <option value="4">৪ স্টার</option>
              <option value="3">৩ স্টার</option>
              <option value="2">২ স্টার</option>
              <option value="1">১ স্টার (মনোযোগ প্রয়োজন)</option>
            </select>

            <Button
              onClick={() => setFilterRedFlagOnly(!filterRedFlagOnly)}
              variant={filterRedFlagOnly ? "destructive" : "outline"}
              className="text-xs h-10 gap-1.5 shrink-0"
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              {filterRedFlagOnly ? "সকল ইমাম দেখুন" : `রেড ফ্ল্যাগ (${toBengaliNumber(redFlagCount)})`}
            </Button>
          </div>
        </div>
      </Card>

      {/* Trainees List Table */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 font-bold">
              <tr>
                <th className="p-4 sm:p-5">প্রশিক্ষণার্থীর নাম ও পদবী</th>
                <th className="p-4 sm:p-5">মসজিদ ও এলাকা</th>
                <th className="p-4 sm:p-5">মোট অর্জিত পয়েন্ট</th>
                <th className="p-4 sm:p-5">গোপন রেটিং (১-৫ স্টার)</th>
                <th className="p-4 sm:p-5">সর্বশেষ সক্রিয়তা ও স্ট্যাটাস</th>
                <th className="p-4 sm:p-5 text-right">পদক্ষেপ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((t) => (
                <tr
                  key={t.id}
                  className={`hover:bg-gray-50/80 transition ${
                    t.isRedFlagged ? "bg-red-50/30" : ""
                  }`}
                >
                  {/* Name & Phone */}
                  <td className="p-4 sm:p-5">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-emerald-800 text-white font-bold flex items-center justify-center text-xs shrink-0">
                        {t.name.charAt(t.name.indexOf(" ") + 1) || "মা"}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
                          {t.name}
                          {t.internalStars === 5 && (
                            <Badge className="bg-amber-100 text-amber-900 text-[10px] px-1.5 py-0 font-bold border-amber-300">
                              টপ পারফর্মার
                            </Badge>
                          )}
                        </h4>
                        <span className="text-gray-500 text-xs font-mono">{t.phone}</span>
                      </div>
                    </div>
                  </td>

                  {/* Mosque & District */}
                  <td className="p-4 sm:p-5 text-gray-700">
                    <span className="font-semibold block">{t.mosqueName}</span>
                    <span className="text-gray-500 text-xs flex items-center gap-1 mt-0.5">
                      <MapPin className="h-3 w-3 text-emerald-700" />
                      {t.district}
                    </span>
                  </td>

                  {/* Total Points */}
                  <td className="p-4 sm:p-5">
                    <div className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg text-emerald-800 font-extrabold text-xs">
                      <Flame className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                      {toBengaliNumber(t.totalPoints)}
                    </div>
                  </td>

                  {/* Secret 1-5 Star Admin Rating (Requirement 3) */}
                  <td className="p-4 sm:p-5">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s}
                          onClick={() => handleStarChange(t.id, s)}
                          title={`রেটিং পরিবর্তন করে ${s} স্টার দিন`}
                          className="p-0.5 hover:scale-125 transition cursor-pointer"
                        >
                          <Star
                            className={`h-4 w-4 ${
                              s <= t.internalStars
                                ? "text-amber-500 fill-amber-500"
                                : "text-gray-300"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <span className="text-[10px] text-gray-400 block pt-0.5">
                      (ক্লিক করে পরিবর্তন করুন)
                    </span>
                  </td>

                  {/* Last Activity & 60-Day Inactive Red Flag (Requirement 4) */}
                  <td className="p-4 sm:p-5">
                    {t.isRedFlagged ? (
                      <div className="space-y-1">
                        <Badge variant="destructive" className="text-[10px] font-bold px-2 py-0.5 flex items-center gap-1 w-fit">
                          <AlertTriangle className="h-3 w-3" />
                          রেড ফ্ল্যাগ: ৬০+ দিন নিষ্ক্রিয়
                        </Badge>
                        <span className="text-[11px] text-red-700 block font-semibold">
                          {t.lastActive}
                        </span>
                      </div>
                    ) : (
                      <div>
                        <span className="text-gray-700 font-medium block">{t.lastActive}</span>
                        <span className="text-[11px] text-emerald-700 flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3" /> নিয়মিত সক্রিয়
                        </span>
                      </div>
                    )}
                  </td>

                  {/* Action: Open Call Log Note */}
                  <td className="p-4 sm:p-5 text-right">
                    <Button
                      onClick={() => handleOpenCallModal(t)}
                      variant={t.isRedFlagged ? "destructive" : "outline"}
                      size="sm"
                      className="text-xs h-8 gap-1.5"
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      কল লগ ও নোট
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Call Log Modal Dialog (Requirement 4) */}
      <Dialog open={!!activeCallTrainee} onOpenChange={(v) => !v && setActiveCallTrainee(null)}>
        <DialogContent className="sm:max-w-lg rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <PhoneCall className="h-5 w-5 text-emerald-700" />
              ফলো-আপ কল লগ ও নোট সংরক্ষণ
            </DialogTitle>
            <DialogDescription className="text-xs text-gray-500">
              {activeCallTrainee?.name} ({activeCallTrainee?.mosqueName}, {activeCallTrainee?.district})
            </DialogDescription>
          </DialogHeader>

          {activeCallTrainee && (
            <div className="space-y-4 pt-2">
              {/* Phone Dial & Warning */}
              <div className="bg-gray-50 border border-gray-200 p-3.5 rounded-2xl flex items-center justify-between text-xs">
                <div>
                  <span className="text-gray-500 block">মোবাইল নম্বর:</span>
                  <a
                    href={`tel:${activeCallTrainee.phone}`}
                    className="font-bold text-emerald-800 text-sm font-mono flex items-center gap-1"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {activeCallTrainee.phone}
                  </a>
                </div>
                {activeCallTrainee.isRedFlagged && (
                  <Badge variant="destructive" className="text-[10px]">
                    নিষ্ক্রিয়তা: {toBengaliNumber(activeCallTrainee.daysInactive)} দিন
                  </Badge>
                )}
              </div>

              {/* Status Select */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">ফলো-আপ ফলাফল স্ট্যাটাস:</label>
                <select
                  value={callStatus}
                  onChange={(e: any) => setCallStatus(e.target.value)}
                  className="w-full text-xs h-10 border border-gray-300 rounded-xl px-3 bg-white"
                >
                  <option value="CALLED_RESOLVED">কথা হয়েছে ও সমাধান হয়েছে (সক্রিয় হবেন)</option>
                  <option value="PENDING_CALL">পুনরায় ফোন করা প্রয়োজন (কল রিসিভ করেননি)</option>
                  <option value="NEEDS_REPLACEMENT">স্থানান্তর / নতুন প্রতিনিধি প্রয়োজন</option>
                </select>
              </div>

              {/* Outcome Reason */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">নিষ্ক্রিয়তার কারণ বা আলোচনার সারসংক্ষেপ:</label>
                <Input
                  value={callOutcome}
                  onChange={(e) => setCallOutcome(e.target.value)}
                  placeholder="যেমন: অসুস্থতার কারণে ২ মাস মসজিদে ছিলেন না"
                  className="text-xs h-10"
                />
              </div>

              {/* Detailed Notes */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">অ্যাডমিন নোট ও ফলো-আপ নির্দেশনা:</label>
                <textarea
                  rows={3}
                  value={callNotes}
                  onChange={(e) => setCallNotes(e.target.value)}
                  placeholder="ফোন করে খোঁজ নেওয়া হয়েছে। আগামী জুমায় খুতবা পাঠ করবেন..."
                  className="w-full text-xs p-3 border border-gray-300 rounded-xl bg-white focus:ring-1 focus:ring-emerald-700 focus:outline-none"
                />
              </div>

              {/* Save Button */}
              <div className="flex items-center justify-end gap-2 pt-2">
                <Button variant="outline" size="sm" onClick={() => setActiveCallTrainee(null)} className="text-xs">
                  বাতিল
                </Button>
                <Button
                  onClick={handleSaveCallLog}
                  size="sm"
                  className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold gap-1.5"
                >
                  <Save className="h-4 w-4" />
                  কল লগ সংরক্ষণ করুন
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
