"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sliders,
  CreditCard,
  Video,
  Bot,
  Building,
  MessageSquare,
  AlertTriangle,
  Phone,
  Save,
  CheckCircle2,
  RefreshCw,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Radio,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface FeatureFlag {
  id: string;
  key: string;
  name: string;
  description: string | null;
  isEnabled: boolean;
  category: string;
  metadata?: Record<string, any> | null;
  updatedAt: string;
}

interface SystemSetting {
  id: string;
  key: string;
  value: string;
  valueType: string;
  category: string;
  description: string | null;
  isPublic: boolean;
}

export default function AdminSettingsPage() {
  const { lang, t } = useLanguage();
  const [flags, setFlags] = useState<FeatureFlag[]>([]);
  const [settings, setSettings] = useState<SystemSetting[]>([]);
  const [loading, setLoading] = useState(true);
  const [togglingKey, setTogglingKey] = useState<string | null>(null);
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Editable settings inputs
  const [bannerAlertText, setBannerAlertText] = useState("");
  const [contactHotline, setContactHotline] = useState("");
  const [emergencyBanner, setEmergencyBanner] = useState(false);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  // Load flags and settings on mount
  const loadData = async () => {
    setLoading(true);
    try {
      const [resFlags, resSettings] = await Promise.all([
        fetch("/api/admin/features"),
        fetch("/api/admin/settings"),
      ]);

      const dataFlags = await resFlags.json();
      const dataSettings = await resSettings.json();

      if (dataFlags.success && dataFlags.flags) {
        setFlags(dataFlags.flags);
      }

      if (dataSettings.success && dataSettings.settings) {
        setSettings(dataSettings.settings);
        const sMap = new Map(dataSettings.settings.map((s: SystemSetting) => [s.key, s.value]));
        setBannerAlertText((sMap.get("banner_alert_text") as string) || "");
        setContactHotline((sMap.get("contact_hotline") as string) || "");
        setEmergencyBanner(sMap.get("emergency_relief_banner") === "true");
        setMaintenanceMode(sMap.get("maintenance_mode") === "true");
      }
    } catch (err) {
      console.error("Failed to load admin settings:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const showToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 4000);
  };

  // Toggle Feature Flag
  const handleToggleFlag = async (flag: FeatureFlag) => {
    setTogglingKey(flag.key);
    try {
      const res = await fetch("/api/admin/features", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: flag.key,
          isEnabled: !flag.isEnabled,
        }),
      });
      const data = await res.json();
      if (data.success && data.flag) {
        setFlags((prev) =>
          prev.map((f) => (f.key === flag.key ? { ...f, isEnabled: data.flag.isEnabled } : f))
        );
        showToast(
          `'${flag.name}' মডিউল ${!flag.isEnabled ? "সক্রিয় (Active)" : "নিষ্ক্রিয় (Disabled)"} করা হয়েছে। মেইন ওয়েবসাইটে সাথে সাথে কার্যকর!`
        );
      }
    } catch (err) {
      console.error("Toggle failed", err);
    } finally {
      setTogglingKey(null);
    }
  };

  // Save specific system setting
  const handleSaveSetting = async (key: string, value: string) => {
    setSavingKey(key);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, value }),
      });
      const data = await res.json();
      if (data.success) {
        showToast(`সিস্টেম সেটিং '${key}' সফলভাবে সংরক্ষিত ও লাইভ আপডেট হয়েছে!`);
      }
    } catch (err) {
      console.error("Save setting failed", err);
    } finally {
      setSavingKey(null);
    }
  };

  const getModuleIcon = (key: string) => {
    switch (key) {
      case "payment_gateway":
        return <CreditCard className="h-5 w-5 text-pink-600" />;
      case "live_webinar":
        return <Video className="h-5 w-5 text-red-600" />;
      case "bot_notifications":
        return <Bot className="h-5 w-5 text-emerald-600" />;
      case "public_hall_booking":
        return <Building className="h-5 w-5 text-blue-600" />;
      case "interactive_dawah_qna":
        return <MessageSquare className="h-5 w-5 text-amber-600" />;
      default:
        return <Sliders className="h-5 w-5 text-emerald-600" />;
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 max-w-6xl py-8 space-y-8 font-bangla">
      {/* Toast Alert */}
      {successToast && (
        <div className="fixed top-20 right-6 z-50 bg-emerald-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-emerald-600 animate-in slide-in-from-top-3">
          <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-semibold">{successToast}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-white/10 text-white">
              <Sliders className="h-6 w-6" />
            </span>
            <Badge className="bg-emerald-600 text-emerald-100 border-none text-xs">
              ডাটাবেস লাইভ কানেকশন
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t("ফিচার ফ্ল্যাগ ও সিস্টেম সেটিংস কনসোল", "Feature Flags & System Settings Console")}
          </h1>
          <p className="text-xs sm:text-sm text-emerald-200/90 max-w-2xl">
            {t(
              "এখানে কোনো নতুন মডিউল (পেমেন্ট গেটওয়ে, লাইভ ওয়েবিনার বা বট) সক্রিয় করলে মেইন ওয়েবসাইটে কোনো নতুন কোড ডিপ্লয় করা ছাড়াই স্বয়ংক্রিয়ভাবে সেটি লাইভ চালু হয়ে যায়।",
              "Enabling any module here will automatically activate it on the main public website in real-time without requiring re-compilation."
            )}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Button
            onClick={loadData}
            variant="outline"
            className="rounded-xl border-emerald-600 bg-emerald-950/60 text-white hover:bg-emerald-800 text-xs gap-2"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>রিফ্রেশ</span>
          </Button>
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs rounded-xl shadow-md transition-all"
          >
            <span>মেইন ওয়েবসাইট দেখুন</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Section 1: Feature Flags (Dynamic Modules) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-500" />
              <span>{t("ডায়নামিক মডিউল ও ফিচার ফ্ল্যাগসমূহ", "Dynamic Modules & Feature Flags")}</span>
            </h2>
            <p className="text-xs text-gray-500">
              ডাটাবেসের <code className="font-mono bg-gray-100 px-1 py-0.5 rounded text-emerald-800">FeatureFlag</code> টেবিলের সাথে সংযুক্ত
            </p>
          </div>
          <Badge variant="outline" className="text-emerald-800 border-emerald-300">
            {flags.filter((f) => f.isEnabled).length} টি মডিউল বর্তমানে লাইভ সক্রিয়
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {flags.map((flag) => {
            const isToggling = togglingKey === flag.key;
            return (
              <Card
                key={flag.id}
                className={`rounded-2xl transition-all border-2 ${
                  flag.isEnabled
                    ? "border-emerald-500/80 bg-gradient-to-br from-emerald-50/40 via-white to-teal-50/30 shadow-md"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <CardContent className="p-5 flex flex-col justify-between h-full space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2.5 rounded-xl bg-gray-100 shrink-0">
                          {getModuleIcon(flag.key)}
                        </div>
                        <div>
                          <h3 className="font-bold text-sm sm:text-base text-gray-900 leading-tight">
                            {flag.name}
                          </h3>
                          <span className="font-mono text-[11px] text-gray-400 block pt-0.5">
                            Key: {flag.key}
                          </span>
                        </div>
                      </div>

                      <Badge
                        className={`text-xs px-2.5 py-0.5 rounded-full shrink-0 font-bold ${
                          flag.isEnabled
                            ? "bg-emerald-600 text-white"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {flag.isEnabled ? "লাইভ সক্রিয় (Active)" : "নিষ্ক্রিয় (Disabled)"}
                      </Badge>
                    </div>

                    <p className="text-xs text-gray-600 leading-relaxed pt-1">
                      {flag.description}
                    </p>
                  </div>

                  {/* Switch and Action Status */}
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                    <div className="text-[11px] text-gray-500 flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                      <span>মেইন ওয়েবসাইটে রিয়েলটাইম সিংক</span>
                    </div>

                    <Button
                      onClick={() => handleToggleFlag(flag)}
                      disabled={isToggling}
                      className={`text-xs font-bold rounded-xl h-9 px-4 transition-all cursor-pointer ${
                        flag.isEnabled
                          ? "bg-red-50 text-red-700 hover:bg-red-100 border border-red-200"
                          : "bg-emerald-700 text-white hover:bg-emerald-800 shadow-sm"
                      }`}
                    >
                      {isToggling ? (
                        <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                      ) : flag.isEnabled ? (
                        "বন্ধ করুন (Turn OFF)"
                      ) : (
                        "চালু করুন (Turn ON)"
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Section 2: Global System Settings */}
      <div className="space-y-4 pt-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Radio className="h-5 w-5 text-emerald-700" />
            <span>{t("গ্লোবাল সিস্টেম সেটিংস ও স্ক্রোলিং ঘোষণা", "Global System Settings & Ticker")}</span>
          </h2>
          <p className="text-xs text-gray-500">
            ডাটাবেসের <code className="font-mono bg-gray-100 px-1 py-0.5 rounded text-emerald-800">SystemSetting</code> টেবিলের সাথে সংযুক্ত
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Setting 1: Banner Alert Text */}
          <Card className="rounded-2xl border-gray-200 shadow-sm bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold text-gray-900">
                {t("হোমপেজের জরুরি স্ক্রোলিং নোটিশ (Alert Ticker)", "Homepage Alert Ticker")}
              </CardTitle>
              <CardDescription className="text-xs text-gray-500">
                মেইন হোমপেজের হিরো সেকশনের নিচে ব্রেকিং নিউজ বারে প্রদর্শিত বার্তা।
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Input
                value={bannerAlertText}
                onChange={(e) => setBannerAlertText(e.target.value)}
                placeholder="ঘোষণা বার্তা লিখুন..."
                className="text-xs rounded-xl"
              />
              <Button
                onClick={() => handleSaveSetting("banner_alert_text", bannerAlertText)}
                disabled={savingKey === "banner_alert_text"}
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold h-9 text-xs rounded-xl gap-2 cursor-pointer"
              >
                {savingKey === "banner_alert_text" ? (
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Save className="h-3.5 w-3.5" />
                )}
                <span>সংরক্ষণ করুন</span>
              </Button>
            </CardContent>
          </Card>

          {/* Setting 2: Emergency Relief Banner Toggle */}
          <Card className="rounded-2xl border-gray-200 shadow-sm bg-white">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-bold text-gray-900 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  <span>{t("জরুরি দুর্যোগ ও ত্রাণ সহায়তা ব্যানার", "Emergency Relief Banner")}</span>
                </CardTitle>
                <Badge className={emergencyBanner ? "bg-red-600 text-white" : "bg-gray-100 text-gray-600"}>
                  {emergencyBanner ? "সক্রিয়" : "বন্ধ"}
                </Badge>
              </div>
              <CardDescription className="text-xs text-gray-500">
                চালু করলে ওয়েবসাইটের একদম শীর্ষে বিশেষ জাতীয় দুর্যোগ ত্রাণ কল ব্যানার ভেসে উঠবে।
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                onClick={async () => {
                  const newVal = !emergencyBanner;
                  setEmergencyBanner(newVal);
                  await handleSaveSetting("emergency_relief_banner", String(newVal));
                }}
                disabled={savingKey === "emergency_relief_banner"}
                className={`w-full font-bold h-9 text-xs rounded-xl gap-2 cursor-pointer ${
                  emergencyBanner
                    ? "bg-red-50 text-red-700 hover:bg-red-100 border border-red-300"
                    : "bg-red-600 hover:bg-red-700 text-white shadow-sm"
                }`}
              >
                {emergencyBanner ? "ব্যানার নিষ্ক্রিয় করুন" : "🚨 জরুরি ত্রাণ ব্যানার চালু করুন"}
              </Button>
            </CardContent>
          </Card>

          {/* Setting 3: Central Hotline Phone */}
          <Card className="rounded-2xl border-gray-200 shadow-sm bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <Phone className="h-4 w-4 text-emerald-600" />
                <span>{t("কেন্দ্রীয় সমন্বয় হটলাইন নম্বর", "Central Support Hotline")}</span>
              </CardTitle>
              <CardDescription className="text-xs text-gray-500">
                হেডার, ফুটার ও নোটিফিকেশনে অফিসিয়াল যোগাযোগ নম্বর হিসেবে ব্যবহৃত হবে।
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Input
                value={contactHotline}
                onChange={(e) => setContactHotline(e.target.value)}
                placeholder="+৮৮০ ৯৬১০-০০১০৮৯"
                className="text-xs rounded-xl"
              />
              <Button
                onClick={() => handleSaveSetting("contact_hotline", contactHotline)}
                disabled={savingKey === "contact_hotline"}
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold h-9 text-xs rounded-xl gap-2 cursor-pointer"
              >
                {savingKey === "contact_hotline" ? (
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Save className="h-3.5 w-3.5" />
                )}
                <span>হটলাইন নম্বর আপডেট করুন</span>
              </Button>
            </CardContent>
          </Card>

          {/* Setting 4: Maintenance Mode */}
          <Card className="rounded-2xl border-gray-200 shadow-sm bg-white">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-bold text-gray-900">
                  {t("সাইট রক্ষণাবেক্ষণ মোড", "Maintenance Mode")}
                </CardTitle>
                <Badge className={maintenanceMode ? "bg-amber-600 text-white" : "bg-gray-100 text-gray-600"}>
                  {maintenanceMode ? "সক্রিয়" : "স্বাভাবিক"}
                </Badge>
              </div>
              <CardDescription className="text-xs text-gray-500">
                জরুরি সিস্টেম আপগ্রেডের সময় পাবলিক ভিজিটরদের নোটিশ প্রদান করে।
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                onClick={async () => {
                  const newVal = !maintenanceMode;
                  setMaintenanceMode(newVal);
                  await handleSaveSetting("maintenance_mode", String(newVal));
                }}
                disabled={savingKey === "maintenance_mode"}
                className={`w-full font-bold h-9 text-xs rounded-xl gap-2 cursor-pointer ${
                  maintenanceMode
                    ? "bg-amber-100 text-amber-800 hover:bg-amber-200"
                    : "bg-gray-800 hover:bg-gray-900 text-white"
                }`}
              >
                {maintenanceMode ? "স্বাভাবিক মোডে ফেরত যান" : "রক্ষণাবেক্ষণ মোড চালু করুন"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
