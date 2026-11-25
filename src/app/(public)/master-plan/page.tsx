"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Printer, ArrowLeft, CheckCircle2, ShieldCheck, Sparkles, Layers, Cpu, Database, Calendar } from "lucide-react";
import Link from "next/link";

export default function MasterPlanPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-stone-50 min-h-screen py-10 print:py-0 print:bg-white text-gray-900 font-sans">
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 space-y-8">
        
        {/* Navigation & Action Bar */}
        <div className="flex items-center justify-between print:hidden">
          <Link href="/">
            <Button
              variant="outline"
              className="gap-2 border-2 border-stone-300 text-stone-700 bg-white hover:bg-emerald-800 hover:border-emerald-800 hover:text-white transition-all duration-200 font-bold rounded-xl cursor-pointer shadow-2xs"
            >
              <ArrowLeft className="h-4 w-4" /> হোমপেজে ফিরুন
            </Button>
          </Link>
          <Button onClick={handlePrint} className="bg-emerald-800 hover:bg-emerald-900 text-white gap-2 font-semibold shadow">
            <Printer className="h-4 w-4" /> প্রিন্ট / PDF সংরক্ষণ করুন
          </Button>
        </div>

        {/* Header Hero Banner */}
        <div className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-950 text-white p-8 sm:p-10 rounded-3xl shadow-xl space-y-4 border border-emerald-800/50 print:border-none print:shadow-none print:bg-emerald-950">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-emerald-700 text-emerald-100 border-none px-3 py-1 font-semibold text-xs">
              অনুমোদিত টেকনিক্যাল ব্লুপ্রিন্ট
            </Badge>
            <Badge className="bg-amber-400 text-amber-950 border-none px-3 py-1 font-bold text-xs">
              ভার্সন ১.০ (অফিসিয়াল)
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-snug">
            আস-সুন্নাহ ফাউন্ডেশন — ইভেন্ট ম্যানেজমেন্ট ও প্রশিক্ষণপ্রাপ্ত ইমাম-ভলান্টিয়ার প্ল্যাটফর্ম
          </h1>
          <p className="text-emerald-200 text-sm sm:text-base leading-relaxed">
            মাস্টার আর্কিটেকচার, স্কিল ফ্রেমওয়ার্ক ও পূর্ণাঙ্গ বাস্তবায়ন পরিকল্পনা (Executive Implementation Blueprint)
          </p>
        </div>

        {/* Section 1: Executive Summary */}
        <Card className="rounded-2xl border border-emerald-200 shadow-xs bg-[#f0fdf4]">
          <CardContent className="p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-emerald-900">
              <Sparkles className="h-5 w-5 text-emerald-700" />
              <h2 className="text-xl sm:text-2xl font-bold">১. এক্সিকিউটিভ সামারি (Executive Summary)</h2>
            </div>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              আস-সুন্নাহ ফাউন্ডেশন দেশব্যাপী ইমাম, খতিব, মাদরাসা শিক্ষক ও স্বেচ্ছাসেবী আলেমদের দক্ষতা উন্নয়ন ও সমাজ বিনির্মাণে বিভিন্ন প্রশিক্ষণ কর্মশালা পরিচালনা করে থাকে। প্রশিক্ষণ চলাকালীন অংশগ্রহণকারীদের প্রবল আগ্রহ থাকলেও প্রশিক্ষণ পরবর্তী ধারাবাহিক ফলো-আপের অভাবে মাঠপর্যায়ের সামাজিক রূপান্তর পুরোপুরি ধরে রাখা সম্ভব হচ্ছিল না।
            </p>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              এই চ্যালেঞ্জকে স্থায়ীভাবে দূর করতে আমরা একটি **সমন্বিত ৩-স্তরবিশিষ্ট (3-Tier Integrated)** স্বয়ংক্রিয় ডিজিটাল প্ল্যাটফর্মের স্থাপত্য ও কর্মপরিকল্পনা তৈরি করেছি। এটি সাধারণ কোনো ইভেন্ট ওয়েবসাইট নয়; বরং এটি একটি **২৪/৭ দাওয়াহ ও সোশ্যাল অ্যাক্টিভিটি ইঞ্জিন**, যা কেন্দ্রীয় কার্যালয়ের সাথে প্রান্তিক ইমামদের সার্বক্ষণিক সংযুক্ত রাখবে।
            </p>
          </CardContent>
        </Card>

        {/* Section 2: 3-Tier Architecture */}
        <Card className="rounded-2xl border border-emerald-200 shadow-xs bg-[#f0fdf4]">
          <CardContent className="p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-2.5 text-emerald-900">
              <Layers className="h-5 w-5 text-emerald-700" />
              <h2 className="text-xl sm:text-2xl font-bold">২. প্রকল্পের ৩-স্তরবিশিষ্ট আর্কিটেকচার (3-Tier Architecture)</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Tier 1 */}
              <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-100 space-y-3">
                <Badge className="bg-emerald-800 text-white font-bold text-xs">স্তর ১</Badge>
                <h3 className="font-bold text-base text-emerald-950">পাবলিক ওয়েবসাইট ও ট্রেইনি পোর্টাল</h3>
                <ul className="text-xs text-stone-700 space-y-2 list-disc list-inside">
                  <li>পাসওয়ার্ড ছাড়া সরাসরি আবেদন ও ওটিপি অটো-ফিল</li>
                  <li>তাত্ক্ষণিক ডিজিটাল কিউআর পাস জেনারেশন</li>
                  <li>ম্যাজিক লিংক ও ৬-সংখ্যার এসএমএস ওটিপি লগইন</li>
                  <li>১-ক্লিকে জুমে স্বয়ংক্রিয় হাজিরা রেকর্ড</li>
                  <li>ফিল্ড রিপোর্ট সাবমিশন ও ডিজিটাল সনদ</li>
                </ul>
              </div>

              {/* Tier 2 */}
              <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-100 space-y-3">
                <Badge className="bg-amber-700 text-white font-bold text-xs">স্তর ২</Badge>
                <h3 className="font-bold text-base text-amber-950">২৪/৭ অটোমেশন ইঞ্জিন</h3>
                <ul className="text-xs text-stone-700 space-y-2 list-disc list-inside">
                  <li>প্রতি মঙ্গলবার সকালে গবেষণাভিত্তিক খুতবা পুশ</li>
                  <li>সোম, বৃহস্পতি ও আইয়ামে বীজের রোজা রিমাইন্ডার</li>
                  <li>জাতীয় চাঁদ দেখা কমিটির সাথে +১/-১ দিন সমন্বয়</li>
                  <li>দুর্যোগে ২-ওয়ে এসএমএস আশ্রয়কেন্দ্র প্রস্তুতি</li>
                  <li>স্বয়ংক্রিয় পয়েন্ট ও নিষ্ক্রিয়তা অডিট শিডিউলার</li>
                </ul>
              </div>

              {/* Tier 3 */}
              <div className="p-5 rounded-2xl bg-stone-100/70 border border-stone-200 space-y-3">
                <Badge className="bg-stone-800 text-white font-bold text-xs">স্তর ৩</Badge>
                <h3 className="font-bold text-base text-stone-950">হেডকোয়ার্টার্স কমান্ড কনসোল</h3>
                <ul className="text-xs text-stone-700 space-y-2 list-disc list-inside">
                  <li>হেডকোয়ার্টারের বড় স্ক্রিনের জন্য লাইভ ফটো ফিড</li>
                  <li>আবেদন অটো-স্ক্রিনিং ও বাল্ক এসএমএস ডিসপ্যাচ</li>
                  <li>ভেন্যু প্রবেশদ্বারে মোবাইল ক্যামেরা দিয়ে কিউআর স্ক্যান</li>
                  <li>শতভাগ গোপন অভ্যন্তরীণ ১-৫ স্টার মূল্যায়ন</li>
                  <li>৬০ দিনের নিষ্ক্রিয়তায় রেড-ফ্ল্যাগ ও সিআরএম কল লগ</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 3: Specialized Skills */}
        <Card className="rounded-2xl border border-emerald-200 shadow-xs bg-[#f0fdf4]">
          <CardContent className="p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-emerald-900">
              <Cpu className="h-5 w-5 text-emerald-700" />
              <h2 className="text-xl sm:text-2xl font-bold">৩. ব্যবহৃত স্পেশালাইজড স্কিলসমূহ (Specialized Skills)</h2>
            </div>
            
            <div className="divide-y divide-stone-100">
              <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="font-bold text-sm text-emerald-950">speckit-constitution</span>
                <span className="text-xs text-stone-600">৩-স্তরের স্থাপত্য ও গোপনীয়তা নিশ্চিতকরণ নীতিমালা প্রণয়ন</span>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="font-bold text-sm text-emerald-950">speckit-plan & speckit-tasks</span>
                <span className="text-xs text-stone-600">প্রপোজালের প্রতিটি বিষয় ৫৭টি ধারাবাহিক টাস্কে (T001–T057) বিন্যাস</span>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="font-bold text-sm text-emerald-950">brand-identity</span>
                <span className="text-xs text-stone-600">আস-সুন্নাহর অফিসিয়াল ফরেস্ট গ্রিন, অফ-হোয়াইট প্যালেট ও লোগো ব্র্যান্ডিং</span>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="font-bold text-sm text-emerald-950">ui-ux-pro-max</span>
                <span className="text-xs text-stone-600">কোনো এআই স্লপ ছাড়া পরিচ্ছন্ন ইসলামিক ও মার্জিত ডিজাইন, হিন্দ শিলিগুড়ি ফন্ট</span>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="font-bold text-sm text-emerald-950">appsec-testing & hardening</span>
                <span className="text-xs text-stone-600">গোপন রেটিং সুরক্ষা, রেট লিমিটিং, সিকিউর সেশন ও সিএসপি হেডার্স</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 4: Tech Stack */}
        <Card className="rounded-2xl border border-emerald-200 shadow-xs bg-[#f0fdf4]">
          <CardContent className="p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-emerald-900">
              <Database className="h-5 w-5 text-emerald-700" />
              <h2 className="text-xl sm:text-2xl font-bold">৪. টেকনোলজি স্ট্যাক ও ডাটাবেস (Tech Stack)</h2>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                <span className="block text-xs text-stone-500 font-semibold">ফ্রেমওয়ার্ক</span>
                <span className="font-extrabold text-sm text-emerald-950 mt-1 block">Next.js 15+ (App Router)</span>
              </div>
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                <span className="block text-xs text-stone-500 font-semibold">টাইপ সেফটি</span>
                <span className="font-extrabold text-sm text-emerald-950 mt-1 block">TypeScript 5</span>
              </div>
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                <span className="block text-xs text-stone-500 font-semibold">ডাটাবেস ও ওআরএম</span>
                <span className="font-extrabold text-sm text-emerald-950 mt-1 block">PostgreSQL + Prisma</span>
              </div>
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                <span className="block text-xs text-stone-500 font-semibold">এসএমএস গেটওয়ে</span>
                <span className="font-extrabold text-sm text-emerald-950 mt-1 block">SSL Wireless SMS API</span>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider block mb-2">ডাটাবেস টেবিলসমূহ (১৬টি রিলেশনাল মডেল):</span>
              <p className="text-xs text-stone-700 bg-stone-50 p-3 rounded-xl border border-stone-200 leading-relaxed font-mono">
                User, TraineeProfile, Event, Application, Attendance, FieldReport, Resource, ResourceAccessLog, Certificate, CallLog, LunarSyncConfig, DisasterReliefTeam, Notice, Blog, GalleryItem, TrainerProfile
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Section 5: Unique Innovations */}
        <Card className="rounded-2xl border border-emerald-200 shadow-xs bg-[#f0fdf4]">
          <CardContent className="p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-emerald-900">
              <ShieldCheck className="h-5 w-5 text-emerald-700" />
              <h2 className="text-xl sm:text-2xl font-bold">৫. বিশেষ প্রযুক্তিগত উদ্ভাবনসমূহ (Key Innovations)</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-stone-200 space-y-1.5">
                <h4 className="font-bold text-sm text-emerald-950 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                  পাসওয়ার্ডহীন গ্রামীণ ইমাম ইন্টারফেস
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  ইমামদের জটিল পাসওয়ার্ড মনে রাখার ঝামেলা নেই; ফোনে এসএমএস ওটিপি বা ম্যাজিক লিংকে এক ক্লিকেই লগইন।
                </p>
              </div>

              <div className="p-4 rounded-xl border border-stone-200 space-y-1.5">
                <h4 className="font-bold text-sm text-emerald-950 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                  শতভাগ গোপন ৫-স্টার মূল্যায়ন
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  কর্তৃপক্ষের নিজস্ব ১-৫ স্টার রেটিং ট্রেইনিদের কাছে সম্পূর্ণ অদৃশ্য, যাতে সম্পর্কের মর্যাদা অক্ষুণ্ণ থাকে।
                </p>
              </div>

              <div className="p-4 rounded-xl border border-stone-200 space-y-1.5">
                <h4 className="font-bold text-sm text-emerald-950 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                  চন্দ্র পঞ্জিকার ম্যানুয়াল সিঙ্ক (+১/-১ দিন)
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  বাংলাদেশের জাতীয় চাঁদ দেখা কমিটির ঘোষণার সাথে হিজরি তারিখের শতভাগ মিল রাখতে অ্যাডমিন ওভাররাইড কন্ট্রোল।
                </p>
              </div>

              <div className="p-4 rounded-xl border border-stone-200 space-y-1.5">
                <h4 className="font-bold text-sm text-emerald-950 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                  জরুরি দুর্যোগে ২-ওয়ে এসএমএস ত্রাণ নেটওয়ার্ক
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  বন্যা ও দুর্যোগে আক্রান্ত এলাকার মসজিদগুলোকে দ্রুততম সময়ে স্বয়ংক্রিয়ভাবে আশ্রয়কেন্দ্রে রূপান্তরের সমন্বয়।
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 6: Current Status */}
        <div className="p-6 rounded-2xl bg-emerald-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-bold text-lg">বর্তমান কাজের অগ্রগতি</h3>
            <p className="text-xs text-emerald-200">
              পাবলিক ওয়েবসাইট ও ট্রেইনি পোর্টাল সম্পূর্ণ প্রস্তুত, আসল ছবি ও পোস্টার সমন্বিত এবং লোকালহোস্টে সচল।
            </p>
          </div>
          <Link href="/">
            <Button className="bg-amber-400 hover:bg-amber-500 text-amber-950 font-bold shrink-0">
              লাইভ ওয়েবসাইট ভিজিট করুন
            </Button>
          </Link>
        </div>

      </div>
    </div>
  );
}
