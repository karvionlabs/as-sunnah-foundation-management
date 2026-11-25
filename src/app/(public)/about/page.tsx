"use client";

import { MOCK_TRAINERS } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Network, HeartHandshake } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
  const { t } = useLanguage();

  const getTrainerInfo = (id: string, name: string, title: string, bio: string) => {
    if (id === "trn_1") {
      return {
        name: t("শায়খ আহমাদুল্লাহ", "Shaikh Ahmadullah"),
        title: t("চেয়ারম্যান, আস-সুন্নাহ ফাউন্ডেশন", "Chairman, As-Sunnah Foundation"),
        bio: t(
          "বিশিষ্ট ইসলামী চিন্তাবিদ, লেখক ও দাঈ। সমকালীন সমাজসেবা ও গবেষণামূলক দাওয়াহ কার্যক্রমে অগ্রণী ভূমিকা পালন করছেন।",
          "Prominent Islamic scholar, author, and Da'ee. Leading pioneer in contemporary social welfare and research-based Dawah activities."
        ),
      };
    }
    if (id === "trn_2") {
      return {
        name: t("ড. খোন্দকার আব্দুল্লাহ জাহাঙ্গীর (রহ.)", "Dr. Khondokar Abdullah Jahangir (Rh.)"),
        title: t("অনুপ্রেরণা ও তাত্ত্বিক উপদেষ্টা", "Inspirational & Theoretical Advisor"),
        bio: t(
          "তাঁর দাওয়াহ ও হাদিস গবেষণা আস-সুন্নাহ ফাউন্ডেশনের প্রশিক্ষণ কারিকুলামের মূল ভিত্তি হিসেবে পরিচালিত হয়।",
          "His Dawah principles and Hadith research serve as the core foundational methodology for As-Sunnah Foundation's training curriculum."
        ),
      };
    }
    if (id === "trn_3") {
      return {
        name: t("মুফতি সাইফুল ইসলাম", "Mufti Saiful Islam"),
        title: t("সিনিয়র প্রশিক্ষক ও খুতবা নিরীক্ষক", "Senior Instructor & Khutbah Reviewer"),
        bio: t(
          "দারুল উলুম দেওবন্দের ফাজিল ও সমকালীন ফিকহ গবেষক। জুমার খুতবা ও সামাজিক সচেতনতামূলক মডিউল পরিচালক।",
          "Graduate of Darul Uloom Deoband and contemporary Fiqh researcher. Director of Friday Khutbah and social awareness modules."
        ),
      };
    }
    return { name, title, bio };
  };

  return (
    <div className="py-14 sm:py-16 bg-gray-50/70 min-h-screen">
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 space-y-16">
        {/* Intro */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs px-3.5 py-1 font-semibold rounded-full shadow-2xs">
            {t("লক্ষ্য ও রূপরেখা", "Mission & Vision")}
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 tracking-tight leading-snug">
            {t("আস-সুন্নাহ ফাউন্ডেশন প্রশিক্ষণ উইং", "As-Sunnah Foundation Training Wing")}
          </h1>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-normal max-w-3xl mx-auto">
            {t(
              "আস-সুন্নাহ ফাউন্ডেশন একটি অরাজনৈতিক, অলাভজনক সরকারি নিবন্ধিত সেবা ও সমাজকল্যাণমূলক সংস্থা। বিশুদ্ধ সুন্নাহর প্রসার, সামাজিক সচেতনতা তৈরি এবং প্রান্তিক মানুষের কল্যাণে বহুমুখী কার্যক্রমের অংশ হিসেবে এই প্রশিক্ষণ প্ল্যাটফর্ম পরিচালিত হয়।",
              "As-Sunnah Foundation is a non-political, non-profit government-registered service and social welfare organization. This training platform operates to propagate authentic Sunnah, foster social awareness, and empower marginalized communities nationwide."
            )}
          </p>
        </div>

        {/* Vision Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border border-emerald-200 bg-[#f0fdf4] shadow-xs hover:shadow-md transition-shadow rounded-2xl p-6 sm:p-7 space-y-4">
            <div className="h-12 w-12 rounded-xl bg-white text-emerald-800 border border-emerald-300 flex items-center justify-center shadow-2xs">
              <BookOpen className="h-6 w-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 tracking-normal">
              {t("বিশুদ্ধ জ্ঞান ও সচেতনতা", "Authentic Knowledge & Awareness")}
            </h3>
            <p className="text-[15px] sm:text-base text-gray-700 leading-relaxed font-normal">
              {t(
                "সারা দেশের আলেম ও খতিবদের সমকালীন সামাজিক সমস্যা, আধুনিক দাওয়াহর মাধ্যম ও বিভ্রান্তি নিরসনে বিশুদ্ধ জ্ঞানের সমন্বয় ঘটানো।",
                "Equipping scholars and Khatibs nationwide with authentic knowledge to address contemporary social challenges, modern Dawah mediums, and dispel misconceptions."
              )}
            </p>
          </Card>

          <Card className="border border-emerald-200 bg-[#f0fdf4] shadow-xs hover:shadow-md transition-shadow rounded-2xl p-6 sm:p-7 space-y-4">
            <div className="h-12 w-12 rounded-xl bg-white text-emerald-800 border border-emerald-300 flex items-center justify-center shadow-2xs">
              <Network className="h-6 w-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 tracking-normal">
              {t("সক্রিয় ডিজিটাল নেটওয়ার্ক", "Active Digital Network")}
            </h3>
            <p className="text-[15px] sm:text-base text-gray-700 leading-relaxed font-normal">
              {t(
                "৬৪ জেলার প্রত্যন্ত অঞ্চলের ইমাম ও ভলান্টিয়ারদের একটি একক ডিজিটাল ডাটাবেজে যুক্ত করে তাৎক্ষণিক দুর্যোগ ও দাওয়াহে কাজে লাগানো।",
                "Connecting Imams and volunteers across 64 districts in a unified digital network for rapid crisis relief and grassroots community development."
              )}
            </p>
          </Card>

          <Card className="border border-emerald-200 bg-[#f0fdf4] shadow-xs hover:shadow-md transition-shadow rounded-2xl p-6 sm:p-7 space-y-4">
            <div className="h-12 w-12 rounded-xl bg-white text-emerald-800 border border-emerald-300 flex items-center justify-center shadow-2xs">
              <HeartHandshake className="h-6 w-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 tracking-normal">
              {t("মাঠপর্যায়ের নেতৃত্ব", "Grassroots Leadership")}
            </h3>
            <p className="text-[15px] sm:text-base text-gray-700 leading-relaxed font-normal">
              {t(
                "মসজিদকে সামাজিক সংস্কারের কেন্দ্রবিন্দুতে রূপান্তর করে পরিচ্ছন্নতা, বৃক্ষরোপণ ও সমাজসেবামূলক উদ্যোগে স্থানীয় মানুষদের সম্পৃক্ত করা।",
                "Transforming mosques into centers of social reformation by engaging communities in sanitation, tree plantation, and welfare initiatives."
              )}
            </p>
          </Card>
        </div>

        {/* Trainers Section */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-wider font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-1 rounded-full shadow-2xs">
              {t("জ্ঞান ও দিকনির্দেশনা", "Wisdom & Guidance")}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 mt-2">
              {t("সম্মানিত প্রশিক্ষক ও উপদেষ্টা পরিষদ", "Respected Instructors & Advisory Council")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MOCK_TRAINERS.map((trainer) => {
              const info = getTrainerInfo(trainer.id, trainer.name, trainer.title, trainer.bio);
              return (
                <Card key={trainer.id} className="overflow-hidden border border-emerald-200 bg-[#f0fdf4] shadow-xs hover:shadow-md transition-shadow text-center rounded-2xl">
                  <div className="h-64 overflow-hidden bg-white relative flex items-center justify-center">
                    <img
                      src={trainer.avatarUrl}
                      alt={info.name}
                      className={`w-full h-full ${
                        trainer.id === "trn_2"
                          ? "object-contain -translate-y-2"
                          : "object-cover object-top"
                      }`}
                    />
                  </div>
                  <CardContent className="p-6 space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900">{info.name}</h3>
                    <Badge variant="secondary" className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 font-semibold px-2.5 py-0.5">
                      {info.title}
                    </Badge>
                    <p className="text-sm sm:text-[15px] text-gray-700 leading-relaxed pt-2 font-normal">
                      {info.bio}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
