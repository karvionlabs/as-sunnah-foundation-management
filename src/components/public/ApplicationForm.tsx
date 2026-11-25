"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  Loader2,
  QrCode,
  Download,
  ShieldCheck,
  AlertCircle,
  AlertTriangle,
  Check,
  UserCheck,
  Smartphone,
  KeyRound,
  FileQuestion,
  MessageCircle,
} from "lucide-react";
import QRCode from "qrcode";
import { toBengaliNumber, localizeEventTitle } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import type { CustomQuestion } from "@/lib/mock-data";

interface ApplicationFormProps {
  eventSlug?: string;
  eventTitle?: string;
  customQuestions?: CustomQuestion[];
}

// Helper to convert Bengali digits (০-৯) to English digits (0-9)
function normalizeBengaliDigits(str: string): string {
  const bengaliToEnglish: Record<string, string> = {
    "০": "0", "১": "1", "২": "2", "৩": "3", "৪": "4",
    "৫": "5", "৬": "6", "৭": "7", "৮": "8", "৯": "9"
  };
  return str.replace(/[০-৯]/g, (w) => bengaliToEnglish[w] || w);
}

export function ApplicationForm({
  eventSlug = "imam-training-batch-4",
  eventTitle = "দেশব্যাপী ইমাম ও খতিবদের আধুনিক দক্ষতা উন্নয়ন কর্মশালা (ব্যাচ ৪)",
  customQuestions = [],
}: ApplicationFormProps) {
  const { lang, t, formatNum } = useLanguage();
  // Form Fields State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [education, setEducation] = useState("দাওরায়ে হাদিস / মাস্টার্স");
  const [division, setDivision] = useState("ঢাকা");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");
  const [mosqueName, setMosqueName] = useState("");
  const [designation, setDesignation] = useState("খতিব ও পেশ ইমাম");

  // Autofill via OTP State (PDF Section 4.2)
  const [autofillPhone, setAutofillPhone] = useState("");
  const [autofillOtp, setAutofillOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [autofillLoading, setAutofillLoading] = useState(false);
  const [autofillMessage, setAutofillMessage] = useState<string | null>(null);
  const [autofillError, setAutofillError] = useState<string | null>(null);
  const [autofillSuccess, setAutofillSuccess] = useState(false);

  // Dynamic Custom Questions State
  const [customAnswers, setCustomAnswers] = useState<Record<string, string>>({});

  // Validation Tracking
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [touchedFields, setTouchedFields] = useState<Record<string, boolean>>({});

  const [loading, setLoading] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    trackingNumber: string;
    name: string;
    phone: string;
    district: string;
    qrDataUrl: string;
  } | null>(null);

  // Field validation rules
  // 1. Name: only letters, spaces, dots, hyphens; minimum 3 chars; NO digits allowed
  const isNameValid = name.trim().length >= 3 && !/[0-9০-৯]/.test(name);

  // 2. Phone: exactly 11 digits, starts with 01[3-9], NO letters allowed
  const normalizedPhone = normalizeBengaliDigits(phone.trim().replace(/[^0-9০-৯]/g, ""));
  const isPhoneValid = /^01[3-9]\d{8}$/.test(normalizedPhone);

  // 3. Age: numeric, between 18 and 80 years
  const normalizedAge = Number(normalizeBengaliDigits(age.trim()));
  const isAgeValid = !isNaN(normalizedAge) && normalizedAge >= 18 && normalizedAge <= 80;

  // 4. District: at least 2 chars, no numbers
  const isDistrictValid = district.trim().length >= 2 && !/[0-9০-৯]/.test(district);

  // 5. Upazila: at least 2 chars
  const isUpazilaValid = upazila.trim().length >= 2;

  // 6. Mosque Name: at least 3 chars
  const isMosqueValid = mosqueName.trim().length >= 3;

  const isFormComplete =
    isNameValid &&
    isPhoneValid &&
    isAgeValid &&
    isDistrictValid &&
    isUpazilaValid &&
    isMosqueValid;

  const markTouched = (field: string) => {
    setTouchedFields((prev) => ({ ...prev, [field]: true }));
  };

  // Handlers for input changes with strict character filtering
  // Names: block all digits
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleanVal = e.target.value.replace(/[0-9০-৯]/g, "");
    setName(cleanVal);
    markTouched("name");
  };

  // Mobile: block all letters/symbols, allow only digits, maximum 11 chars
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value;
    const cleanDigits = rawVal.replace(/[^0-9০-৯]/g, "").slice(0, 11);
    setPhone(cleanDigits);
    markTouched("phone");
  };

  // Age: block all letters/symbols, allow only digits, maximum 2-3 chars
  const handleAgeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleanDigits = e.target.value.replace(/[^0-9০-৯]/g, "").slice(0, 3);
    setAge(cleanDigits);
    markTouched("age");
  };

  // District: block digits
  const handleDistrictChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleanVal = e.target.value.replace(/[0-9০-৯]/g, "");
    setDistrict(cleanVal);
    markTouched("district");
  };

  // Autofill via OTP Handlers (PDF Section 4.2)
  const handleSendAutofillOtp = async () => {
    setAutofillError(null);
    setAutofillMessage(null);
    const cleanDigits = autofillPhone.trim().replace(/[^0-9০-৯]/g, "");
    const normalized = normalizeBengaliDigits(cleanDigits);
    if (!/^01[3-9]\d{8}$/.test(normalized)) {
      setAutofillError(t("সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 01711000001)", "Please enter a valid 11-digit mobile number (e.g. 01711000001)"));
      return;
    }
    setOtpLoading(true);
    try {
      const res = await fetch("/api/events/autofill/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: normalized }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setAutofillError(data.error || t("ওটিপি পাঠাতে সমস্যা হয়েছে", "Failed to send OTP"));
      } else {
        setOtpSent(true);
        setAutofillMessage(
          t(data.message, "OTP has been sent to your mobile") +
            (data.demoCode ? ` (${t("ডেমো কোড", "Demo Code")}: ${data.demoCode})` : "")
        );
      }
    } catch {
      setAutofillError(t("সার্ভারের সাথে সংযোগ স্থাপন করা যায়নি", "Could not connect to the server"));
    } finally {
      setOtpLoading(false);
    }
  };

  const handleVerifyAutofillOtp = async () => {
    setAutofillError(null);
    const cleanPhone = normalizeBengaliDigits(autofillPhone.trim().replace(/[^0-9০-৯]/g, ""));
    const cleanOtp = normalizeBengaliDigits(autofillOtp.trim().replace(/[^0-9০-৯]/g, ""));
    if (cleanOtp.length !== 6) {
      setAutofillError(t("ঠিক ৬ ডিজিটের ওটিপি কোড দিন", "Please enter the 6-digit OTP code"));
      return;
    }
    setAutofillLoading(true);
    try {
      const res = await fetch("/api/events/autofill/otp", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: cleanPhone, otp: cleanOtp }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setAutofillError(data.error || t("ভুল ওটিপি কোড", "Invalid OTP code"));
      } else {
        const p = data.data;
        if (p.name) setName(p.name);
        if (p.phone) setPhone(p.phone);
        if (p.age) setAge(String(p.age));
        if (p.education) setEducation(p.education);
        if (p.division) setDivision(p.division);
        if (p.district) setDistrict(p.district);
        if (p.upazila) setUpazila(p.upazila);
        if (p.mosqueName) setMosqueName(p.mosqueName);
        if (p.designation) setDesignation(p.designation);
        setAutofillSuccess(true);
        setAutofillMessage(t("আপনার পূর্বের তথ্য সফলভাবে ফর্মে লোড করা হয়েছে!", "Your previous information has been loaded successfully!"));
      }
    } catch {
      setAutofillError(t("যাচাই করতে সমস্যা হয়েছে", "Verification error"));
    } finally {
      setAutofillLoading(false);
    }
  };

  // Form submission handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);

    if (!isFormComplete) {
      // Find first invalid input, smoothly scroll to it, and focus
      const fieldOrder = [
        { valid: isNameValid, id: "field-name" },
        { valid: isPhoneValid, id: "field-phone" },
        { valid: isAgeValid, id: "field-age" },
        { valid: isDistrictValid, id: "field-district" },
        { valid: isUpazilaValid, id: "field-upazila" },
        { valid: isMosqueValid, id: "field-mosque" },
      ];

      const firstInvalid = fieldOrder.find((f) => !f.valid);
      if (firstInvalid) {
        const el = document.getElementById(firstInvalid.id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          el.focus();
        }
      }
      return;
    }

    setLoading(true);

    try {
      // 1. Submit to secure backend API with Zod validation & Rate Limiting
      const res = await fetch("/api/events/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: normalizedPhone,
          age: normalizedAge,
          education,
          division,
          district: district.trim(),
          upazila: upazila.trim(),
          mosqueName: mosqueName.trim(),
          designation,
          eventSlug,
          customAnswers: Object.keys(customAnswers).length > 0 ? customAnswers : undefined,
        }),
      });

      const result = await res.json();
      if (!result.success) {
        alert(result.error || t("আবেদন প্রক্রিয়াকরণে সমস্যা হয়েছে", "Failed to process application"));
        setLoading(false);
        return;
      }

      const generatedCode = result.trackingNumber;

      // 2. Generate QR Code data URL containing cryptographic pass payload
      const qrPayload = JSON.stringify({
        code: generatedCode,
        name: name.trim(),
        phone: normalizedPhone,
        event: eventSlug,
        venue: "আস-সুন্নাহ মিলনায়তন, ঢাকা",
      });

      const qrDataUrl = await QRCode.toDataURL(qrPayload, {
        errorCorrectionLevel: "H",
        margin: 2,
        width: 280,
        color: {
          dark: "#064e3b", // As-Sunnah Deep Forest Green
          light: "#FFFFFF",
        },
      });

      setSubmittedData({
        trackingNumber: generatedCode,
        name: name.trim(),
        phone: normalizedPhone,
        district: district.trim(),
        qrDataUrl,
      });
    } catch (err) {
      console.error("QR Pass generation error", err);
    } finally {
      setLoading(false);
    }
  };

  // Success view with Downloadable QR Pass
  if (submittedData) {
    return (
      <div className="bg-emerald-50/80 border-2 border-emerald-400 rounded-3xl p-6 sm:p-10 text-center space-y-6 animate-in fade-in">
        <div className="h-16 w-16 bg-emerald-800 text-white rounded-2xl flex items-center justify-center mx-auto shadow-md">
          <CheckCircle2 className="h-9 w-9 text-emerald-200" />
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 border border-emerald-300 px-4 py-1 rounded-full">
            {t("আবেদন সফলভাবে গৃহীত হয়েছে", "Application Successfully Submitted")}
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 mt-2">
            {t(`জাযাকাল্লাহু খাইরান, ${submittedData.name}!`, `Jazakallahu Khairan, ${submittedData.name}!`)}
          </h3>
          <p className="text-sm text-gray-700 max-w-lg mx-auto leading-relaxed">
            {t(
              "আপনার আবেদনটি আস-সুন্নাহ ফাউন্ডেশনের সেন্ট্রাল সিস্টেমে সফলভাবে সংরক্ষিত হয়েছে। নিচে আপনার প্রবেশপত্র (QR Pass) তৈরি করা হয়েছে।",
              "Your application has been successfully saved in As-Sunnah central system. Your digital entrance QR Pass is generated below."
            )}
          </p>
        </div>

        {/* Digital QR Entrance Pass Card */}
        <div className="bg-white p-6 rounded-2xl border-2 border-emerald-700 max-w-md mx-auto shadow-xl space-y-4 text-left">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <span className="text-xs font-bold text-emerald-950 block">
                {t("আস-সুন্নাহ মিলনায়তন", "As-Sunnah Auditorium")}
              </span>
              <span className="text-[11px] text-gray-500">
                {t("ডিজিটাল ভেন্যু প্রবেশপত্র (QR Pass)", "Digital Venue Entry Pass (QR Pass)")}
              </span>
            </div>
            <span className="text-xs font-mono font-extrabold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              {submittedData.trackingNumber}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 py-2">
            <div className="p-2 border border-emerald-200 rounded-xl bg-emerald-50/50 shrink-0">
              <img
                src={submittedData.qrDataUrl}
                alt="Entry QR Pass"
                className="w-36 h-36 object-contain"
              />
            </div>
            <div className="space-y-1.5 text-xs text-gray-700">
              <div>
                <span className="text-gray-500 text-[10px] block">
                  {t("প্রশিক্ষণার্থীর নাম:", "Trainee Name:")}
                </span>
                <span className="font-bold text-gray-900 text-sm">{submittedData.name}</span>
              </div>
              <div>
                <span className="text-gray-500 text-[10px] block">
                  {t("মোবাইল নম্বর:", "Mobile Number:")}
                </span>
                <span className="font-mono text-gray-800">{submittedData.phone}</span>
              </div>
              <div>
                <span className="text-gray-500 text-[10px] block">
                  {t("জেলা:", "District:")}
                </span>
                <span className="font-semibold text-emerald-800">{submittedData.district}</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-gray-100 text-[11px] text-gray-500 leading-relaxed">
            {t(
              "* প্রশিক্ষণের দিন মিলনায়তনের গেটে উপস্থিতির সময় এই QR কোডটি স্ক্যান করলেই তাৎক্ষণিক প্রবেশ নিশ্চিত হবে।",
              "* Scan this QR code at the auditorium entrance on training day for verified instant check-in."
            )}
          </div>

          <div className="pt-2">
            <a
              href={submittedData.qrDataUrl}
              download={`As-Sunnah-QR-Pass-${submittedData.trackingNumber}.png`}
              className="block"
            >
              <Button className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs h-11 gap-2 shadow cursor-pointer">
                <Download className="h-4 w-4" />
                {t("QR পাস ডাউনলোড করুন", "Download QR Pass")}
              </Button>
            </a>
          </div>

          <div className="pt-1">
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "8801700000000"}?text=Assalamu%20Alaikum%2C%20Portal%20Alert%20Active`}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button
                type="button"
                className="w-full bg-[#128C7E] hover:bg-[#075E54] text-white font-bold text-xs h-11 gap-2 shadow cursor-pointer border border-[#0d7367]"
              >
                <MessageCircle className="h-4 w-4 text-emerald-200" />
                {t("WhatsApp-এ ফ্রি খুতবা ও নোটিফিকেশন চালু করুন", "Activate Free Khutbah & Notifications on WhatsApp")}
              </Button>
            </a>
          </div>
        </div>

        <div className="pt-2">
          <Button
            onClick={() => {
              setSubmittedData(null);
              setSubmitAttempted(false);
              setName("");
              setPhone("");
              setAge("");
              setDistrict("");
              setUpazila("");
              setMosqueName("");
              setTouchedFields({});
            }}
            variant="outline"
            className="border-2 border-emerald-600 text-emerald-800 bg-white hover:bg-emerald-700 hover:border-emerald-700 hover:text-white transition-all duration-200 text-xs h-9 font-bold rounded-xl cursor-pointer shadow-2xs"
          >
            {t("নতুন আরেকটি আবেদন করুন", "Submit Another Application")}
          </Button>
        </div>
      </div>
    );
  }

  // Error condition flags
  const showNameError = (submitAttempted || touchedFields.name) && !isNameValid;
  const showPhoneError = (submitAttempted || touchedFields.phone) && !isPhoneValid;
  const showAgeError = (submitAttempted || touchedFields.age) && !isAgeValid;
  const showDistrictError = (submitAttempted || touchedFields.district) && !isDistrictValid;
  const showUpazilaError = (submitAttempted || touchedFields.upazila) && !isUpazilaValid;
  const showMosqueError = (submitAttempted || touchedFields.mosque) && !isMosqueValid;

  return (
    <div className="bg-white p-6 sm:p-10 rounded-3xl border border-stone-200 shadow-sm">
      {/* Form Title */}
      <div className="mb-6 pb-4 border-b border-stone-100">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
          {t("লগইন ছাড়াই সরাসরি আবেদন ফর্ম", "Direct Application Form (No Login Required)")}
        </h3>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          {t("ইভেন্ট:", "Event:")}{" "}
          <span className="font-semibold text-emerald-800">
            {localizeEventTitle(eventTitle, lang)}
          </span>
        </p>
      </div>

      {/* 1. Auto-fill via OTP Card (PDF Section 4.2) */}
      <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-50/90 via-teal-50/40 to-emerald-50/90 border border-emerald-200/90 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-xl bg-emerald-100 text-emerald-800 border border-emerald-300/80 shadow-2xs shrink-0 flex items-center justify-center">
              <UserCheck className="h-5 w-5 text-emerald-800" />
            </span>
            <div>
              <h4 className="text-sm font-bold text-emerald-950 tracking-tight">
                {t("পূর্বে আবেদন করে থাকলে মোবাইল নম্বর দিন", "Enter Mobile Number if Previously Applied")}
              </h4>
              <p className="text-[12px] text-emerald-900/85 leading-relaxed mt-0.5">
                {t(
                  "মোবাইল নম্বর দিয়ে ওটিপি পাঠান-এ ক্লিক করলে আপনার পূর্বের নাম, বয়স, শিক্ষাগত যোগ্যতা, বিভাগ, জেলা, উপজেলা এবং মসজিদ/মাদরাসার নাম স্বয়ংক্রিয়ভাবে ফর্মে বসে যাবে।",
                  "Click Send OTP with your mobile to auto-populate your previous name, age, education, division, district, upazila, and mosque details."
                )}
              </p>
            </div>
          </div>
          <Badge className="self-start sm:self-center bg-emerald-100 text-emerald-900 border-emerald-300 text-[10px] font-semibold shrink-0">
            {t("স্মার্ট অটো-ফিল", "Smart Auto-Fill")}
          </Badge>
        </div>

        {autofillSuccess ? (
          <div className="p-3 bg-emerald-100/80 border border-emerald-300 rounded-xl flex items-center gap-2 text-xs font-bold text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
            <span>
              {t(
                "আপনার পূর্বের সকল তথ্য সফলভাবে ফর্মে অটো-ফিল হয়েছে! আপনি চাইলে নিচে যেকোনো তথ্য পরিবর্তন করতে পারেন।",
                "Your previous profile details have been successfully auto-filled! You can adjust any field below if needed."
              )}
            </span>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row items-center gap-2.5">
              <div className="relative w-full sm:w-72">
                <Smartphone className="absolute left-3 top-3 h-4 w-4 text-emerald-700" />
                <Input
                  type="tel"
                  placeholder={t("মোবাইল নম্বর (যেমন: 01711000001)", "Mobile number (e.g. 01711000001)")}
                  value={autofillPhone}
                  onChange={(e) => setAutofillPhone(e.target.value)}
                  className="pl-9 h-10 text-xs font-bangla rounded-xl border-emerald-200 bg-white"
                  disabled={otpLoading || otpSent}
                />
              </div>

              {!otpSent ? (
                <Button
                  type="button"
                  onClick={handleSendAutofillOtp}
                  disabled={otpLoading || !autofillPhone.trim()}
                  className="w-full sm:w-auto h-10 px-4 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl gap-1.5 shadow-xs shrink-0 cursor-pointer"
                >
                  {otpLoading ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>{t("ওটিপি পাঠানো হচ্ছে...", "Sending OTP...")}</span>
                    </>
                  ) : (
                    <>
                      <KeyRound className="h-3.5 w-3.5" />
                      <span>{t("ওটিপি পাঠান", "Send OTP")}</span>
                    </>
                  )}
                </Button>
              ) : (
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Input
                    type="text"
                    maxLength={6}
                    placeholder={t("৬ ডিজিটের ওটিপি", "6-digit OTP")}
                    value={autofillOtp}
                    onChange={(e) => setAutofillOtp(e.target.value)}
                    className="w-36 h-10 text-xs font-mono text-center tracking-widest rounded-xl border-emerald-300 bg-white"
                  />
                  <Button
                    type="button"
                    onClick={handleVerifyAutofillOtp}
                    disabled={autofillLoading || autofillOtp.trim().length !== 6}
                    className="h-10 px-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl gap-1.5 shadow-xs shrink-0 cursor-pointer"
                  >
                    {autofillLoading ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Check className="h-3.5 w-3.5" />
                    )}
                    <span>{t("যাচাই ও অটো-ফিল", "Verify & Fill")}</span>
                  </Button>
                </div>
              )}
            </div>

            {autofillMessage && (
              <p className="text-xs text-emerald-800 font-medium flex items-center gap-1.5 bg-emerald-100/60 p-2 rounded-lg border border-emerald-200">
                <Check className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
                <span>{autofillMessage}</span>
              </p>
            )}

            {autofillError && (
              <p className="text-xs text-red-700 font-semibold flex items-center gap-1.5 bg-red-50 p-2 rounded-lg border border-red-200">
                <AlertCircle className="h-3.5 w-3.5 text-red-600 shrink-0" />
                <span>{autofillError}</span>
              </p>
            )}
          </div>
        )}
      </div>

      {/* Prominent Red Banner if user tries to submit without completing */}
      {submitAttempted && !isFormComplete && (
        <div className="mb-6 p-4 rounded-2xl bg-red-50 border-2 border-red-400 flex items-start gap-3 shadow-xs animate-in shake">
          <AlertTriangle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
          <div className="text-xs text-red-900 space-y-0.5">
            <span className="font-bold text-sm block text-red-800">
              {t("দুঃখিত! ফর্মের কিছু আবশ্যকীয় তথ্য পূরণ করা হয়নি।", "Incomplete Form Submission")}
            </span>
            <p className="text-red-700 leading-relaxed">
              {t(
                "অনুগ্রহ করে নিচের লাল দাগ দেওয়া ঘরগুলো সঠিকভাবে পূরণ করুন। সব ঘর সঠিকভাবে পূরণ না করা পর্যন্ত আবেদন জমা হবে না।",
                "Please fill in all highlighted mandatory fields correctly before submitting."
              )}
            </p>
          </div>
        </div>
      )}

      {/* Main Application Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Row 1: Full Name & Mobile Number */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Name Field */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label
                htmlFor="field-name"
                className={`block text-xs font-bold transition-colors ${
                  showNameError ? "text-red-600" : "text-gray-800"
                }`}
              >
                {t("আবেদনকারীর পূর্ণ নাম", "Applicant's Full Name")} <span className="text-red-500">*</span>
              </label>
              {isNameValid && (
                <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                  <Check className="h-3 w-3" /> {t("সঠিক", "Valid")}
                </span>
              )}
            </div>

            <div className="relative">
              <Input
                id="field-name"
                required
                type="text"
                placeholder={t("যেমন: মাওলানা আব্দুর রহমান", "e.g. Mawlana Abdur Rahman")}
                value={name}
                onBlur={() => markTouched("name")}
                onChange={handleNameChange}
                className={`h-11 text-sm rounded-xl transition-all ${
                  showNameError
                    ? "border-2 border-red-500 ring-2 ring-red-400/40 bg-red-50/20 text-gray-900 placeholder:text-red-300"
                    : isNameValid
                    ? "border-emerald-600 focus:ring-emerald-700"
                    : "border-stone-300 focus:ring-emerald-800"
                }`}
              />
            </div>

            {showNameError && (
              <p className="text-xs font-bold text-red-600 flex items-center gap-1.5 mt-1.5 animate-in fade-in">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                {t(
                  "দুঃখিত, আগে আপনার পূর্ণ নাম লিখুন (সংখ্যা গ্রহণযোগ্য নয়)",
                  "Please enter your full name (digits are not allowed)"
                )}
              </p>
            )}
          </div>

          {/* Mobile Number Field */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label
                htmlFor="field-phone"
                className={`block text-xs font-bold transition-colors ${
                  showPhoneError ? "text-red-600" : "text-gray-800"
                }`}
              >
                {t("সক্রিয় মোবাইল নম্বর (এসএমএস যাবে)", "Active Mobile Number (for SMS)")} <span className="text-red-500">*</span>
              </label>
              {isPhoneValid && (
                <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                  <Check className="h-3 w-3" /> {t("সঠিক", "Valid")}
                </span>
              )}
            </div>

            <div className="relative">
              <Input
                id="field-phone"
                required
                type="tel"
                placeholder="01XXXXXXXXX"
                value={phone}
                onBlur={() => markTouched("phone")}
                onChange={handlePhoneChange}
                className={`h-11 text-sm rounded-xl transition-all font-mono ${
                  showPhoneError
                    ? "border-2 border-red-500 ring-2 ring-red-400/40 bg-red-50/20 text-gray-900 placeholder:text-red-300"
                    : isPhoneValid
                    ? "border-emerald-600 focus:ring-emerald-700"
                    : "border-stone-300 focus:ring-emerald-800"
                }`}
              />
            </div>

            {showPhoneError && (
              <p className="text-xs font-bold text-red-600 flex items-center gap-1.5 mt-1.5 animate-in fade-in">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                {t(
                  "দুঃখিত, আগে আপনার ১১ ডিজিটের মোবাইল নম্বর দিন (শুধুমাত্র সংখ্যা)",
                  "Please enter a valid 11-digit mobile number"
                )}
              </p>
            )}
          </div>
        </div>

        {/* Row 2: Age & Educational Qualification */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Age Field */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label
                htmlFor="field-age"
                className={`block text-xs font-bold transition-colors ${
                  showAgeError ? "text-red-600" : "text-gray-800"
                }`}
              >
                {t("বয়স (বছর)", "Age (Years)")} <span className="text-red-500">*</span>
              </label>
              {isAgeValid && (
                <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                  <Check className="h-3 w-3" /> {t("সঠিক", "Valid")}
                </span>
              )}
            </div>

            <div className="relative">
              <Input
                id="field-age"
                required
                type="text"
                placeholder={t("যেমন: ৩৪", "e.g. 34")}
                value={age}
                onBlur={() => markTouched("age")}
                onChange={handleAgeChange}
                className={`h-11 text-sm rounded-xl transition-all ${
                  showAgeError
                    ? "border-2 border-red-500 ring-2 ring-red-400/40 bg-red-50/20 text-gray-900 placeholder:text-red-300"
                    : isAgeValid
                    ? "border-emerald-600 focus:ring-emerald-700"
                    : "border-stone-300 focus:ring-emerald-800"
                }`}
              />
            </div>

            {showAgeError && (
              <p className="text-xs font-bold text-red-600 flex items-center gap-1.5 mt-1.5 animate-in fade-in">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                {t(
                  "দুঃখিত, আগে বয়স পূরণ করুন (১৮ থেকে ৮০ বছরের মধ্যে হতে হবে)",
                  "Please enter a valid age between 18 and 80 years"
                )}
              </p>
            )}
          </div>

          {/* Education Field */}
          <div>
            <label className="block text-xs font-bold text-gray-800 mb-1">
              {t("সর্বোচ্চ দ্বীনি শিক্ষাগত যোগ্যতা", "Highest Islamic Educational Qualification")} <span className="text-red-500">*</span>
            </label>
            <select
              value={education}
              onChange={(e) => setEducation(e.target.value)}
              className="w-full h-11 rounded-xl border border-stone-300 bg-background px-3 text-sm focus:ring-2 focus:ring-emerald-800 font-medium"
            >
              <option value="দাওরায়ে হাদিস / মাস্টার্স">
                {t("দাওরায়ে হাদিস / মাস্টার্স", "Dawrah-e-Hadith / Masters")}
              </option>
              <option value="ফাজিল / কামিল">
                {t("ফাজিল / কামিল", "Fazil / Kamil")}
              </option>
              <option value="মুফতি / ইফতা সমাপ্ত">
                {t("মুফতি / ইফতা সমাপ্ত", "Mufti / Completed Ifta")}
              </option>
              <option value="হাফেজে কুরআন">
                {t("হাফেজে কুরআন", "Hafez-e-Quran")}
              </option>
              <option value="অন্যান্য">
                {t("অন্যান্য", "Other")}
              </option>
            </select>
          </div>
        </div>

        {/* Row 3: Division, District, Upazila */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Division */}
          <div>
            <label className="block text-xs font-bold text-gray-800 mb-1">
              {t("বিভাগ", "Division")} <span className="text-red-500">*</span>
            </label>
            <select
              value={division}
              onChange={(e) => setDivision(e.target.value)}
              className="w-full h-11 rounded-xl border border-stone-300 bg-background px-3 text-sm font-medium"
            >
              <option value="ঢাকা">{t("ঢাকা", "Dhaka")}</option>
              <option value="চট্টগ্রাম">{t("চট্টগ্রাম", "Chattogram")}</option>
              <option value="রাজশাহী">{t("রাজশাহী", "Rajshahi")}</option>
              <option value="খুলনা">{t("খুলনা", "Khulna")}</option>
              <option value="বরিশাল">{t("বরিশাল", "Barishal")}</option>
              <option value="সিলেট">{t("সিলেট", "Sylhet")}</option>
              <option value="রংপুর">{t("রংপুর", "Rangpur")}</option>
              <option value="ময়মনসিংহ">{t("ময়মনসিংহ", "Mymensingh")}</option>
            </select>
          </div>

          {/* District */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label
                htmlFor="field-district"
                className={`block text-xs font-bold transition-colors ${
                  showDistrictError ? "text-red-600" : "text-gray-800"
                }`}
              >
                {t("জেলা", "District")} <span className="text-red-500">*</span>
              </label>
              {isDistrictValid && (
                <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                  <Check className="h-3 w-3" />
                </span>
              )}
            </div>

            <Input
              id="field-district"
              required
              placeholder={t("যেমন: কুমিল্লা", "e.g. Cumilla")}
              value={district}
              onBlur={() => markTouched("district")}
              onChange={handleDistrictChange}
              className={`h-11 text-sm rounded-xl transition-all ${
                showDistrictError
                  ? "border-2 border-red-500 ring-2 ring-red-400/40 bg-red-50/20 text-gray-900 placeholder:text-red-300"
                  : isDistrictValid
                  ? "border-emerald-600 focus:ring-emerald-700"
                  : "border-stone-300 focus:ring-emerald-800"
              }`}
            />

            {showDistrictError && (
              <p className="text-xs font-bold text-red-600 flex items-center gap-1 mt-1.5 animate-in fade-in">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                {t("দুঃখিত, আগে জেলার নাম লিখুন", "Please enter your district name")}
              </p>
            )}
          </div>

          {/* Upazila */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label
                htmlFor="field-upazila"
                className={`block text-xs font-bold transition-colors ${
                  showUpazilaError ? "text-red-600" : "text-gray-800"
                }`}
              >
                {t("উপজেলা / থানা", "Upazila / Thana")} <span className="text-red-500">*</span>
              </label>
              {isUpazilaValid && (
                <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                  <Check className="h-3 w-3" />
                </span>
              )}
            </div>

            <Input
              id="field-upazila"
              required
              placeholder={t("যেমন: দেবিদ্বার", "e.g. Debidwar")}
              value={upazila}
              onBlur={() => markTouched("upazila")}
              onChange={(e) => {
                setUpazila(e.target.value);
                markTouched("upazila");
              }}
              className={`h-11 text-sm rounded-xl transition-all ${
                showUpazilaError
                  ? "border-2 border-red-500 ring-2 ring-red-400/40 bg-red-50/20 text-gray-900 placeholder:text-red-300"
                  : isUpazilaValid
                  ? "border-emerald-600 focus:ring-emerald-700"
                  : "border-stone-300 focus:ring-emerald-800"
              }`}
            />

            {showUpazilaError && (
              <p className="text-xs font-bold text-red-600 flex items-center gap-1 mt-1.5 animate-in fade-in">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                {t("দুঃখিত, আগে উপজেলা বা থানার নাম লিখুন", "Please enter your Upazila or Thana name")}
              </p>
            )}
          </div>
        </div>

        {/* Row 4: Mosque Name & Designation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Mosque */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label
                htmlFor="field-mosque"
                className={`block text-xs font-bold transition-colors ${
                  showMosqueError ? "text-red-600" : "text-gray-800"
                }`}
              >
                {t("বর্তমান মসজিদের নাম ও ঠিকানা", "Current Mosque Name & Address")} <span className="text-red-500">*</span>
              </label>
              {isMosqueValid && (
                <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                  <Check className="h-3 w-3" />
                </span>
              )}
            </div>

            <Input
              id="field-mosque"
              required
              placeholder={t("যেমন: বায়তুল আমান জামে মসজিদ", "e.g. Baytul Aman Jame Mosque")}
              value={mosqueName}
              onBlur={() => markTouched("mosque")}
              onChange={(e) => {
                setMosqueName(e.target.value);
                markTouched("mosque");
              }}
              className={`h-11 text-sm rounded-xl transition-all ${
                showMosqueError
                  ? "border-2 border-red-500 ring-2 ring-red-400/40 bg-red-50/20 text-gray-900 placeholder:text-red-300"
                  : isMosqueValid
                  ? "border-emerald-600 focus:ring-emerald-700"
                  : "border-stone-300 focus:ring-emerald-800"
              }`}
            />

            {showMosqueError && (
              <p className="text-xs font-bold text-red-600 flex items-center gap-1.5 mt-1.5 animate-in fade-in">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                {t("দুঃখিত, আগে মসজিদের নাম ও ঠিকানা লিখুন", "Please enter your mosque name and address")}
              </p>
            )}
          </div>

          {/* Designation */}
          <div>
            <label className="block text-xs font-bold text-gray-800 mb-1">
              {t("আপনার দায়িত্ব / পদবি", "Your Designation / Role")} <span className="text-red-500">*</span>
            </label>
            <select
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              className="w-full h-11 rounded-xl border border-stone-300 bg-background px-3 text-sm font-medium"
            >
              <option value="খতিব ও পেশ ইমাম">
                {t("খতিব ও পেশ ইমাম", "Khatib & Pesh Imam")}
              </option>
              <option value="সহকারী ইমাম">
                {t("সহকারী ইমাম", "Assistant Imam")}
              </option>
              <option value="মুহতামিম / মাদরাসা প্রধান">
                {t("মুহতামিম / মাদরাসা প্রধান", "Principal / Madrasa Head")}
              </option>
              <option value="মাদরাসা শিক্ষক">
                {t("মাদরাসা শিক্ষক", "Madrasa Teacher")}
              </option>
              <option value="স্বেচ্ছাসেবী / সমাজকর্মী">
                {t("স্বেচ্ছাসেবী / সমাজকর্মী", "Volunteer / Social Worker")}
              </option>
            </select>
          </div>
        </div>

        {/* Dynamic Custom Questions Section (PDF Section 4.2) */}
        {customQuestions && customQuestions.length > 0 && (
          <div className="pt-5 border-t border-stone-200 space-y-4">
            <div className="flex items-center gap-2">
              <span className="p-1 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-300">
                <FileQuestion className="h-4 w-4" />
              </span>
              <div>
                <h4 className="text-sm font-bold text-gray-900">
                  {t("ইভেন্ট সংশ্লিষ্ট বিশেষ তথ্যাবলী (কাস্টম প্রশ্ন)", "Event-Specific Supplementary Questions")}
                </h4>
                <p className="text-[11px] text-gray-500">
                  {t(
                    "এই ইভেন্টের মূল্যায়নের জন্য নিচের প্রশ্নগুলোর উত্তর প্রদান করুন",
                    "Please answer the following questions for event screening evaluation"
                  )}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {customQuestions.map((q) => (
                <div key={q.id} className="space-y-1.5 bg-stone-50/70 p-3.5 rounded-2xl border border-stone-200">
                  <label className="block text-xs font-bold text-gray-800">
                    {q.question} {q.required && <span className="text-red-500">*</span>}
                  </label>

                  {q.type === "dropdown" ? (
                    <select
                      value={customAnswers[q.id] || ""}
                      onChange={(e) => setCustomAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                      className="w-full h-10 rounded-xl border border-stone-300 bg-white px-3 text-xs font-medium"
                    >
                      <option value="">{t("নির্বাচন করুন", "Select an option")}</option>
                      {q.options?.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : q.type === "number" ? (
                    <Input
                      type="number"
                      placeholder={t("সংখ্যায় লিখুন", "Enter a number")}
                      value={customAnswers[q.id] || ""}
                      onChange={(e) => setCustomAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                      className="h-10 text-xs rounded-xl border-stone-300 bg-white"
                    />
                  ) : (
                    <Input
                      type="text"
                      placeholder={t("আপনার উত্তর লিখুন", "Enter your answer")}
                      value={customAnswers[q.id] || ""}
                      onChange={(e) => setCustomAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                      className="h-10 text-xs rounded-xl border-stone-300 bg-white"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Completion Success Signal */}
        {isFormComplete && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 flex items-center gap-2.5 text-xs text-emerald-900 font-semibold animate-in fade-in">
            <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
            <span>
              {t(
                "সকল তথ্য সঠিকভাবে পূরণ করা হয়েছে। এখন নিচের বাটনে চাপ দিয়ে আবেদন সম্পন্ন করুন।",
                "All fields are completed properly. Click below to submit your application."
              )}
            </span>
          </div>
        )}

        {/* Form Footer Action */}
        <div className="pt-3 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-500 text-center sm:text-left">
            {t("* লাল তারকা চিহ্নিত (*) ঘরগুলো পূরণ করা বাধ্যতামূলক।", "* Red asterisk (*) marked fields are mandatory.")}
          </p>

          <Button
            type="submit"
            disabled={loading}
            className={`w-full sm:w-auto font-bold px-8 h-12 gap-2 shadow-md rounded-xl text-sm transition-all cursor-pointer ${
              isFormComplete
                ? "bg-emerald-800 hover:bg-emerald-900 text-white shadow-emerald-900/20 scale-[1.02]"
                : "bg-emerald-800/90 hover:bg-emerald-900 text-white"
            }`}
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {t("আবেদন প্রক্রিয়াধীন ও QR পাস তৈরি হচ্ছে...", "Processing application & generating QR Pass...")}
              </>
            ) : (
              <span>{t("আবেদন জমা দিন ও QR পাস তৈরি করুন", "Submit Application & Generate QR Pass")}</span>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
