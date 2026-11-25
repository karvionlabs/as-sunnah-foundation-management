"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/context/LanguageContext";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Check,
  ShieldCheck,
  ExternalLink,
  Clock,
} from "lucide-react";

// Helper to convert Bengali digits (০-৯) to English digits (0-9)
function normalizeBengaliDigits(str: string): string {
  const bengaliToEnglish: Record<string, string> = {
    "০": "0", "১": "1", "২": "2", "৩": "3", "৪": "4",
    "৫": "5", "৬": "6", "৭": "7", "৮": "8", "৯": "9"
  };
  return str.replace(/[০-৯]/g, (w) => bengaliToEnglish[w] || w);
}

// Basic security sanitization to prevent XSS / malicious injections
function sanitizeInput(str: string): string {
  return str.replace(/<[^>]*>?/gm, "").trim();
}

export default function ContactPage() {
  const { lang, t } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [touchedFields, setTouchedFields] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  // Validation rules
  // 1. Name: only letters & spaces, min 3 chars, NO digits allowed
  const isNameValid = name.trim().length >= 3 && !/[0-9০-৯]/.test(name);

  // 2. Phone: exactly 11 digits, starts with 01, NO letters allowed
  const normalizedPhone = normalizeBengaliDigits(phone.trim().replace(/[^0-9০-৯]/g, ""));
  const isPhoneValid = /^01[3-9]\d{8}$/.test(normalizedPhone);

  // 3. Message: min 5 characters
  const isMessageValid = message.trim().length >= 5;

  const isFormComplete = isNameValid && isPhoneValid && isMessageValid;

  const markTouched = (field: string) => {
    setTouchedFields((prev) => ({ ...prev, [field]: true }));
  };

  // Strictly block numbers in Name field
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleanVal = e.target.value.replace(/[0-9০-৯]/g, "");
    setName(cleanVal);
    markTouched("name");
  };

  // Strictly block letters in Mobile field (numbers only, max 11 digits)
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleanDigits = e.target.value.replace(/[^0-9০-৯]/g, "").slice(0, 11);
    setPhone(cleanDigits);
    markTouched("phone");
  };

  // Message field change with XSS protection
  const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const rawVal = e.target.value;
    // Strip direct HTML tags for security
    const cleanVal = rawVal.replace(/<[^>]*>?/gm, "");
    setMessage(cleanVal);
    markTouched("message");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    setServerError(null);

    if (!isFormComplete) {
      // Find first invalid input and focus
      if (!isNameValid) {
        document.getElementById("contact-name")?.focus();
      } else if (!isPhoneValid) {
        document.getElementById("contact-phone")?.focus();
      } else if (!isMessageValid) {
        document.getElementById("contact-message")?.focus();
      }
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone: normalizedPhone, message }),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        setServerError(data.error || "বার্তা প্রেরণে সমস্যা হয়েছে");
      }
    } catch {
      setServerError("নেটওয়ার্ক ত্রুটি হয়েছে। অনুগ্রহ করে ইন্টারনেট সংযোগ পরীক্ষা করে পুনরায় চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  const showNameError = (submitAttempted || touchedFields.name) && !isNameValid;
  const showPhoneError = (submitAttempted || touchedFields.phone) && !isPhoneValid;
  const showMessageError = (submitAttempted || touchedFields.message) && !isMessageValid;

  return (
    <div className="py-14 bg-gray-50 min-h-screen">
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 space-y-10">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300 text-xs px-3 py-1 font-semibold">
            {t("যোগাযোগ ও অনুসন্ধান", "Contact & Inquiries")}
          </Badge>
          <h1 className="text-3xl font-bold text-gray-900">
            {t("আমাদের সাথে যোগাযোগ করুন", "Contact With Us")}
          </h1>
          <p className="text-sm text-gray-600">
            {t(
              "প্রশিক্ষণ, ইভেন্ট বা ইমাম ফলো-আপ বিষয়ক যেকোনো জিজ্ঞাসায় আমাদের বার্তা পাঠান",
              "Send us a message for any inquiries regarding training, events, or imam follow-up."
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Office Details */}
          <div className="md:col-span-5 flex flex-col justify-between gap-6 h-full">
            <Card className="border border-emerald-200 bg-[#f0fdf4] p-6 sm:p-7 shadow-xs space-y-6 rounded-3xl flex-1 flex flex-col justify-between">
              <h3 className="text-lg font-bold text-gray-900 border-b border-emerald-300 pb-3 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
                {t("কেন্দ্রীয় কার্যালয়", "Central Head Office")}
              </h3>

              <div className="space-y-6 text-sm flex-1 flex flex-col justify-around">
                {/* Item 1: Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-white text-emerald-800 border border-emerald-300 shrink-0 shadow-2xs">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-emerald-800">
                      {t("ফোন", "Phone")}
                    </h4>
                    <p className="text-sm font-semibold text-gray-800 mt-0.5 tracking-wide font-bangla">
                      {t("+৮৮০ ৯৬১০-০০১০৮৯", "+880 9610-001089")}
                    </p>
                  </div>
                </div>

                {/* Item 2: Address */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-white text-emerald-800 border border-emerald-300 shrink-0 shadow-2xs">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-emerald-800">
                      {t("ঠিকানা", "Address")}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mt-0.5 font-bangla">
                      {t(
                        "প্লট ৬২ ও ৬৪, রোড ৩, ব্লক এ, আফতাবনগর, ঢাকা ১২১২।",
                        "Plot 62 & 64, Road 3, Block A, Aftabnagar, Dhaka 1212."
                      )}
                    </p>
                    <a
                      href="https://maps.google.com/?q=As-Sunnah+Foundation,+Plot+62-64,+Road+3,+Block+A,+Aftabnagar,+Dhaka+1212"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:text-emerald-950 bg-white hover:bg-emerald-50 border border-emerald-300 px-3 py-1.5 rounded-lg mt-2.5 transition-colors shadow-2xs"
                    >
                      <MapPin className="h-3.5 w-3.5 text-emerald-700" />
                      {t("গুগল ম্যাপে অবস্থান দেখুন", "View on Google Maps")}
                      <ExternalLink className="h-3 w-3 text-emerald-600" />
                    </a>
                  </div>
                </div>

                {/* Item 3: Email */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-white text-emerald-800 border border-emerald-300 shrink-0 shadow-2xs">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-emerald-800">
                      {t("ইমেইল", "Email")}
                    </h4>
                    <a
                      href="mailto:contact@assunnahfoundation.org"
                      className="text-xs sm:text-sm text-gray-700 hover:text-emerald-800 transition-colors mt-0.5 block font-medium"
                    >
                      contact@assunnahfoundation.org
                    </a>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 rounded-3xl bg-[#f0fdf4] border border-emerald-200 shadow-xs">
              <div className="flex items-start gap-3.5 text-xs sm:text-sm">
                <div className="p-2.5 rounded-xl bg-white text-emerald-800 border border-emerald-300 shrink-0 shadow-2xs">
                  <Clock className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-emerald-950">
                    {t("অফিস সময়সূচি", "Office Hours")}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-bangla mt-0.5">
                    {t(
                      "শনিবার থেকে বৃহস্পতিবার, সকাল ৯:০০ টা থেকে বিকাল ৫:০০ টা পর্যন্ত (শুক্রবার সাপ্তাহিক ছুটি)।",
                      "Saturday to Thursday, 9:00 AM to 5:00 PM (Friday weekly holiday)."
                    )}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Column: Contact Message Form */}
          <div className="md:col-span-7 h-full">
            <Card className="border border-emerald-200 bg-[#f0fdf4] shadow-xs p-6 sm:p-8 rounded-3xl h-full flex flex-col justify-between">
              {submitted ? (
                <div className="text-center py-8 space-y-4 animate-in fade-in">
                  <div className="h-14 w-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-700">
                    <CheckCircle2 className="h-8 w-8 text-emerald-700" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900">
                    {t("ধন্যবাদ, ", "Thank you, ")}{name}!{" "}
                    {t("আপনার বার্তাটি সফলভাবে গৃহীত হয়েছে", "Your message has been received successfully")}
                  </h4>
                  <p className="text-xs text-gray-600 max-w-sm mx-auto leading-relaxed">
                    {t(
                      `আপনার মোবাইল নম্বরে (${phone}) আমাদের সেন্ট্রাল সাপোর্ট টিম খুব শীঘ্রই যোগাযোগ করবে।`,
                      `Our central support team will reach out to your mobile number (${phone}) shortly.`
                    )}
                  </p>
                  <Button
                    onClick={() => {
                      setSubmitted(false);
                      setSubmitAttempted(false);
                      setName("");
                      setPhone("");
                      setMessage("");
                      setTouchedFields({});
                    }}
                    variant="outline"
                    className="border-2 border-emerald-700 text-emerald-800 bg-white hover:bg-emerald-800 hover:border-emerald-800 hover:text-white transition-all duration-200 text-xs h-9 font-bold rounded-xl cursor-pointer shadow-2xs"
                  >
                    {t("আরেকটি বার্তা পাঠান", "Send Another Message")}
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-gray-100 pb-3">
                    <h3 className="text-xl font-bold text-gray-900">
                      {t("বার্তা পাঠান", "Send a Message")}
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {t(
                        "নিচের তথ্যগুলো সঠিকভাবে পূরণ করে বার্তা প্রেরণ করুন",
                        "Please fill in the details below to send your message."
                      )}
                    </p>
                  </div>

                  {/* Prominent Red Banner if user attempts submit without completing */}
                  {submitAttempted && !isFormComplete && (
                    <div className="p-3.5 rounded-2xl bg-red-50 border-2 border-red-400 flex items-start gap-2.5 shadow-xs animate-in shake">
                      <AlertTriangle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                      <div className="text-xs text-red-900 space-y-0.5">
                        <span className="font-bold text-sm block text-red-800">
                          {t(
                            "দুঃখিত! ফর্মের কিছু আবশ্যকীয় তথ্য পূরণ করা হয়নি।",
                            "Sorry! Some required fields are missing."
                          )}
                        </span>
                        <p className="text-red-700 leading-relaxed">
                          {t(
                            "অনুগ্রহ করে নিচের লাল দাগ দেওয়া ঘরগুলো সঠিকভাবে পূরণ করুন।",
                            "Please fill in the highlighted red fields properly."
                          )}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Field 1: Your Name (No numbers allowed) */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label
                        htmlFor="contact-name"
                        className={`block text-xs font-bold transition-colors ${
                          showNameError ? "text-red-600" : "text-gray-800"
                        }`}
                      >
                        {t("আপনার নাম", "Your Name")} <span className="text-red-500">*</span>
                      </label>
                      {isNameValid && (
                        <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                          <Check className="h-3 w-3" /> {t("সঠিক", "Valid")}
                        </span>
                      )}
                    </div>

                    <div className="relative">
                      <Input
                        id="contact-name"
                        required
                        type="text"
                        placeholder={t("নাম লিখুন", "Enter your full name")}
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
                          "দুঃখিত, আগে আপনার নাম লিখুন (সংখ্যা গ্রহণযোগ্য নয়)",
                          "Please enter your name first (numbers not allowed)"
                        )}
                      </p>
                    )}
                  </div>

                  {/* Field 2: Mobile Number (Numbers only, max 11 digits, no letters allowed) */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label
                        htmlFor="contact-phone"
                        className={`block text-xs font-bold transition-colors ${
                          showPhoneError ? "text-red-600" : "text-gray-800"
                        }`}
                      >
                        {t("মোবাইল নম্বর", "Mobile Number")} <span className="text-red-500">*</span>
                      </label>
                      {isPhoneValid && (
                        <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                          <Check className="h-3 w-3" /> {t("সঠিক", "Valid")}
                        </span>
                      )}
                    </div>

                    <div className="relative">
                      <Input
                        id="contact-phone"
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
                          "Please enter your 11-digit mobile number (numbers only)"
                        )}
                      </p>
                    )}
                  </div>

                  {/* Field 3: Message / Inquiry (XSS Protected Textarea) */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label
                        htmlFor="contact-message"
                        className={`block text-xs font-bold transition-colors ${
                          showMessageError ? "text-red-600" : "text-gray-800"
                        }`}
                      >
                        {t("আপনার বক্তব্য বা জিজ্ঞাসা", "Your Message or Inquiry")}{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      {isMessageValid && (
                        <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                          <Check className="h-3 w-3" />
                        </span>
                      )}
                    </div>

                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      placeholder={t(
                        "এখানে আপনার জিজ্ঞাসা বিস্তারিত লিখুন...",
                        "Write your inquiry in detail here..."
                      )}
                      value={message}
                      onBlur={() => markTouched("message")}
                      onChange={handleMessageChange}
                      className={`w-full rounded-xl border p-3 text-sm transition-all focus:outline-none ${
                        showMessageError
                          ? "border-2 border-red-500 ring-2 ring-red-400/40 bg-red-50/20 text-gray-900 placeholder:text-red-300"
                          : isMessageValid
                          ? "border-emerald-600 focus:ring-2 focus:ring-emerald-700"
                          : "border-stone-300 focus:ring-2 focus:ring-emerald-800"
                      }`}
                    />

                    {showMessageError && (
                      <p className="text-xs font-bold text-red-600 flex items-center gap-1.5 mt-1.5 animate-in fade-in">
                        <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                        {t(
                          "দুঃখিত, আগে আপনার বক্তব্য বা জিজ্ঞাসা লিখুন",
                          "Please enter your message or inquiry first"
                        )}
                      </p>
                    )}
                  </div>

                  {serverError && (
                    <div className="p-3 bg-red-100 border border-red-300 rounded-xl text-xs text-red-800 font-semibold flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 text-red-600 shrink-0" />
                      {serverError}
                    </div>
                  )}

                  {/* Security Notice */}
                  <div className="flex items-center gap-1.5 text-[11px] text-gray-500 bg-gray-50 p-2.5 rounded-xl border border-gray-200">
                    <ShieldCheck className="h-4 w-4 text-emerald-700 shrink-0" />
                    <span>
                      {t(
                        "আপনার তথ্য সুরক্ষিত। ইনপুট স্যানিটাইজেশন সক্রিয়।",
                        "Your information is secure. Input sanitization is active."
                      )}
                    </span>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold h-11 gap-2 shadow cursor-pointer text-sm"
                  >
                    <Send className="h-4 w-4" />
                    {loading
                      ? t("বার্তা পাঠানো হচ্ছে...", "Sending Message...")
                      : t("বার্তা প্রেরণ করুন", "Send Message")}
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
