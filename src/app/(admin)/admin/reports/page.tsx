"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  FileDown,
  Calendar,
  Printer,
  FileText,
  Users,
  Award,
  TrendingUp,
  Download,
  Sparkles,
  CheckCircle2,
  TreePine,
  Trash2,
  BookOpen,
} from "lucide-react";
import { toBengaliNumber } from "@/lib/utils";

export default function AdminReportsPage() {
  const [reportType, setReportType] = useState<"MONTHLY" | "ANNUAL">("MONTHLY");

  const handlePrint = () => {
    window.print();
  };

  const isMonthly = reportType === "MONTHLY";

  return (
    <div className="space-y-6">
      {/* Top Controller Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <FileDown className="h-6 w-6 text-emerald-700" />
            এক ক্লিকে মাসিক ও বার্ষিক পূর্ণাঙ্গ PDF রিপোর্ট জেনারেটর
          </h1>
          <p className="text-xs text-gray-600 mt-1">
            কোনো ডাটা এন্ট্রি ছাড়াই সারা দেশের প্রশিক্ষণ ও ফলো-আপের সামগ্রিক পরিসংখ্যান ও অ্যানালিটিক্স রিপোর্ট
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={() => setReportType(isMonthly ? "ANNUAL" : "MONTHLY")}
            variant="outline"
            className="text-xs h-10 border-gray-300 font-bold"
          >
            <Calendar className="h-3.5 w-3.5 mr-1" />
            {isMonthly ? "বার্ষিক প্রতিবেদনে পরিবর্তন করুন" : "মাসিক প্রতিবেদনে পরিবর্তন করুন"}
          </Button>

          <Button
            onClick={handlePrint}
            className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs h-10 px-5 gap-1.5 shadow"
          >
            <Printer className="h-4 w-4" />
            ১-ক্লিকে PDF ডাউনলোড / প্রিন্ট
          </Button>
        </div>
      </div>

      {/* Structured Clean Printable Canvas (Requirement 8) */}
      <div className="bg-white p-8 sm:p-14 rounded-3xl border-2 border-emerald-900/40 shadow-xl space-y-8 max-w-4xl mx-auto printable-report">
        {/* Official Header */}
        <div className="border-b-2 border-emerald-900 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="h-14 w-14 rounded-2xl bg-emerald-800 text-white flex items-center justify-center font-bold shadow-md">
              <Award className="h-8 w-8 text-amber-300" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
                আস-সুন্নাহ ফাউন্ডেশন
              </h2>
              <span className="text-xs text-gray-600 font-semibold uppercase tracking-wider block">
                ইভেন্ট ম্যানেজমেন্ট ও প্রশিক্ষণপ্রাপ্ত ইমাম-ভলান্টিয়ার ফলো-আপ উইং
              </span>
              <span className="text-[11px] text-gray-500 block">
                প্লট #১, রোড #২, ব্লক #ডি, আফতাবনগর, ঢাকা-১২১২ | www.assunnahfoundation.org
              </span>
            </div>
          </div>

          <div className="text-left sm:text-right space-y-1">
            <Badge variant="success" className="text-xs font-bold px-3 py-1">
              {isMonthly ? "মাসিক সার্বিক ফলো-আপ প্রতিবেদন" : "বার্ষিক পূর্ণাঙ্গ মূল্যায়ন রিপোর্ট"}
            </Badge>
            <span className="text-xs text-gray-500 block font-semibold">
              তারিখ: {new Date().toLocaleDateString("bn-BD")}
            </span>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="space-y-2">
          <h3 className="text-base font-bold text-gray-900 uppercase tracking-wide border-b border-gray-200 pb-1">
            ১. নির্বাহী সারসংক্ষেপ (Executive Summary)
          </h3>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            {isMonthly
              ? "চলতি নভেম্বর ২০২৬ মাসে আস-সুন্নাহ ফাউন্ডেশনের অধীনে প্রশিক্ষণপ্রাপ্ত ৬৪০ জন ইমাম ও খতিব সারাদেশের ৬৪টি জেলায় একযোগে জুমার খুতবা পাঠ, ডেঙ্গু প্রতিরোধে পরিচ্ছন্নতা অভিযান এবং বৃক্ষরোপণ কর্মসূচি পরিচালনা করেছেন। এই মাসে মোট জুমার খুতবা ডাউনলোড হয়েছে ১,২৮০ বার এবং ৯২.৪% ইমাম সক্রিয়ভাবে রিপোর্ট জমা দিয়েছেন।"
              : "২০২৬ বর্ষে আস-সুন্নাহ ফাউন্ডেশনের অধীনে মোট ৪টি বিশেষায়িত ব্যাচে ৬৪০+ ইমাম ও ১,০০০+ ভলান্টিয়ার প্রশিক্ষণ গ্রহণ করেছেন। সারাবছরে মোট ১৫,২০০টি বৃক্ষরোপণ এবং ১,৪২০টি পরিচ্ছন্নতা অভিযান সফলতার সাথে পরিচালিত হয়েছে।"}
          </p>
        </div>

        {/* 4 Core Summary Metric Boxes */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
            <span className="text-xs text-gray-600 font-semibold block">মোট সক্রিয় ইমাম</span>
            <span className="text-2xl font-black text-emerald-900 mt-1 block">
              {toBengaliNumber(isMonthly ? 640 : 640)}+
            </span>
            <span className="text-[10px] text-emerald-700 font-bold block">৬৪টি জেলায় বিস্তৃত</span>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <span className="text-xs text-gray-600 font-semibold block">খুতবা পাঠ ও ডাউনলোড</span>
            <span className="text-2xl font-black text-amber-900 mt-1 block">
              {toBengaliNumber(isMonthly ? 1280 : 12800)}+
            </span>
            <span className="text-[10px] text-amber-700 font-bold block">সাপ্তাহিক ট্র্যাকিং</span>
          </div>

          <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200">
            <span className="text-xs text-gray-600 font-semibold block">বৃক্ষরোপণ সম্পন্ন</span>
            <span className="text-2xl font-black text-blue-900 mt-1 block">
              {toBengaliNumber(isMonthly ? 3450 : 15200)}+
            </span>
            <span className="text-[10px] text-blue-700 font-bold block">ফলজ ও ওষধি গাছ</span>
          </div>

          <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200">
            <span className="text-xs text-gray-600 font-semibold block">পরিচ্ছন্নতা অভিযান</span>
            <span className="text-2xl font-black text-purple-900 mt-1 block">
              {toBengaliNumber(isMonthly ? 320 : 1420)}+
            </span>
            <span className="text-[10px] text-purple-700 font-bold block">মসজিদ ও সংলগ্ন ড্রেন</span>
          </div>
        </div>

        {/* Activity Breakdown Table */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-gray-900 uppercase tracking-wide border-b border-gray-200 pb-1">
            ২. কার্যক্রমভিত্তিক মূল্যায়ন ও পয়েন্ট বণ্টন
          </h3>
          <div className="border border-gray-200 rounded-2xl overflow-hidden text-xs">
            <table className="w-full text-left">
              <thead className="bg-gray-100 text-gray-700 font-bold">
                <tr>
                  <th className="p-3">কার্যক্রমের খাত</th>
                  <th className="p-3">প্রদত্ত পয়েন্ট</th>
                  <th className="p-3">মোট সম্পন্ন</th>
                  <th className="p-3">সক্রিয়তার হার</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-800">
                <tr>
                  <td className="p-3 font-semibold">সাপ্তাহিক জুমার খুতবা পাঠ</td>
                  <td className="p-3">+৫ পয়েন্ট / সপ্তাহ</td>
                  <td className="p-3">{toBengaliNumber(isMonthly ? 1280 : 12800)} টি</td>
                  <td className="p-3 text-emerald-700 font-bold">৯৬.২%</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold">মসজিদ ও এলাকা পরিচ্ছন্নতা</td>
                  <td className="p-3">+২০ পয়েন্ট</td>
                  <td className="p-3">{toBengaliNumber(isMonthly ? 320 : 1420)} টি</td>
                  <td className="p-3 text-emerald-700 font-bold">৮৮.৫%</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold">সামাজিক বৃক্ষরোপণ কর্মসূচি</td>
                  <td className="p-3">+২০ পয়েন্ট</td>
                  <td className="p-3">{toBengaliNumber(isMonthly ? 3450 : 15200)} টি</td>
                  <td className="p-3 text-emerald-700 font-bold">৯১.০%</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold">শায়খ আহমাদুল্লাহর সাথে অনলাইন সেশন</td>
                  <td className="p-3">+২০ পয়েন্ট</td>
                  <td className="p-3">{toBengaliNumber(isMonthly ? 4 : 16)} টি</td>
                  <td className="p-3 text-emerald-700 font-bold">৯৩.৪%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Red Flag & Inactivity Follow-up Note */}
        <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-1 text-xs">
          <span className="font-bold text-gray-900 block">৩. ৬০ দিন নিষ্ক্রিয় (রেড ফ্ল্যাগ) ইমামদের ফলো-আপ প্রতিবেদন:</span>
          <p className="text-gray-600 leading-relaxed">
            কেন্দ্রীয় অটো-অডিট অনুযায়ী মোট ৩.১% (২০ জন) ইমাম ৬০ দিনের অধিক নিষ্ক্রিয় ছিলেন। সেন্ট্রাল কল সেন্টারের মাধ্যমে তাদের সাথে সরাসরি যোগাযোগ সম্পন্ন হয়েছে। ১৮ জন ইমাম অসুস্থতা ও ব্যক্তিগত সমস্যা কাটিয়ে পুনরায় সক্রিয় হয়েছেন এবং ২ জনের ক্ষেত্রে নতুন প্রতিনিধি নির্ধারণ প্রক্রিয়াধীন।
          </p>
        </div>

        {/* Official Signatures */}
        <div className="pt-8 border-t-2 border-gray-200 grid grid-cols-2 gap-8 text-xs text-gray-700 items-end">
          <div>
            <div className="h-10 border-b border-gray-400 max-w-[180px] mb-1 flex items-end font-serif font-bold text-emerald-950 text-base">
              Ahmadullah
            </div>
            <span className="font-bold text-gray-900 block">শায়খ আহমাদুল্লাহ</span>
            <span className="text-[11px] text-gray-500 block">চেয়ারম্যান, আস-সুন্নাহ ফাউন্ডেশন</span>
          </div>

          <div className="text-right">
            <div className="h-10 border-b border-gray-400 max-w-[180px] ml-auto mb-1 flex items-end justify-end font-serif font-bold text-gray-800 text-sm">
              Coordinator
            </div>
            <span className="font-bold text-gray-900 block">ইভেন্ট ও ট্রেনিং উইং সমন্বয়ক</span>
            <span className="text-[11px] text-gray-500 block">আস-সুন্নাহ ফাউন্ডেশন</span>
          </div>
        </div>
      </div>
    </div>
  );
}
