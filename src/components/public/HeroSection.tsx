"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, ArrowRight, Sparkles } from "lucide-react";
import { toBengaliNumber } from "@/lib/utils";
import { MOCK_EVENTS } from "@/lib/mock-data";

export function HeroSection() {
  const upcomingEvent = MOCK_EVENTS[0]; // Featured Batch 4

  // Countdown timer calculation
  const [timeLeft, setTimeLeft] = useState({
    days: 27,
    hours: 14,
    minutes: 42,
    seconds: 18,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-900 via-emerald-950 to-emerald-950 text-white py-16 lg:py-24">
      {/* Decorative Islamic geometric background overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Badge className="bg-emerald-800/80 text-emerald-200 border-emerald-600 px-4 py-1.5 text-sm inline-flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-400" />
            আস-সুন্নাহ ইভেন্ট ও একাডেমি
          </Badge>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
            আস-সুন্নাহ অডিটোরিয়ামে আয়োজিত{" "}
            <span className="text-emerald-400">প্রশিক্ষণ, কর্মশালা ও সেমিনার</span>
          </h1>

          <p className="text-base sm:text-xl text-emerald-100/90 max-w-2xl mx-auto leading-relaxed">
            সারা দেশের ইমাম, খতিব, শিক্ষক ও ভলান্টিয়ারদের দক্ষতা ও সামাজিক নেতৃত্ব বিকাশে একটি সমন্বিত ডিজিটাল প্ল্যাটফর্ম।
          </p>

          {/* Featured Upcoming Card */}
          <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 shadow-2xl text-left max-w-3xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span className="text-xs uppercase tracking-wider font-semibold text-emerald-300 bg-emerald-800/60 px-3 py-1 rounded-full">
                আসন্ন প্রধান ইভেন্ট
              </span>
              <span className="text-xs text-amber-300 font-medium">
                আবেদনের শেষ তারিখ: {upcomingEvent.applicationEnd}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
              {upcomingEvent.title}
            </h2>

            <p className="text-sm text-emerald-100/80 mb-6 leading-relaxed">
              {upcomingEvent.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-emerald-200 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-emerald-400" />
                <span>তারিখ: ১৫ — ১৭ ডিসেম্বর ২০২৬</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-emerald-400" />
                <span>ভেন্যু: আস-সুন্নাহ মিলনায়তন, ঢাকা</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-emerald-400" />
                <span>আসন সংখ্যা: {toBengaliNumber(upcomingEvent.seatCapacity)} জন (বাছাইভিত্তিক)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>সুবিধা: সম্পূর্ণ ফ্রি আবাসিক প্রশিক্ষণ</span>
              </div>
            </div>

            {/* Countdown Display */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <p className="text-xs text-emerald-300 font-medium mb-1 text-center sm:text-left">
                  আবেদন শুরু হতে আর বাকি:
                </p>
                <div className="flex items-center gap-2 text-center">
                  <div className="bg-emerald-900/80 border border-emerald-700/60 px-3 py-1.5 rounded-lg min-w-[50px]">
                    <span className="text-lg font-bold text-white">{toBengaliNumber(timeLeft.days)}</span>
                    <span className="block text-[10px] text-emerald-300">দিন</span>
                  </div>
                  <span className="text-emerald-400 font-bold">:</span>
                  <div className="bg-emerald-900/80 border border-emerald-700/60 px-3 py-1.5 rounded-lg min-w-[50px]">
                    <span className="text-lg font-bold text-white">{toBengaliNumber(timeLeft.hours)}</span>
                    <span className="block text-[10px] text-emerald-300">ঘণ্টা</span>
                  </div>
                  <span className="text-emerald-400 font-bold">:</span>
                  <div className="bg-emerald-900/80 border border-emerald-700/60 px-3 py-1.5 rounded-lg min-w-[50px]">
                    <span className="text-lg font-bold text-white">{toBengaliNumber(timeLeft.minutes)}</span>
                    <span className="block text-[10px] text-emerald-300">মিনিট</span>
                  </div>
                  <span className="text-emerald-400 font-bold">:</span>
                  <div className="bg-emerald-900/80 border border-emerald-700/60 px-3 py-1.5 rounded-lg min-w-[50px]">
                    <span className="text-lg font-bold text-amber-300">{toBengaliNumber(timeLeft.seconds)}</span>
                    <span className="block text-[10px] text-emerald-300">সেকেন্ড</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <Link href={`/events/${upcomingEvent.slug}`} className="w-full sm:w-auto">
                  <Button className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-base h-12 px-6 shadow-lg gap-2">
                    সরাসরি আবেদন করুন
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
