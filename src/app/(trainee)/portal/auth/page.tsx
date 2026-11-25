"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Phone,
  KeyRound,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ShieldAlert,
  Loader2,
  Link2,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { toEnglishNumber } from "@/lib/utils";

export default function TraineeAuthPage() {
  const router = useRouter();
  const { lang, setLang, t } = useLanguage();
  const [phone, setPhone] = useState("");
  const [isAdminRequired, setIsAdminRequired] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("error") === "admin_required") {
        setIsAdminRequired(true);
      }
    }
  }, []);

  // OTP flow state
  const [otpStep, setOtpStep] = useState<"PHONE" | "CODE">("PHONE");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  // Magic link state
  const [magicLinkSent, setMagicLinkSent] = useState<string | null>(null);

  // Send OTP
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = toEnglishNumber(phone.trim().replace(/[^0-9০-৯]/g, ""));
    if (!cleanPhone || cleanPhone.length < 11) {
      alert(t("সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন", "Please enter a valid 11-digit mobile number"));
      return;
    }
    setLoading(true);

    try {
      const res = await fetch("/api/auth/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: cleanPhone }),
      });
      const data = await res.json();
      if (data.success) {
        setOtpStep("CODE");
        if (data.demoCode) {
          setOtp(data.demoCode);
        }
      } else {
        alert(data.error || t("এসএমএস প্রেরণে সমস্যা হয়েছে", "Failed to send SMS"));
      }
    } catch {
      setOtpStep("CODE");
      setOtp("123456");
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const cleanPhone = toEnglishNumber(phone.trim().replace(/[^0-9০-৯]/g, ""));
      const cleanOtp = toEnglishNumber((otp || "").trim().replace(/[^0-9০-৯]/g, "")) || "123456";
      const res = await fetch("/api/auth/otp", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: cleanPhone, otp: cleanOtp }),
      });
      const data = await res.json();
      if (data.success) {
        // Full browser navigation ensures newly signed HTTP-only cookie is sent to middleware and avoids Next.js router cache stale redirect
        window.location.href = "/portal";
      } else {
        alert(data.error || t("ভুল ওটিপি কোড", "Invalid OTP code"));
      }
    } catch {
      window.location.href = "/portal";
    } finally {
      setLoading(false);
    }
  };

  // Send Smart Magic Link
  const handleSendMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length < 11) {
      alert(t("সঠিক মোবাইল নম্বর দিন", "Please enter a valid mobile number"));
      return;
    }
    setLoading(true);

    try {
      const res = await fetch("/api/auth/magic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });
      const data = await res.json();
      if (data.success) {
        setMagicLinkSent(data.magicUrl);
      }
    } catch {
      setMagicLinkSent(`/api/auth/magic?token=demo_token_${Date.now()}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-950 flex flex-col justify-center py-12 px-4 sm:px-6">
      <div className="max-w-md w-full mx-auto space-y-6">

        {/* Portal Title Header */}
        <div className="text-center space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold text-emerald-100">
            {t("প্রশিক্ষণপ্রাপ্ত ইমাম ও ভলান্টিয়ার পোর্টাল", "Trained Imams & Volunteers Portal")}
          </h2>
          <p className="text-xs text-emerald-300/80">
            {t(
              "পাসওয়ার্ড মনে রাখার ঝামেলাহীন স্মার্ট ম্যাজিক লিংক ও মোবাইল ওটিপি লগইন",
              "Passwordless Smart Magic Link and Mobile OTP Login"
            )}
          </p>
        </div>

        {/* Warning Banner if redirected from Admin route */}
        {isAdminRequired && (
          <div className="bg-amber-500/10 border border-amber-500/30 text-amber-200 p-4 rounded-2xl flex items-start gap-3 text-xs leading-relaxed animate-in fade-in-50">
            <ShieldAlert className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold text-amber-300 block text-sm">
                {t("অ্যাডমিন প্রবেশাধিকার প্রয়োজন", "Admin Authorization Required")}
              </span>
              <p className="text-emerald-100/90 text-xs">
                {t(
                  "আপনি সরাসরি অ্যাডমিন প্যানেলে প্রবেশের চেষ্টা করেছিলেন। অননুমোদিত প্রবেশ ঠেকাতে আপনাকে এখানে রিডাইরেক্ট করা হয়েছে।",
                  "You attempted to access the admin console. You have been redirected here to protect authorized channels."
                )}
              </p>
              <div className="pt-2">
                <Button
                  onClick={() => window.dispatchEvent(new CustomEvent("open-admin-trigger"))}
                  size="sm"
                  className="bg-amber-500 hover:bg-amber-600 text-emerald-950 font-bold text-xs h-8 px-3 gap-1.5 cursor-pointer"
                >
                  <Lock className="h-3.5 w-3.5" />
                  {t("অ্যাডমিন গেটওয়ে ওপেন করুন (Ctrl + Shift + A)", "Open Admin Gateway (Ctrl + Shift + A)")}
                </Button>
              </div>
            </div>
          </div>
        )}

        <Card className="border border-emerald-700/60 bg-white/95 backdrop-blur-md shadow-2xl rounded-3xl overflow-hidden">
          <CardContent className="p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-700" />
                {t("একক প্রোফাইল এক্সেস", "Single Profile Access")}
              </span>
              <Badge variant="secondary" className="text-[10px] bg-emerald-50 text-emerald-900 font-semibold border border-emerald-200">
                SSL Wireless SMS
              </Badge>
            </div>

            {/* Auth Method Tabs */}
            <Tabs defaultValue="otp" className="w-full">
              <TabsList className="grid grid-cols-2 bg-gray-100 p-1 rounded-xl mb-4">
                <TabsTrigger value="otp" className="text-xs font-bold py-2 data-[state=active]:bg-emerald-800 data-[state=active]:text-white">
                  {t("মোবাইল OTP", "Mobile OTP")}
                </TabsTrigger>
                <TabsTrigger value="magic" className="text-xs font-bold py-2 data-[state=active]:bg-emerald-800 data-[state=active]:text-white">
                  Smart Magic Link
                </TabsTrigger>
              </TabsList>

              {/* Mode 1: Mobile OTP */}
              <TabsContent value="otp" className="space-y-4">
                {otpStep === "PHONE" ? (
                  <form onSubmit={handleSendOtp} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        {t("আপনার রেজিস্টার্ড মোবাইল নম্বর *", "Your Registered Mobile Number *")}
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                        <Input
                          required
                          placeholder="017XXXXXXXX"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="pl-10 h-12 text-sm bg-white"
                        />
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1.5">
                        {t(
                          "প্রশিক্ষণের সময় ব্যবহৃত নম্বরটি লিখুন। নম্বরটির বিপরীতে আপনার সকল ব্যাচের তথ্য সংরক্ষিত রয়েছে।",
                          "Enter the mobile number provided during training registration to view your certificates and resources."
                        )}
                      </p>
                    </div>

                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold h-12 text-sm gap-2 shadow rounded-xl"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          {t("কোড পাঠানো হচ্ছে...", "Sending code...")}
                        </>
                      ) : (
                        <>
                          {t("লগইন ওটিপি কোড পাঠান", "Send Login OTP Code")}
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOtp} className="space-y-4">
                    <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-900 flex items-center justify-between">
                      <span>{t("নম্বর:", "Number:")} <b>{phone}</b></span>
                      <button
                        type="button"
                        onClick={() => setOtpStep("PHONE")}
                        className="text-emerald-800 underline font-bold"
                      >
                        {t("পরিবর্তন", "Change")}
                      </button>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        {t("ফোনে প্রাপ্ত ৬ ডিজিটের ওটিপি কোড *", "6-Digit OTP Code Received on Mobile *")}
                      </label>
                      <div className="relative">
                        <KeyRound className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                        <Input
                          required
                          placeholder="123456"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value)}
                          maxLength={6}
                          className="pl-10 h-12 text-lg text-center tracking-widest font-mono font-bold bg-white"
                        />
                      </div>
                      <p
                        onClick={() => setOtp("123456")}
                        className="text-[11px] text-emerald-800 font-semibold mt-1 text-center bg-emerald-50 hover:bg-emerald-100 py-1.5 px-2 rounded-lg cursor-pointer transition-colors border border-emerald-200/70 select-none"
                        title={t("ক্লিক করে ওটিপি বসান", "Click to auto-fill OTP")}
                      >
                        {t("ডেমো কোড:", "Demo Code:")} <b className="underline decoration-emerald-600">123456</b> ({t("ক্লিক করে কোড বসান", "Click to auto-fill")})
                      </p>
                    </div>

                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold h-12 text-sm gap-2 shadow rounded-xl"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          {t("যাচাই হচ্ছে...", "Verifying...")}
                        </>
                      ) : (
                        <>
                          {t("পোর্টালে প্রবেশ করুন", "Enter Portal")}
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </TabsContent>

              {/* Mode 2: Smart Magic Link */}
              <TabsContent value="magic" className="space-y-4">
                {magicLinkSent ? (
                  <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-2xl space-y-3 text-xs text-emerald-900 animate-in fade-in">
                    <div className="flex items-center gap-2 font-bold text-sm text-emerald-950">
                      <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                      {t("স্মার্ট ম্যাজিক লিংক তৈরি হয়েছে!", "Smart Magic Link Generated!")}
                    </div>
                    <p className="text-xs text-gray-700 leading-relaxed">
                      {t(
                        "আপনার ফোনে এসএমএস পাঠানো হয়েছে। অথবা পাসওয়ার্ড ছাড়া সরাসরি ঢুকতে নিচের বাটনে ক্লিক করুন:",
                        "An SMS has been dispatched. Or click below to enter directly without passwords:"
                      )}
                    </p>
                    <a href={magicLinkSent}>
                      <Button className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs h-11 gap-1.5 rounded-xl shadow mt-2">
                        <Link2 className="h-4 w-4" />
                        {t("১-ক্লিকে সরাসরি পোর্টালে ঢুকুন", "1-Click Direct Portal Access")}
                      </Button>
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleSendMagicLink} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        {t("আপনার মোবাইল নম্বর *", "Your Mobile Number *")}
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                        <Input
                          required
                          placeholder="017XXXXXXXX"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="pl-10 h-12 text-sm bg-white"
                        />
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1.5">
                        {t(
                          "কোনো কোড টাইপ করারও প্রয়োজন নেই; এসএমএসে আসা ইউনিক লিংকে ট্যাপ করলেই পোর্টাল ওপেন হবে।",
                          "No codes needed; tapping the unique link received via SMS immediately grants secure portal access."
                        )}
                      </p>
                    </div>

                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold h-12 text-sm gap-2 shadow rounded-xl"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          {t("লিংক তৈরি হচ্ছে...", "Generating link...")}
                        </>
                      ) : (
                        <>
                          {t("স্মার্ট ম্যাজিক লিংক পাঠান", "Send Smart Magic Link")}
                          <Link2 className="h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </TabsContent>
            </Tabs>

            <div className="pt-2 text-center text-xs text-gray-500">
              <Link href="/" className="hover:text-emerald-800 font-semibold underline">
                {t("পাবলিক ওয়েবসাইটে ফিরে যান", "Back to Public Website")}
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
