"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  PhoneCall,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Save,
  MessageSquare,
  User,
  MapPin,
} from "lucide-react";
import { toBengaliNumber } from "@/lib/utils";

interface CallLogEntry {
  id: string;
  imamName: string;
  phone: string;
  district: string;
  daysInactive: number;
  lastOutcome?: string;
  callNotes?: string;
  followUpStatus: "PENDING_CALL" | "CALLED_RESOLVED" | "NEEDS_REPLACEMENT";
}

export default function AdminCrmCallsPage() {
  const [logs, setLogs] = useState<CallLogEntry[]>([
    {
      id: "call_1",
      imamName: "মাওলানা আনোয়ার হোসেন",
      phone: "01511000004",
      district: "ফেনী সদর",
      daysInactive: 64,
      lastOutcome: "অসুস্থতার কারণে ২ মাস মসজিদে ছিলেন না",
      callNotes: "ফোন করে খোঁজ নেওয়া হয়েছে। তিনি সুস্থ হয়েছেন এবং আগামী জুমায় আস-সুন্নাহর খুতবা পাঠ করবেন।",
      followUpStatus: "CALLED_RESOLVED",
    },
    {
      id: "call_2",
      imamName: "মাওলানা কায়সার হামিদ",
      phone: "01711000088",
      district: "কুড়িগ্রাম",
      daysInactive: 72,
      followUpStatus: "PENDING_CALL",
    },
    {
      id: "call_3",
      imamName: "হাফেজ মাওলানা মুস্তাক আহমেদ",
      phone: "01811000099",
      district: "সাতক্ষীরা",
      daysInactive: 61,
      followUpStatus: "PENDING_CALL",
    },
  ]);

  const [activeCallId, setActiveCallId] = useState<string | null>(null);
  const [outcomeInput, setOutcomeInput] = useState("");
  const [notesInput, setNotesInput] = useState("");

  const handleSaveLog = (id: string) => {
    setLogs((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              lastOutcome: outcomeInput || "কথা হয়েছে ও সক্রিয় করার ব্যবস্থা গ্রহণ করা হয়েছে",
              callNotes: notesInput || "কেন্দ্রীয় টিম কর্তৃক ফোন কল সম্পন্ন",
              followUpStatus: "CALLED_RESOLVED",
            }
          : item
      )
    );
    setActiveCallId(null);
    setOutcomeInput("");
    setNotesInput("");
    alert("কল নোট সফলভাবে ড্যাশবোর্ডে সংরক্ষিত হয়েছে।");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <PhoneCall className="h-6 w-6 text-red-600" />
          নিষ্ক্রিয় ইমাম (Red Flag) ট্র্যাকিং ও সেন্ট্রাল CRM কল লগ
        </h1>
        <p className="text-xs text-gray-600 mt-1">
          টানা ৬০ দিন সাড়া না দেওয়া ৫–১০% ইমামদের সাথে টেলিফোনে যোগাযোগ ও ফলো-আপ সংরক্ষণের ড্যাশবোর্ড
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border border-red-200 bg-red-50 p-4">
          <span className="text-xs font-semibold text-red-800">মোট রেড-ফ্ল্যাগ নিষ্ক্রিয়</span>
          <h3 className="text-2xl font-extrabold text-red-950 mt-1">{toBengaliNumber(logs.length)} জন</h3>
        </Card>
        <Card className="border border-amber-200 bg-amber-50 p-4">
          <span className="text-xs font-semibold text-amber-800">কল দেওয়া বাকি</span>
          <h3 className="text-2xl font-extrabold text-amber-950 mt-1">
            {toBengaliNumber(logs.filter((l) => l.followUpStatus === "PENDING_CALL").length)} জন
          </h3>
        </Card>
        <Card className="border border-emerald-200 bg-emerald-50 p-4">
          <span className="text-xs font-semibold text-emerald-800">কল সম্পন্ন ও সক্রিয়</span>
          <h3 className="text-2xl font-extrabold text-emerald-950 mt-1">
            {toBengaliNumber(logs.filter((l) => l.followUpStatus === "CALLED_RESOLVED").length)} জন
          </h3>
        </Card>
      </div>

      <div className="space-y-4">
        {logs.map((item) => (
          <Card key={item.id} className="border border-gray-200 bg-white p-5 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-bold">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-base">{item.imamName}</h3>
                  <div className="text-xs text-gray-500 flex items-center gap-2">
                    <span className="font-mono text-gray-700">{item.phone}</span>
                    <span>•</span>
                    <span className="text-emerald-700 font-semibold">{item.district}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Badge variant="destructive" className="text-xs font-bold px-3 py-1">
                  নিষ্ক্রিয়: {toBengaliNumber(item.daysInactive)} দিন
                </Badge>
                {item.followUpStatus === "CALLED_RESOLVED" ? (
                  <Badge variant="success" className="text-xs font-bold">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    কল সম্পন্ন
                  </Badge>
                ) : (
                  <Button
                    onClick={() => setActiveCallId(item.id)}
                    size="sm"
                    className="bg-red-600 hover:bg-red-700 text-white text-xs gap-1.5 h-9"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    ফোন দিন ও লগ করুন
                  </Button>
                )}
              </div>
            </div>

            {/* Saved Outcome Note */}
            {item.lastOutcome && (
              <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 text-xs space-y-1">
                <span className="font-bold text-gray-800 block">সর্বশেষ কলের ফলাফল:</span>
                <p className="text-gray-700 font-medium">{item.lastOutcome}</p>
                <p className="text-gray-500 text-[11px] pt-1">নোট: {item.callNotes}</p>
              </div>
            )}

            {/* Active Call Logging Form */}
            {activeCallId === item.id && (
              <div className="p-4 rounded-xl bg-red-50/50 border border-red-200 space-y-3 animate-in fade-in">
                <h4 className="font-bold text-gray-900 text-xs flex items-center gap-1.5">
                  <MessageSquare className="h-4 w-4 text-red-600" />
                  ফোন কলের ফলাফল ও প্রতিক্রিয়া লিপিবদ্ধ করুন
                </h4>
                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                    কলের ফলাফল (যেমন: অসুস্থ ছিলেন, মসজিদ পরিবর্তন হয়েছে, সক্রিয় আছেন)
                  </label>
                  <Input
                    placeholder="সংক্ষেপে ফলাফল লিখুন..."
                    value={outcomeInput}
                    onChange={(e) => setOutcomeInput(e.target.value)}
                    className="h-9 text-xs bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                    বিস্তারিত নোট বা পরবর্তী পদক্ষেপ
                  </label>
                  <textarea
                    rows={2}
                    placeholder="বিস্তারিত মন্তব্য লিখুন..."
                    value={notesInput}
                    onChange={(e) => setNotesInput(e.target.value)}
                    className="w-full rounded-lg border border-input bg-white p-2 text-xs"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-1">
                  <Button
                    onClick={() => setActiveCallId(null)}
                    size="sm"
                    variant="outline"
                    className="text-xs h-8"
                  >
                    বাতিল
                  </Button>
                  <Button
                    onClick={() => handleSaveLog(item.id)}
                    size="sm"
                    className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs h-8 gap-1"
                  >
                    <Save className="h-3 w-3" />
                    লগ সংরক্ষণ করুন
                  </Button>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
