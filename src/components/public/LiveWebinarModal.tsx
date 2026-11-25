"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Video, Users, Calendar, Radio, ExternalLink, CheckCircle2, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface LiveWebinarModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LiveWebinarModal({ open, onOpenChange }: LiveWebinarModalProps) {
  const { lang, t } = useLanguage();
  const [attended, setAttended] = useState(false);

  const handleJoin = () => {
    setAttended(true);
    // Simulates virtual zoom room join
    window.open("https://zoom.us/j/assunnah-live-webinar", "_blank");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg bg-white rounded-3xl p-6 shadow-2xl border-emerald-100">
        <DialogHeader className="text-left space-y-2">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-100 text-red-700 text-xs font-bold animate-pulse">
              <Radio className="h-3.5 w-3.5 text-red-600" />
              {t("লাইভ ওয়েবিনার সক্রিয়", "Live Webinar Active")}
            </span>
            <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">
              {t("সরাসরি ভার্চুয়াল অধিবেশন", "Direct Virtual Session")}
            </Badge>
          </div>
          <DialogTitle className="text-xl font-bold text-gray-900 leading-snug">
            {t(
              "শায়খ আহমাদুল্লাহর সাথে সমকালীন দাওয়াহ ও প্রশিক্ষণ ভার্চুয়াল কনফারেন্স",
              "Virtual Dawah & Training Conference with Shaikh Ahmadullah"
            )}
          </DialogTitle>
          <DialogDescription className="text-xs text-gray-600">
            {t(
              "আস-সুন্নাহ ফাউন্ডেশন কেন্দ্রীয় অডিটোরিয়াম ও দেশব্যাপী প্রশিক্ষণপ্রাপ্ত ইমাম-ভলান্টিয়ারদের সরাসরি লাইভ মতবিনিময় রুম।",
              "Live interactive consultation room between As-Sunnah Auditorium and nationwide trainees."
            )}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 pt-3">
          {/* Webinar Details Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-100/60 border border-emerald-200 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="text-xs text-emerald-700 font-semibold block">
                  {t("প্রধান আলোচক ও সভাপতি", "Keynote Speaker & Chair")}
                </span>
                <h4 className="text-sm font-bold text-emerald-950">
                  {t("শায়খ আহমাদুল্লাহ (হাফিজাহুল্লাহ)", "Shaikh Ahmadullah")}
                </h4>
                <p className="text-[11px] text-emerald-800">
                  {t("চেয়ারম্যান, আস-সুন্নাহ ফাউন্ডেশন", "Chairman, As-Sunnah Foundation")}
                </p>
              </div>
              <div className="h-10 w-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0 shadow-md">
                <Video className="h-5 w-5" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-emerald-200/80 text-xs text-emerald-900">
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-emerald-700 shrink-0" />
                <span>{t("রাত ৮:৩০ মিনিট", "8:30 PM")}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="h-4 w-4 text-emerald-700 shrink-0" />
                <span>{t("৫০০+ আসন উন্মুক্ত", "500+ Open Seats")}</span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 space-y-1">
            <span className="font-bold block">{t("স্বয়ংক্রিয় ডিজিটাল হাজিরা ট্র্যাকিং:", "Automated Digital Attendance Tracking:")}</span>
            <span>
              {t(
                "প্রশিক্ষণার্থী ইমাম ও প্রতিনিধিরা এই লিংক দিয়ে যুক্ত হলে তাদের প্রোফাইলে স্বয়ংক্রিয়ভাবে +২০ পয়েন্ট যুক্ত হবে।",
                "Trainee Imams and delegates joining via this link will automatically receive +20 points in their profile."
              )}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 pt-2">
            <Button
              onClick={handleJoin}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold h-11 rounded-xl shadow-md gap-2 cursor-pointer transition-all"
            >
              <Radio className="h-4 w-4 animate-ping" />
              <span>{t("সরাসরি জুম ক্লাসে যুক্ত হোন", "Join Live Zoom Conference")}</span>
              <ExternalLink className="h-4 w-4 ml-1 opacity-80" />
            </Button>
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="rounded-xl border-2 border-gray-300 text-gray-700 bg-white hover:bg-stone-800 hover:border-stone-800 hover:text-white transition-all duration-200 font-bold"
            >
              {t("পরে দেখব", "Dismiss")}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
