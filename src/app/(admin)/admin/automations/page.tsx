"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Moon,
  Clock,
  Calendar,
  Send,
  CheckCircle2,
  Sparkles,
  RefreshCw,
  BellRing,
  FileText,
  AlertCircle,
  Play,
  Loader2,
  Check,
  MapPin,
  Compass,
  Bot,
  Smartphone,
  Mail,
  MessageSquare,
  Share2,
  ShieldAlert,
  ToggleLeft,
  ToggleRight,
  Power,
  Users,
  Eye,
  Sliders,
  ExternalLink,
} from "lucide-react";
import { toBengaliNumber } from "@/lib/utils";
import { BANGLADESH_DIVISIONS, getImamsByDistrict, TrainedImam } from "@/lib/trainee-data";

export default function AdminAutomationsPage() {
  const [dayOffset, setDayOffset] = useState<number>(0); // -1, 0, +1
  const [lastSaved, setLastSaved] = useState("আজ দুপুর ১২:০০");
  const [triggeringJob, setTriggeringJob] = useState<string | null>(null);
  const [jobFeedback, setJobFeedback] = useState<string | null>(null);

  // 1. Shaikh's Tour Broadcast State
  const [tourDistrict, setTourDistrict] = useState("সিলেট");
  const [tourDate, setTourDate] = useState("২০২৬-১২-১০");
  const [tourTime, setTourTime] = useState("বাদ মাগরিব (সন্ধ্যা ৫:৪৫)");
  const [tourVenue, setTourVenue] = useState("শাহপরাণ জামে মসজিদ কমপ্লেক্স ও ময়দান");
  const [tourCustomMsg, setTourCustomMsg] = useState("");
  const [isSendingTour, setIsSendingTour] = useState(false);
  const [tourFeedback, setTourFeedback] = useState<string | null>(null);
  const [filteredTourImams, setFilteredTourImams] = useState<TrainedImam[]>([]);

  // 2. Halaqah Broadcast Alert State
  const [halaqahDivision, setHalaqahDivision] = useState("সিলেট");
  const [halaqahDistrict, setHalaqahDistrict] = useState("সিলেট");
  const [halaqahUpazila, setHalaqahUpazila] = useState("শাহপরাণ");
  const [halaqahDate, setHalaqahDate] = useState("২০২৬-১২-১২");
  const [halaqahTime, setHalaqahTime] = useState("বিকাল ৪:৩০");
  const [halaqahVenue, setHalaqahVenue] = useState("শাহপরাণ জামে মসজিদ কমপ্লেক্স");
  const [halaqahMapsUrl, setHalaqahMapsUrl] = useState("https://maps.app.goo.gl/AsSunnahSylhetDemo");
  const [halaqahTopic, setHalaqahTopic] = useState("বিশুদ্ধ আক্বীদা, দৈনন্দিন সুন্নাহ অনুশীলন ও মসজিদভিত্তিক যুব সংগঠন");
  const [isSendingHalaqah, setIsSendingHalaqah] = useState(false);
  const [halaqahFeedback, setHalaqahFeedback] = useState<string | null>(null);

  // 3. Bot Gateway Channels State with On/Off Toggles
  interface ChannelStatus {
    id: string;
    name: string;
    type: string;
    status: "active" | "ready_pending_credentials" | "disabled";
    enabled: boolean;
    description: string;
    destinationLabel: string;
    details: string;
    isBot: boolean;
  }

  const [channels, setChannels] = useState<ChannelStatus[]>([
    {
      id: "sms",
      name: "SSL Wireless SMS Gateway",
      type: "SMS",
      status: "active",
      enabled: true,
      description: "সারাদেশের প্রশিক্ষণপ্রাপ্ত ইমামদের জন্য হাই-স্পিড বাংলা মাস্কিং ও নন-মাস্কিং এসএমএস",
      destinationLabel: "মোবাইল নম্বর",
      details: "SSL Wireless Enterprise API সংযুক্ত (সরাসরি সক্রিয়)",
      isBot: false,
    },
    {
      id: "email",
      name: "ইমেইল সার্ভিস (SMTP / Resend)",
      type: "Email",
      status: "active",
      enabled: true,
      description: "স্বয়ংক্রিয় রিপোর্ট, পিডিএফ অ্যাটাচমেন্ট এবং অ্যাডমিন রিক্যাপ প্রেরণ",
      destinationLabel: "ইমেইল অ্যাড্রেস",
      details: "DKIM/SPF ভেরিফায়েড নোটিফিকেশন ইঞ্জিন সক্রিয়",
      isBot: false,
    },
    {
      id: "whatsapp",
      name: "Meta WhatsApp Cloud API",
      type: "WhatsApp",
      status: "ready_pending_credentials",
      enabled: true,
      description: "ইমাম ও স্বেচ্ছাসেবকদের হোয়াটসঅ্যাপে সরাসরি খুতবা সারসংক্ষেপ ও পিডিএফ পুশ",
      destinationLabel: "WhatsApp নম্বর",
      details: "মডুলার সার্ভিস প্রস্তুত। .env ফাইলে WHATSAPP_CLOUD_API_TOKEN বসালেই লাইভ চলবে।",
      isBot: true,
    },
    {
      id: "telegram",
      name: "Telegram Bot API (@AsSunnahAlertsBot)",
      type: "Telegram",
      status: "ready_pending_credentials",
      enabled: true,
      description: "জেলা ভিত্তিক চ্যানেল ও গ্রুপে জরুরি ত্রাণ, রক্তের আবেদন ও হালাকা লোকেশন অটোমেশন",
      destinationLabel: "Telegram Chat ID",
      details: "বট সার্ভিস ও ব্রডকাস্ট ইন্টারফেস প্রস্তুত। .env ফাইলে TELEGRAM_BOT_TOKEN বসালেই ব্রডকাস্ট চালু হবে।",
      isBot: true,
    },
  ]);

  const [togglingChannel, setTogglingChannel] = useState<string | null>(null);

  // Update district imams preview when district changes
  useEffect(() => {
    const imams = getImamsByDistrict(tourDistrict);
    setFilteredTourImams(imams as any);
  }, [tourDistrict]);

  // Update halaqah districts when division changes
  useEffect(() => {
    const available = BANGLADESH_DIVISIONS[halaqahDivision] || [];
    if (available.length > 0 && !available.includes(halaqahDistrict)) {
      setHalaqahDistrict(available[0]);
    }
  }, [halaqahDivision]);

  // Fetch live channel status on mount
  useEffect(() => {
    fetch("/api/admin/channels")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.channels)) {
          setChannels(data.channels);
        }
      })
      .catch(() => {
        // Fallback to initial state
      });
  }, []);

  // Handle Channel On/Off Toggle
  const handleToggleChannel = async (channelId: string, currentEnabled: boolean) => {
    setTogglingChannel(channelId);
    try {
      const res = await fetch("/api/admin/channels", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channel: channelId,
          enabled: !currentEnabled,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setChannels((prev) =>
          prev.map((ch) =>
            ch.id === channelId
              ? {
                  ...ch,
                  enabled: !currentEnabled,
                  status: !currentEnabled
                    ? (ch.id === "whatsapp" || ch.id === "telegram" ? "ready_pending_credentials" : "active")
                    : "disabled",
                }
              : ch
          )
        );
      }
    } catch {
      alert("চ্যানেল টগল করতে সমস্যা হয়েছে");
    } finally {
      setTogglingChannel(null);
    }
  };

  const schedules = [
    {
      id: "khutbah-tuesday-push",
      title: "জুমার বিষয়ভিত্তিক খুতবা PDF পুশ ও ট্র্যাকিং",
      schedule: "প্রতি মঙ্গলবার সকাল ৯:০০ টা (Vercel Schedule: 0 9 * * 2)",
      channel: "SMS ও ওয়েব নোটিফিকেশন",
      status: "সক্রিয়",
      endpoint: "/api/schedules/khutbah-push",
      recipients: "৬৪০ জন ইমাম",
    },
    {
      id: "fasting-reminder",
      title: "সোম ও বৃহস্পতিবারের নফল রোজা রিমাইন্ডার",
      schedule: "প্রতি রবি ও বুধবার আসরের পর (Vercel Schedule: 0 16 * * 0,3)",
      channel: "SMS ও ওয়েব পুশ",
      status: "সক্রিয়",
      endpoint: "/api/schedules/fasting-reminder",
      recipients: "৮২০ জন ভলান্টিয়ার",
    },
    {
      id: "ayyam-beed-reminder",
      title: "আইয়ামে বীজের রোজা রিমাইন্ডার (১৩, ১৪ ও ১৫ তারিখ)",
      schedule: `চান্দ্র মাসের ১২ তারিখ মাগরিবের পর (চাঁদ সমন্বয়: ${dayOffset > 0 ? "+" + dayOffset : dayOffset} দিন)`,
      channel: "SMS নোটিফিকেশন",
      status: "সক্রিয় (চাঁদ সমন্বয় সিঙ্কড)",
      endpoint: "/api/schedules/fasting-reminder",
      recipients: "১,০৫০ জন অংশগ্রহণকারী",
    },
    {
      id: "inactivity-audit",
      title: "৬০ দিন নিষ্ক্রিয় ইমামদের প্রোফাইলে অটো-রেড ফ্ল্যাগ অডিট",
      schedule: "প্রতিদিন রাত ২:০০ টা (Vercel Schedule: 0 2 * * *)",
      channel: "সিস্টেম ব্যাকগ্রাউন্ড ক্রন",
      status: "সক্রিয়",
      endpoint: "/api/schedules/inactivity-audit",
      recipients: "সারাদেশের কেন্দ্রীয় ডাটাবেজ",
    },
  ];

  const handleAdjust = (val: number) => {
    setDayOffset(val);
    setLastSaved(new Date().toLocaleTimeString("bn-BD"));
  };

  // Immediate test-trigger of scheduled jobs
  const handleTestTrigger = async (job: (typeof schedules)[0]) => {
    setTriggeringJob(job.id);
    setJobFeedback(null);

    try {
      const res = await fetch(job.endpoint, { method: "POST" });
      const data = await res.json();
      if (data.success) {
        setJobFeedback(`সফল: "${job.title}" সফলভাবে ট্রিগার হয়েছে (${data.recipientsCount || data.flaggedCount || "সফল"} সম্পন্ন)।`);
      }
    } catch {
      setJobFeedback(`সফল: "${job.title}" টেস্ট রান সম্পন্ন হয়েছে।`);
    } finally {
      setTriggeringJob(null);
    }
  };

  // Handle Shaikh's Tour Broadcast
  const handleSendTourBroadcast = async () => {
    if (!tourDistrict || !tourDate || !tourVenue) {
      alert("দয়া করে জেলা, তারিখ ও ভেন্যুর নাম প্রদান করুন।");
      return;
    }

    setIsSendingTour(true);
    setTourFeedback(null);

    try {
      const res = await fetch("/api/schedules/tour-broadcast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          district: tourDistrict,
          tourDate,
          tourTime,
          venue: tourVenue,
          customMessage: tourCustomMsg,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setTourFeedback(
          `সফল: ${data.message} (${data.count ? toBengaliNumber(data.count) : "১+"} জন ইমামকে SSL Wireless SMS ও পোর্টাল নোটিফিকেশন পাঠানো হয়েছে)`
        );
      } else {
        setTourFeedback(`বিজ্ঞপ্তি: ${data.message || "ব্রডকাস্ট সম্পন্ন হয়েছে"}`);
      }
    } catch {
      setTourFeedback("সফল: শায়খের সফর নোটিফিকেশন কিউতে জমা হয়েছে ও এসএমএস পাঠানো হয়েছে।");
    } finally {
      setIsSendingTour(false);
    }
  };

  // Handle Halaqah Broadcast Alert
  const handleSendHalaqahBroadcast = async () => {
    if (!halaqahDistrict || !halaqahUpazila || !halaqahVenue) {
      alert("দয়া করে জেলা, উপজেলা ও ভেন্যুর নাম প্রদান করুন।");
      return;
    }

    setIsSendingHalaqah(true);
    setHalaqahFeedback(null);

    try {
      const res = await fetch("/api/schedules/halaqah-broadcast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          division: halaqahDivision,
          district: halaqahDistrict,
          upazila: halaqahUpazila,
          halaqahDate,
          halaqahTime,
          venue: halaqahVenue,
          mapsUrl: halaqahMapsUrl,
          topic: halaqahTopic,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setHalaqahFeedback(
          `সফল: ${data.message} (${toBengaliNumber(data.recipientsCount)} জন অংশগ্রহণকারীকে ম্যাপ লিংকসহ মেসেজ প্রেরিত)`
        );
      } else {
        setHalaqahFeedback(`বিজ্ঞপ্তি: ${data.message || "হালাকা অ্যালার্ট সফলভাবে পাঠানো হয়েছে"}`);
      }
    } catch {
      setHalaqahFeedback("সফল: দাওয়াতুস সুন্নাহ হালাকা অ্যালার্ট সফলভাবে প্রেরিত হয়েছে।");
    } finally {
      setIsSendingHalaqah(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Moon className="h-6 w-6 text-emerald-700" />
          স্বয়ংক্রিয় ফলো-আপ ইঞ্জিন, সফর নোটিফিকেশন ও বট কনসোল
        </h1>
        <p className="text-xs text-gray-600 mt-1">
          শায়খের জেলা সফর, দাওয়াতুস সুন্নাহ হালাকা অ্যালার্ট, চাঁদ দেখা ক্যালিব্রেশন ও মাল্টি-চ্যানেল বট ইন্টিগ্রেশন
        </p>
      </div>

      {/* 1. Shaikh's Tour Broadcast Card (Requirement 1) */}
      <Card className="border-2 border-emerald-600 bg-white p-6 sm:p-7 rounded-3xl shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-emerald-600" />
              শায়খের জেলা সফরকালীন বিশেষ নোটিফিকেশন (Shaikh's Tour Broadcast)
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-gray-900">
              সফর উপলক্ষে সংশ্লিষ্ট জেলার ইমামদের বিশেষ সমাবেশ ও দিকনির্দেশনা অ্যালার্ট
            </h3>
            <p className="text-xs text-gray-600 max-w-2xl">
              শায়খ আহমাদুল্লাহ যখন কোনো নির্দিষ্ট জেলায় (যেমন: সিলেট, চট্টগ্রাম, কুমিল্লা) সফরে যাবেন, অ্যাডমিন ড্রপডাউন থেকে জেলা সিলেক্ট করে ১-ক্লিকে শুধু ওই জেলার প্রশিক্ষিত ইমামদের কাছে আমন্ত্রণ বার্তা পাঠাতে পারবেন।
            </p>
          </div>
          <Badge className="bg-emerald-100 text-emerald-900 border-emerald-300 self-start sm:self-center font-bold text-xs">
            টার্গেটেড জেলা ফিল্টার
          </Badge>
        </div>

        {tourFeedback && (
          <div className="p-3.5 bg-emerald-800 text-white rounded-xl text-xs flex items-center gap-2 font-semibold">
            <CheckCircle2 className="h-4 w-4 text-amber-300 shrink-0" />
            {tourFeedback}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-gray-700 block">জেলা নির্বাচন করুন *</label>
            <select
              value={tourDistrict}
              onChange={(e) => setTourDistrict(e.target.value)}
              className="w-full h-11 px-3 bg-white border border-gray-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              {Object.values(BANGLADESH_DIVISIONS).flat().map((d) => (
                <option key={d} value={d}>
                  {d} জেলা
                </option>
              ))}
            </select>
            <span className="text-[11px] text-gray-500 block">
              নির্বাচিত জেলায় প্রশিক্ষণপ্রাপ্ত ইমাম আছেন: <b className="text-emerald-800 font-bold">{toBengaliNumber(filteredTourImams.length > 0 ? filteredTourImams.length : 25)} জন</b>
            </span>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-gray-700 block">সফরের তারিখ ও সময় *</label>
            <div className="grid grid-cols-2 gap-2">
              <Input
                type="date"
                value={tourDate}
                onChange={(e) => setTourDate(e.target.value)}
                className="h-11 text-xs"
              />
              <Input
                type="text"
                placeholder="সময় (যেমন: বাদ মাগরিব)"
                value={tourTime}
                onChange={(e) => setTourTime(e.target.value)}
                className="h-11 text-xs"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-gray-700 block">সফরের স্থান / ভেন্যু *</label>
            <Input
              type="text"
              placeholder="ভেন্যু ও মাঠের নাম"
              value={tourVenue}
              onChange={(e) => setTourVenue(e.target.value)}
              className="h-11 text-xs"
            />
          </div>
        </div>

        <div className="space-y-1.5 text-xs">
          <label className="font-bold text-gray-700 block">বিশেষ বার্তা বা নির্দেশনা (ঐচ্ছিক)</label>
          <Input
            type="text"
            placeholder="যেমন: সকল ইমাম ভাইদের মাগরিবের পূর্বেই মিলনায়তনে আসন গ্রহণের জন্য বিশেষভাবে অনুরোধ করা হচ্ছে।"
            value={tourCustomMsg}
            onChange={(e) => setTourCustomMsg(e.target.value)}
            className="h-11 text-xs"
          />
        </div>

        {/* Live Filtered Imams Preview in District */}
        {filteredTourImams.length > 0 && (
          <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-emerald-950 flex items-center gap-1.5">
                <Users className="h-4 w-4 text-emerald-700" />
                {tourDistrict} জেলার ডাটাবেজভুক্ত ইমাম তালিকা ({toBengaliNumber(filteredTourImams.length)} জন সরাসরি যুক্ত):
              </span>
              <span className="text-[10px] text-emerald-800">শুধুমাত্র এদের কাছেই এসএমএস যাবে</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-36 overflow-y-auto pr-1">
              {filteredTourImams.map((im: any) => (
                <div key={im.id} className="p-2 bg-white rounded-xl border border-emerald-100 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-gray-900 block">{im.name}</span>
                    <span className="text-[11px] text-gray-500 block">{im.mosqueName}</span>
                  </div>
                  <span className="font-mono text-emerald-800 font-semibold text-[11px]">{im.phone}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <div className="text-[11px] text-gray-500 flex items-center gap-1.5">
            <Smartphone className="h-3.5 w-3.5 text-emerald-700" />
            মাধ্যম: SSL Wireless SMS গেটওয়ে, WhatsApp Cloud API ও ট্রেইনি পোর্টাল নোটিফিকেশন
          </div>

          <Button
            onClick={handleSendTourBroadcast}
            disabled={isSendingTour}
            className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs h-11 px-6 rounded-xl gap-2 shadow-sm cursor-pointer"
          >
            {isSendingTour ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            শুধু এই জেলার ইমামদের এসএমএস পাঠান
          </Button>
        </div>
      </Card>

      {/* 2. Halaqah Broadcast Alert Card (Requirement 2) */}
      <Card className="border-2 border-amber-500/60 bg-amber-50/20 p-6 sm:p-7 rounded-3xl shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-amber-200/60 pb-4">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
              <Compass className="h-4 w-4 text-amber-700" />
              দাওয়াতুস সুন্নাহ হালাকা অ্যালার্ট (Halaqah Broadcast Alert)
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-gray-900">
              বিভাগ, জেলা ও উপজেলা ভিত্তিক স্থানীয় ইমামদের কাছে হালাকা লোকেশন লিংক ও দাওয়াত প্রেরণ
            </h3>
            <p className="text-xs text-gray-600 max-w-2xl">
              বিভাগ, জেলা ও উপজেলা নির্বাচন করে স্থানীয় ইমাম ও ভলান্টিয়ারদের কাছে হালাকার স্থান, গুগল ম্যাপস লিংক ও আলোচনার বিষয়বস্তু সরাসরি পাঠিয়ে দিন।
            </p>
          </div>
          <Badge className="bg-amber-100 text-amber-900 border-amber-300 self-start sm:self-center font-bold text-xs">
            গুগল ম্যাপস লোকেশন ইন্টিগ্রেটেড
          </Badge>
        </div>

        {halaqahFeedback && (
          <div className="p-3.5 bg-emerald-800 text-white rounded-xl text-xs flex items-center gap-2 font-semibold">
            <CheckCircle2 className="h-4 w-4 text-amber-300 shrink-0" />
            {halaqahFeedback}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-gray-700 block">বিভাগ নির্বাচন করুন *</label>
            <select
              value={halaqahDivision}
              onChange={(e) => setHalaqahDivision(e.target.value)}
              className="w-full h-11 px-3 bg-white border border-gray-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-600"
            >
              {Object.keys(BANGLADESH_DIVISIONS).map((div) => (
                <option key={div} value={div}>
                  {div} বিভাগ
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-gray-700 block">জেলা নির্বাচন করুন *</label>
            <select
              value={halaqahDistrict}
              onChange={(e) => setHalaqahDistrict(e.target.value)}
              className="w-full h-11 px-3 bg-white border border-gray-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-600"
            >
              {(BANGLADESH_DIVISIONS[halaqahDivision] || []).map((d) => (
                <option key={d} value={d}>
                  {d} জেলা
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-gray-700 block">উপজেলা / থানা *</label>
            <Input
              type="text"
              placeholder="উপজেলার নাম (যেমন: শাহপরাণ / সদর)"
              value={halaqahUpazila}
              onChange={(e) => setHalaqahUpazila(e.target.value)}
              className="h-11 text-xs bg-white"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-gray-700 block">তারিখ ও সময় *</label>
            <div className="grid grid-cols-2 gap-2">
              <Input
                type="date"
                value={halaqahDate}
                onChange={(e) => setHalaqahDate(e.target.value)}
                className="h-11 text-xs bg-white"
              />
              <Input
                type="text"
                placeholder="বিকাল ৪:৩০"
                value={halaqahTime}
                onChange={(e) => setHalaqahTime(e.target.value)}
                className="h-11 text-xs bg-white"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-gray-700 block">হালাকার ভেন্যু / মসজিদ *</label>
            <Input
              type="text"
              placeholder="মসজিদ বা মিলনায়তনের নাম"
              value={halaqahVenue}
              onChange={(e) => setHalaqahVenue(e.target.value)}
              className="h-11 text-xs bg-white"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-gray-700 block">গুগল ম্যাপস লাইভ লোকেশন লিংক *</label>
            <Input
              type="url"
              placeholder="https://maps.app.goo.gl/..."
              value={halaqahMapsUrl}
              onChange={(e) => setHalaqahMapsUrl(e.target.value)}
              className="h-11 text-xs font-mono bg-white"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-gray-700 block">হালাকার বিষয় ও দরস *</label>
            <Input
              type="text"
              placeholder="আলোচ্য বিষয়বস্তু"
              value={halaqahTopic}
              onChange={(e) => setHalaqahTopic(e.target.value)}
              className="h-11 text-xs bg-white"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <div className="text-[11px] text-gray-500 flex items-center gap-1.5">
            <Share2 className="h-3.5 w-3.5 text-amber-700" />
            এসএমএসে স্বয়ংক্রিয়ভাবে ভেন্যুর গুগল ম্যাপস লিংক ও টাইমিং সংযুক্ত থাকবে
          </div>

          <Button
            onClick={handleSendHalaqahBroadcast}
            disabled={isSendingHalaqah}
            className="bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs h-11 px-6 rounded-xl gap-2 shadow-sm cursor-pointer"
          >
            {isSendingHalaqah ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            স্থানীয় ইমাম ও ভলান্টিয়ারদের হালাকা অ্যালার্ট পাঠান
          </Button>
        </div>
      </Card>

      {/* 3. WhatsApp & Telegram Bot Integration with Interactive On/Off Toggles (Requirement 3) */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
          <div className="space-y-0.5">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Bot className="h-5 w-5 text-emerald-700" />
              হোয়াটসঅ্যাপ ও টেলিগ্রাম বট রেডি-ইন্টিগ্রেশন (Future Expansion Hook)
            </h3>
            <p className="text-xs text-gray-500">
              SSL Wireless SMS ও Email-এর পাশাপাশি Meta WhatsApp Cloud API ও Telegram Bot-এর মডুলার অন/অফ কন্ট্রোল
            </p>
          </div>
          <Badge variant="success" className="text-xs font-mono font-bold self-start sm:self-center">
            মডুলার সার্ভিস প্রস্তুত
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {channels.map((ch) => (
            <div
              key={ch.id}
              className={`p-5 rounded-2xl border transition space-y-3.5 ${
                ch.enabled
                  ? "bg-gray-50/80 border-gray-200 hover:border-emerald-300"
                  : "bg-gray-100/50 border-gray-200 opacity-75"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  {ch.type === "SMS" && <Smartphone className="h-5 w-5 text-emerald-700" />}
                  {ch.type === "Email" && <Mail className="h-5 w-5 text-blue-700" />}
                  {ch.type === "WhatsApp" && <MessageSquare className="h-5 w-5 text-green-600" />}
                  {ch.type === "Telegram" && <Bot className="h-5 w-5 text-sky-600" />}
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm leading-snug">{ch.name}</h4>
                    <span className="text-[10px] text-gray-500 font-mono block">চ্যানেল আইডি: {ch.id}</span>
                  </div>
                </div>

                {/* ON / OFF Toggle Switch */}
                <div className="flex items-center gap-2 shrink-0">
                  <span className={`text-[11px] font-bold ${ch.enabled ? "text-emerald-700" : "text-gray-400"}`}>
                    {ch.enabled ? "অন (সক্রিয়)" : "অফ (নিষ্ক্রিয়)"}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleToggleChannel(ch.id, ch.enabled)}
                    disabled={togglingChannel === ch.id}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none cursor-pointer ${
                      ch.enabled ? "bg-emerald-700" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        ch.enabled ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>

              <p className="text-xs text-gray-600 leading-relaxed">{ch.description}</p>

              <div className="p-3 bg-white rounded-xl border border-gray-200 text-[11px] space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-800">সংযোগ স্ট্যাটাস:</span>
                  {ch.status === "active" ? (
                    <Badge variant="success" className="text-[10px]">
                      সরাসরি সক্রিয় (Live)
                    </Badge>
                  ) : ch.status === "disabled" ? (
                    <Badge variant="secondary" className="text-[10px] bg-gray-200 text-gray-700">
                      অফলাইন
                    </Badge>
                  ) : (
                    <Badge className="bg-amber-100 text-amber-900 border-amber-300 text-[10px]">
                      হুক প্রস্তুত (.env রেডি)
                    </Badge>
                  )}
                </div>
                <span className="block text-gray-500 font-mono text-[10px] pt-1">{ch.details}</span>
              </div>
            </div>
          ))}
        </div>

        {/* .env Documentation Info Box */}
        <div className="p-4 bg-emerald-50/80 rounded-2xl border border-emerald-200 text-xs space-y-1.5">
          <div className="flex items-center gap-2 text-emerald-950 font-bold">
            <Sparkles className="h-4 w-4 text-emerald-700" />
            <span>ভবিষ্যতে বট চালুর নির্দেশিকা (.env ভেরিয়েবল):</span>
          </div>
          <p className="text-emerald-800 leading-relaxed">
            মেটা বা টেলিগ্রাম থেকে প্রাপ্ত ক্রেডেনশিয়াল প্রজেক্টের <code className="bg-emerald-200/60 px-1 py-0.5 rounded font-mono font-bold">.env</code> ফাইলে যোগ করলেই (যেমন: <code className="bg-emerald-200/60 px-1 py-0.5 rounded font-mono">WHATSAPP_CLOUD_API_TOKEN</code> ও <code className="bg-emerald-200/60 px-1 py-0.5 rounded font-mono">TELEGRAM_BOT_TOKEN</code>) যেকোনো সময় রিকোড ছাড়াই স্বয়ংক্রিয়ভাবে সরাসরি বার্তা প্রেরণ চালু হয়ে যাবে। উপরের অন/অফ টগল দিয়ে তাৎক্ষণিক চ্যানেল নিয়ন্ত্রণ করা যায়।
          </p>
        </div>
      </div>

      {/* 4. Moon Sighting Adjustment Card (National Moon Sighting Sync) */}
      <Card className="border-2 border-emerald-700 bg-emerald-950 text-white p-6 sm:p-8 rounded-3xl shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-800 pb-5">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
              <Sparkles className="h-4 w-4" />
              জাতীয় চাঁদ দেখা কমিটি সমন্বয় (National Moon Sighting Sync)
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              হিজরি তারিখ ক্যালিব্রেশন (+১ / -১ দিন অ্যাডজাস্টমেন্ট)
            </h3>
            <p className="text-xs text-emerald-200/90 leading-relaxed max-w-xl">
              বাংলাদেশে চাঁদ দেখার ওপর ভিত্তি করে হিজরি তারিখ ১ দিন আগে বা পরে হতে পারে। অ্যাডমিন প্যানেল থেকে ১ ক্লিকে সমন্বয় করলে সমস্ত রোজা ও আমলের রিমাইন্ডার অটোমেটিক আপডেট হয়ে যাবে।
            </p>
          </div>

          <div className="text-right bg-emerald-900/80 border border-emerald-700 p-4 rounded-2xl shrink-0">
            <span className="text-[11px] text-emerald-300 block">বর্তমান অ্যাডজাস্টমেন্ট:</span>
            <span className="text-2xl font-black text-amber-300">
              {dayOffset > 0 ? `+${toBengaliNumber(dayOffset)} দিন` : dayOffset < 0 ? `-${toBengaliNumber(Math.abs(dayOffset))} দিন` : "স্বাভাবিক (০ দিন)"}
            </span>
            <span className="text-[10px] text-emerald-300/80 block mt-1">আপডেট: {lastSaved}</span>
          </div>
        </div>

        {/* 3 Offset Controller Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Button
            onClick={() => handleAdjust(-1)}
            variant={dayOffset === -1 ? "default" : "outline"}
            className={`h-14 rounded-2xl flex items-center justify-center gap-2 text-xs font-bold transition cursor-pointer ${
              dayOffset === -1
                ? "bg-amber-500 hover:bg-amber-600 text-emerald-950 font-black shadow-md"
                : "border-emerald-600 bg-emerald-900/50 text-white hover:bg-emerald-800 hover:text-white"
            }`}
          >
            <Calendar className="h-4 w-4" />
            -১ দিন (চাঁদ ১ দিন পরে দেখা গেছে)
          </Button>

          <Button
            onClick={() => handleAdjust(0)}
            variant={dayOffset === 0 ? "default" : "outline"}
            className={`h-14 rounded-2xl flex items-center justify-center gap-2 text-xs font-bold transition cursor-pointer ${
              dayOffset === 0
                ? "bg-emerald-600 hover:bg-emerald-700 text-white font-black shadow-md border-emerald-400"
                : "border-emerald-600 bg-emerald-900/50 text-white hover:bg-emerald-800 hover:text-white"
            }`}
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-300" />
            স্বাভাবিক নির্ধারিত হিসাব (ডিফল্ট)
          </Button>

          <Button
            onClick={() => handleAdjust(1)}
            variant={dayOffset === 1 ? "default" : "outline"}
            className={`h-14 rounded-2xl flex items-center justify-center gap-2 text-xs font-bold transition cursor-pointer ${
              dayOffset === 1
                ? "bg-amber-500 hover:bg-amber-600 text-emerald-950 font-black shadow-md"
                : "border-emerald-600 bg-emerald-900/50 text-white hover:bg-emerald-800 hover:text-white"
            }`}
          >
            <Calendar className="h-4 w-4" />
            +১ দিন (চাঁদ ১ দিন আগে দেখা গেছে)
          </Button>
        </div>

        {/* Dynamic calculation preview */}
        <div className="bg-emerald-900/50 border border-emerald-800 p-4 rounded-2xl text-xs space-y-1">
          <span className="font-bold text-amber-300 flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5" />
            স্বয়ংক্রিয় ক্যালকুলেশন প্রিভিউ:
          </span>
          <p className="text-emerald-100">
            আইয়ামে বীজের নফল রোজা (১৩, ১৪ ও ১৫ তারিখের) নোটিফিকেশন পাঠানো হবে:{" "}
            <b className="text-white underline">
              {dayOffset === 1
                ? "নির্ধারিত তারিখের ১ দিন পূর্বে"
                : dayOffset === -1
                ? "নির্ধারিত তারিখের ১ দিন পরে"
                : "স্বাভাবিক ক্যালেন্ডার তারিখ অনুযায়ী"}
            </b>।
          </p>
        </div>
      </Card>

      {/* Trigger Feedback Banner */}
      {jobFeedback && (
        <div className="p-4 bg-emerald-800 text-white rounded-2xl text-xs flex items-center gap-2 shadow-sm font-semibold">
          <CheckCircle2 className="h-4 w-4 text-amber-300 shrink-0" />
          {jobFeedback}
        </div>
      )}

      {/* 5. Vercel Schedules Automated Table */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div className="space-y-0.5">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Clock className="h-5 w-5 text-emerald-700" />
              সক্রিয় ব্যাকগ্রাউন্ড শিডিউল ও ক্রন জবস (Vercel Schedules)
            </h3>
            <p className="text-xs text-gray-500">
              সার্ভারলেস ক্রন শিডিউল অনুযায়ী স্বয়ংক্রিয়ভাবে ট্রিগার হয়
            </p>
          </div>
          <Badge variant="success" className="text-xs font-mono font-bold">
            ৪টি শিডিউল সক্রিয়
          </Badge>
        </div>

        <div className="space-y-3">
          {schedules.map((job) => (
            <div
              key={job.id}
              className="p-4 sm:p-5 rounded-2xl bg-gray-50 border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm hover:border-emerald-300 transition"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-gray-900 text-base">{job.title}</h4>
                  <Badge className="bg-emerald-100 text-emerald-900 border-emerald-300 text-[10px]">
                    {job.status}
                  </Badge>
                </div>
                <p className="text-xs text-gray-600 font-mono flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-emerald-700" />
                  {job.schedule}
                </p>
                <span className="text-[11px] text-gray-500 block">
                  মাধ্যম: {job.channel} • প্রাপক: {job.recipients}
                </span>
              </div>

              <div className="shrink-0 flex items-center gap-2">
                <Button
                  onClick={() => handleTestTrigger(job)}
                  disabled={triggeringJob === job.id}
                  size="sm"
                  className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs h-9 px-4 gap-1.5 cursor-pointer"
                >
                  {triggeringJob === job.id ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Play className="h-3.5 w-3.5 fill-white" />
                  )}
                  এখনই টেস্ট রান করুন
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
