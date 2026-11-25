"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  Video,
  ArrowRight,
  ExternalLink,
  Loader2,
  Clock,
  Sparkles,
} from "lucide-react";
import { toBengaliNumber } from "@/lib/utils";

export default function JoinSessionPage() {
  const [status, setStatus] = useState<"RECORDING" | "RECORDED">("RECORDING");
  const [totalPts, setTotalPts] = useState<number>(100);
  const [alreadyRecorded, setAlreadyRecorded] = useState<boolean>(false);
  const [meetingUrl, setMeetingUrl] = useState<string>("https://zoom.us/join");

  useEffect(() => {
    // Automatically record attendance on the backend upon clicking the link
    const recordAttendance = async () => {
      try {
        const res = await fetch("/api/portal/attendance", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        });
        const data = await res.json();
        if (data.success) {
          setTotalPts(data.totalPoints);
          setAlreadyRecorded(!!data.alreadyRecorded);
          if (data.zoomUrl) setMeetingUrl(data.zoomUrl);
        }
      } catch (err) {
        console.error("Attendance record error", err);
      } finally {
        setTimeout(() => setStatus("RECORDED"), 1200);
      }
    };

    recordAttendance();
  }, []);

  const handleLaunchMeeting = () => {
    window.open(meetingUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-950 text-white flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white text-gray-900 rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-6">
        <div className="h-16 w-16 mx-auto rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shadow-inner">
          <Video className="h-8 w-8 text-emerald-800" />
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 border border-emerald-300 px-3.5 py-1 rounded-full">
            ১-ক্লিক ভার্চুয়াল ক্লাসরুম
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 pt-1">
            শায়খ আহমাদুল্লাহর সাথে ত্রৈমাসিক অনলাইন মতবিনিময়
          </h2>
          <p className="text-xs text-gray-500">
            আস-সুন্নাহ ফাউন্ডেশন ডিজিটাল প্রশিক্ষণ অধিবেশন
          </p>
        </div>

        {status === "RECORDING" ? (
          <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
            <Loader2 className="h-8 w-8 text-emerald-700 animate-spin mx-auto" />
            <p className="text-sm font-bold text-emerald-950">
              সিস্টেমে আপনার স্বয়ংক্রিয় উপস্থিতি (Present) কাউন্ট হচ্ছে...
            </p>
            <p className="text-[11px] text-gray-600 leading-relaxed">
              কোনো পৃথক ফর্ম পূরণের প্রয়োজন নেই। লিংকে ক্লিক করার সাথে সাথেই ব্যাকগ্রাউন্ডে আপনার হাজিরা নথিভুক্ত হচ্ছে।
            </p>
          </div>
        ) : (
          <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-300 space-y-4 animate-in fade-in">
            <div className="h-12 w-12 rounded-full bg-emerald-800 text-white flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="h-7 w-7 text-emerald-200" />
            </div>
            <div>
              <p className="text-base font-extrabold text-emerald-950">
                {alreadyRecorded
                  ? "উপস্থিতি পূর্বেই রেকর্ড করা হয়েছে (ডুপ্লিকেট পয়েন্ট রোধ সক্রিয়)"
                  : "হাজিরা সফলভাবে নিশ্চিত হয়েছে! (+২০ পয়েন্ট)"}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                আপনার বর্তমান মোট স্কোর: <b className="text-emerald-800">{toBengaliNumber(totalPts)} পয়েন্ট</b>
              </p>
            </div>

            <div className="pt-2">
              <Button
                onClick={handleLaunchMeeting}
                className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold h-12 gap-2 text-sm shadow-md rounded-xl"
              >
                এখনই জুম মিটিংয়ে যুক্ত হোন
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <Link href="/portal" className="text-emerald-800 font-bold hover:underline">
            ড্যাশবোর্ডে ফিরে যান
          </Link>
          <span className="text-[11px] text-gray-400">
            অটোমেটিক অ্যাটেনডেন্স সিস্টেম
          </span>
        </div>
      </div>
    </div>
  );
}
