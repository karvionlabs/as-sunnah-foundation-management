"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/context/LanguageContext";
import { useSystemConfig } from "@/context/SystemConfigContext";

export function Footer() {
  const { t } = useLanguage();
  const { getSetting } = useSystemConfig();
  const [newsletterInput, setNewsletterInput] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterInput) return;
    setSubscribed(true);
  };
  return (
    <footer className="mt-auto border-t border-emerald-900/10 bg-emerald-950 text-white">
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: About As-Sunnah */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-1 shadow">
                <Image
                  src="/images/as-sunnah-logo.png"
                  alt="As-Sunnah Foundation"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                {t("আস-সুন্নাহ ফাউন্ডেশন", "As-Sunnah Foundation")}
              </span>
            </div>
            <p className="text-sm text-emerald-200/80 leading-relaxed">
              {t(
                "শিক্ষা, সেবা ও দাওয়াহর সমন্বয়ে একটি সুসংগঠিত ইসলামী সমাজ বিনির্মাণে নিবেদিত। সারা দেশের ইমাম, শিক্ষক ও যুবসমাজকে দক্ষ ও স্বাবলম্বী করে তোলাই আমাদের অন্যতম লক্ষ্য।",
                "Dedicated to building an organized Islamic society through education, service, and Dawah. Our prime mission is to empower Imams, educators, and youth nationwide."
              )}
            </p>
          </div>

          {/* Col 2: Useful Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 border-b border-emerald-800 pb-2">
              {t("প্রয়োজনীয় লিংক", "Useful Links")}
            </h4>
            <ul className="space-y-2.5 text-sm text-emerald-200/80">
              <li>
                <Link href="/events" className="hover:text-white transition-colors">
                  {t("আসন্ন প্রশিক্ষণ ও কর্মশালা", "Upcoming Trainings & Workshops")}
                </Link>
              </li>
              <li>
                <Link href="/events/check-status" className="hover:text-white transition-colors">
                  {t("আবেদনের বর্তমান অবস্থা যাচাই", "Check Application Status")}
                </Link>
              </li>
              <li>
                <Link href="/portal/auth" className="hover:text-white transition-colors">
                  {t("প্রশিক্ষণার্থী পোর্টাল ও খুতবা লাইব্রেরি", "Trainee Portal & Khutbah Library")}
                </Link>
              </li>
              <li>
                <Link href="/notices" className="hover:text-white transition-colors">
                  {t("জরুরি নোটিশ বোর্ড", "Notice Board")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  {t("আমাদের লক্ষ্য ও প্রশিক্ষকবৃন্দ", "Our Mission & Instructors")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 border-b border-emerald-800 pb-2">
              {t("যোগাযোগের ঠিকানা", "Contact Address")}
            </h4>
            <ul className="space-y-3 text-sm text-emerald-200/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                <span className="font-bangla">{t(getSetting("office_address") || "প্লট ৬২ ও ৬৪, রোড ৩, ব্লক এ, আফতাবনগর, ঢাকা ১২১২।", "Plot 62 & 64, Road 3, Block A, Aftabnagar, Dhaka 1212.")}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                <span className="font-bangla">{t(getSetting("contact_hotline") || "+৮৮০ ৯৬১০-০০১০৮৯", "+880 9610-001089")}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>{getSetting("contact_email") || "info@assunnah.foundation"}</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 border-b border-emerald-800 pb-2">
              {t("নোটিশ ও আপডেট সাবস্ক্রিপশন", "Notice & Updates Subscription")}
            </h4>
            <p className="text-xs text-emerald-200/80 mb-3 leading-relaxed">
              {t(
                "আসন্ন প্রশিক্ষণ ও নতুন খুতবার পিডিএফের নোটিফিকেশন পেতে আপনার মোবাইল বা ইমেইল লিখুন।",
                "Enter your mobile or email to get notifications for upcoming trainings and khutbah PDFs."
              )}
            </p>
            {subscribed ? (
              <div className="p-3 rounded-xl bg-emerald-900/90 border border-emerald-700 text-xs text-emerald-200 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>
                  {t(
                    "ধন্যবাদ! নতুন ইভেন্ট ও খুতবার নোটিফিকেশনে আপনার তথ্য সংরক্ষিত হয়েছে।",
                    "Thank you! Your information has been saved for upcoming event and notice updates."
                  )}
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <Input
                  required
                  value={newsletterInput}
                  onChange={(e) => setNewsletterInput(e.target.value)}
                  placeholder={t("মোবাইল নম্বর অথবা ইমেইল", "Mobile number or email")}
                  className="bg-emerald-900/60 border-emerald-700 text-white placeholder:text-emerald-400/70 h-10 text-xs"
                />
                <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white h-10 text-xs font-semibold">
                  {t("সাবস্ক্রাইব করুন", "Subscribe")}
                </Button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-emerald-900 text-center text-xs text-emerald-400/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} {t("আস-সুন্নাহ ফাউন্ডেশন। সর্বস্বত্ব সংরক্ষিত।", "As-Sunnah Foundation. All rights reserved.")}</p>
          <p className="font-bangla tracking-wide">
            {t("দ্বীনি সেবায় নিবেদিত • ডিজিটাল প্রযুক্তি সমন্বয়", "Dedicated to Islamic Service • Digital Technology Integration")}
          </p>
        </div>
      </div>
    </footer>
  );
}
