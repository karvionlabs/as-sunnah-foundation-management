"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  FileCheck2,
  Filter,
  Send,
  CheckCircle2,
  XCircle,
  QrCode,
  Users,
  Search,
  SlidersHorizontal,
  Sparkles,
  Loader2,
  ShieldCheck,
  Check,
  X,
  HelpCircle,
  PlusCircle,
  ListPlus,
  Eye,
  Trash2,
  Layers,
} from "lucide-react";
import { toBengaliNumber } from "@/lib/utils";
import { CustomQuestion } from "@/lib/mock-data";

interface Candidate {
  id: string;
  name: string;
  phone: string;
  age: number;
  education: string;
  district: string;
  mosqueName: string;
  designation: string;
  status: "PENDING" | "SCREENED_ELIGIBLE" | "SELECTED" | "REJECTED";
  trackingNumber: string;
  screeningNote?: string;
  customAnswers?: Record<string, string>;
}

export default function AdminApplicationsPage() {
  // Screening Parameters
  const [minAge, setMinAge] = useState<number>(25);
  const [maxAge, setMaxAge] = useState<number>(50);
  const [requiredEducation, setRequiredEducation] = useState<string>("দাওরায়ে হাদিস / মাস্টার্স");
  const [isScreening, setIsScreening] = useState<boolean>(false);
  const [screenSuccessMessage, setScreenSuccessMessage] = useState<string | null>(null);

  // Dynamic Custom Questions State (Requirement 2)
  const [showQuestionModal, setShowQuestionModal] = useState(false);
  const [selectedEventSlug, setSelectedEventSlug] = useState("imam-training-batch-4");
  const [customQuestions, setCustomQuestions] = useState<Record<string, CustomQuestion[]>>({
    "imam-training-batch-4": [
      {
        id: "q_prev_training",
        question: "পূর্বে আস-সুন্নাহ ফাউন্ডেশনের কোনো কোর্সে অংশ নিয়েছেন কি?",
        type: "dropdown",
        required: true,
        options: ["হ্যাঁ", "না"],
      },
      {
        id: "q_has_driving_license",
        question: "মোটরসাইকেল বা গাড়ি ড্রাইভিং লাইসেন্স আছে কি?",
        type: "dropdown",
        required: false,
        options: ["হ্যাঁ (বৈধ লাইসেন্স আছে)", "না", "লার্নার পর্যায়"],
      },
      {
        id: "q_social_hours",
        question: "প্রতি মাসে সমাজসেবামূলক কাজে সর্বোচ্চ কত ঘণ্টা সময় দিতে পারবেন?",
        type: "number",
        required: true,
      },
    ],
    "madrasa-management-seminar": [
      {
        id: "q_total_students",
        question: "আপনার মাদ্রাসার বর্তমান মোট আবাসিক ছাত্রসংখ্যা কত?",
        type: "number",
        required: true,
      },
      {
        id: "q_account_software",
        question: "মাদ্রাসার আয়-ব্যয় কি বর্তমানে কোনো ডিজিটাল সফটওয়্যারে সংরক্ষিত হয়?",
        type: "dropdown",
        required: true,
        options: ["হ্যাঁ", "না (খাতা-কলমে)", "আংশিক এক্সেল শিটে"],
      },
    ],
  });

  // New Question Form state
  const [newQuestionText, setNewQuestionText] = useState("");
  const [newQuestionType, setNewQuestionType] = useState<"text" | "number" | "dropdown">("text");
  const [newQuestionRequired, setNewQuestionRequired] = useState(true);
  const [newQuestionOptions, setNewQuestionOptions] = useState("হ্যাঁ, না");

  // Selected Candidate for Details Modal
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

  const [candidates, setCandidates] = useState<Candidate[]>([
    {
      id: "app_1",
      name: "মাওলানা আব্দুর রহমান",
      phone: "01711000001",
      age: 35,
      education: "দাওরায়ে হাদিস / মাস্টার্স",
      district: "কুমিল্লা",
      mosqueName: "বায়তুল আমান জামে মসজিদ",
      designation: "খতিব ও পেশ ইমাম",
      status: "PENDING",
      trackingNumber: "ASF-2026-8941",
      customAnswers: {
        "পূর্বে আস-সুন্নাহ ফাউন্ডেশনের কোনো কোর্সে অংশ নিয়েছেন কি?": "হ্যাঁ",
        "মোটরসাইকেল বা গাড়ি ড্রাইভিং লাইসেন্স আছে কি?": "হ্যাঁ (বৈধ লাইসেন্স আছে)",
        "প্রতি মাসে সমাজসেবামূলক কাজে সর্বোচ্চ কত ঘণ্টা সময় দিতে পারবেন?": "২৫",
      },
    },
    {
      id: "app_2",
      name: "মুফতি জহিরুল ইসলাম",
      phone: "01811000002",
      age: 42,
      education: "মুফতি / ইফতা সমাপ্ত",
      district: "চট্টগ্রাম",
      mosqueName: "চান্দগাঁও কেন্দ্রীয় জামে মসজিদ",
      designation: "খতিব ও মুহতামিম",
      status: "PENDING",
      trackingNumber: "ASF-2026-8942",
      customAnswers: {
        "পূর্বে আস-সুন্নাহ ফাউন্ডেশনের কোনো কোর্সে অংশ নিয়েছেন কি?": "না",
        "মোটরসাইকেল বা গাড়ি ড্রাইভিং লাইসেন্স আছে কি?": "না",
        "প্রতি মাসে সমাজসেবামূলক কাজে সর্বোচ্চ কত ঘণ্টা সময় দিতে পারবেন?": "২০",
      },
    },
    {
      id: "app_3",
      name: "হাফেজ মাওলানা জাকারিয়া",
      phone: "01911000003",
      age: 29,
      education: "দাওরায়ে হাদিস / মাস্টার্স",
      district: "সিলেট",
      mosqueName: "শাহপরাণ জামে মসজিদ",
      designation: "পেশ ইমাম",
      status: "PENDING",
      trackingNumber: "ASF-2026-8943",
      customAnswers: {
        "পূর্বে আস-সুন্নাহ ফাউন্ডেশনের কোনো কোর্সে অংশ নিয়েছেন কি?": "হ্যাঁ",
        "মোটরসাইকেল বা গাড়ি ড্রাইভিং লাইসেন্স আছে কি?": "হ্যাঁ (বৈধ লাইসেন্স আছে)",
        "প্রতি মাসে সমাজসেবামূলক কাজে সর্বোচ্চ কত ঘণ্টা সময় দিতে পারবেন?": "৩০",
      },
    },
    {
      id: "app_4",
      name: "মোহাম্মদ তারেক হোসেন",
      phone: "01611000004",
      age: 21, // Under minimum age
      education: "এইচএসসি / আলিম",
      district: "ঢাকা",
      mosqueName: "মিরপুর বায়তুল ফালাহ মসজিদ",
      designation: "মুয়াজ্জিন",
      status: "PENDING",
      trackingNumber: "ASF-2026-8944",
      customAnswers: {
        "পূর্বে আস-সুন্নাহ ফাউন্ডেশনের কোনো কোর্সে অংশ নিয়েছেন কি?": "না",
        "মোটরসাইকেল বা গাড়ি ড্রাইভিং লাইসেন্স আছে কি?": "লার্নার পর্যায়",
        "প্রতি মাসে সমাজসেবামূলক কাজে সর্বোচ্চ কত ঘণ্টা সময় দিতে পারবেন?": "১৫",
      },
    },
    {
      id: "app_5",
      name: "মাওলানা কায়সার হামিদ",
      phone: "01711000088",
      age: 48,
      education: "দাওরায়ে হাদিস / মাস্টার্স",
      district: "কুড়িগ্রাম",
      mosqueName: "রৌমারী কেন্দ্রীয় জামে মসজিদ",
      designation: "খতিব ও পেশ ইমাম",
      status: "PENDING",
      trackingNumber: "ASF-2026-8945",
      customAnswers: {
        "পূর্বে আস-সুন্নাহ ফাউন্ডেশনের কোনো কোর্সে অংশ নিয়েছেন কি?": "হ্যাঁ",
        "মোটরসাইকেল বা গাড়ি ড্রাইভিং লাইসেন্স আছে কি?": "না",
        "প্রতি মাসে সমাজসেবামূলক কাজে সর্বোচ্চ কত ঘণ্টা সময় দিতে পারবেন?": "২০",
      },
    },
  ]);

  const [activeTab, setActiveTab] = useState<string>("ALL");
  const [search, setSearch] = useState<string>("");

  // Automated Screening Engine
  const handleRunAutoScreening = () => {
    setIsScreening(true);
    setScreenSuccessMessage(null);

    setTimeout(() => {
      let eligibleCount = 0;
      let rejectedCount = 0;

      const updated = candidates.map((c) => {
        // Criteria checks
        const ageValid = c.age >= minAge && c.age <= maxAge;
        const educationValid =
          c.education.includes("দাওরায়ে হাদিস") ||
          c.education.includes("মুফতি") ||
          c.education.includes("মাস্টার্স");

        if (ageValid && educationValid) {
          eligibleCount++;
          return {
            ...c,
            status: "SCREENED_ELIGIBLE" as const,
            screeningNote: `বয়স (${toBengaliNumber(c.age)}) ও শিক্ষাগত যোগ্যতা শতভাগ উত্তীর্ণ`,
          };
        } else {
          rejectedCount++;
          const reason = !ageValid
            ? `বয়স নির্ধারিত সীমার বাইরে (${toBengaliNumber(c.age)} বছর)`
            : `শিক্ষাগত যোগ্যতা পূরণ হয়নি (${c.education})`;
          return {
            ...c,
            status: "REJECTED" as const,
            screeningNote: reason,
          };
        }
      });

      setCandidates(updated);
      setIsScreening(false);
      setScreenSuccessMessage(
        `স্বয়ংক্রিয় স্ক্রিনিং সম্পন্ন: ${toBengaliNumber(eligibleCount)} জন যোগ্য নির্বাচিত এবং ${toBengaliNumber(rejectedCount)} জন শর্ত অপূর্ণ হওয়ায় বাতিল।`
      );
    }, 1000);
  };

  // Dispatch QR Passes to Screened Eligible
  const handleDispatchQrPasses = () => {
    const updated = candidates.map((c) =>
      c.status === "SCREENED_ELIGIBLE"
        ? { ...c, status: "SELECTED" as const, screeningNote: "QR Pass তৈরি ও SMS পাঠানো হয়েছে" }
        : c
    );
    setCandidates(updated);
    alert("সকল যোগ্য প্রার্থীর মোবাইল নম্বরে QR Pass সহ কনফার্মেশন SMS পাঠানো হয়েছে।");
  };

  // Add Custom Question to Event
  const handleAddQuestion = () => {
    if (!newQuestionText.trim()) {
      alert("প্রশ্নের শিরোনাম লিখুন।");
      return;
    }

    const questionObj: CustomQuestion = {
      id: `q_${Date.now()}`,
      question: newQuestionText.trim(),
      type: newQuestionType,
      required: newQuestionRequired,
      options:
        newQuestionType === "dropdown"
          ? newQuestionOptions.split(",").map((s) => s.trim()).filter(Boolean)
          : undefined,
    };

    setCustomQuestions((prev) => ({
      ...prev,
      [selectedEventSlug]: [...(prev[selectedEventSlug] || []), questionObj],
    }));

    setNewQuestionText("");
    alert("নতুন কাস্টম প্রশ্ন যুক্ত হয়েছে! পাবলিক আবেদন ফর্মে তাৎক্ষণিকভাবে প্রদর্শিত হবে।");
  };

  // Delete Custom Question
  const handleDeleteQuestion = (qId: string) => {
    setCustomQuestions((prev) => ({
      ...prev,
      [selectedEventSlug]: prev[selectedEventSlug].filter((q) => q.id !== qId),
    }));
  };

  const filtered = candidates.filter((c) => {
    const matchesSearch =
      c.name.includes(search) || c.phone.includes(search) || c.district.includes(search);
    const matchesTab =
      activeTab === "ALL"
        ? true
        : activeTab === "ELIGIBLE"
        ? c.status === "SCREENED_ELIGIBLE" || c.status === "SELECTED"
        : activeTab === "REJECTED"
        ? c.status === "REJECTED"
        : c.status === "PENDING";
    return matchesSearch && matchesTab;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <FileCheck2 className="h-6 w-6 text-emerald-700" />
            ইভেন্ট আবেদন স্ক্রিনিং ও অটো-ফিল্টার ইঞ্জিন
          </h1>
          <p className="text-xs text-gray-600 mt-1">
            হাজারো আবেদনের ভেতর থেকে বয়স, সনদ ও কোটা অনুযায়ী ১-ক্লিকে যোগ্য প্রার্থী বাছাই
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            onClick={() => setShowQuestionModal(true)}
            variant="outline"
            className="border-2 border-emerald-600 text-emerald-800 bg-white hover:bg-emerald-800 hover:border-emerald-800 hover:text-white transition-all duration-200 font-bold text-xs h-10 px-3.5 gap-1.5 shadow-xs cursor-pointer group"
          >
            <ListPlus className="h-4 w-4 text-emerald-700 group-hover:text-white transition-colors" />
            + কাস্টম প্রশ্ন নির্ধারণ করুন
          </Button>

          <Button
            onClick={handleRunAutoScreening}
            disabled={isScreening}
            className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs h-10 px-4 gap-1.5 shadow cursor-pointer transition-all duration-200"
          >
            {isScreening ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4 text-amber-300" />
            )}
            স্বয়ংক্রিয় স্ক্রিনিং চালান (Auto-Screen)
          </Button>

          <Button
            onClick={handleDispatchQrPasses}
            variant="outline"
            className="border-2 border-emerald-700 text-emerald-800 bg-white hover:bg-emerald-800 hover:border-emerald-800 hover:text-white transition-all duration-200 font-bold text-xs h-10 px-4 gap-1.5 cursor-pointer shadow-xs group"
          >
            <QrCode className="h-4 w-4 text-emerald-700 group-hover:text-white transition-colors" />
            QR পাস ও SMS পাঠান
          </Button>
        </div>
      </div>

      {/* Auto Screening Engine Parameter Box */}
      <Card className="border border-emerald-200 bg-emerald-50/60 p-5 rounded-3xl shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
              <SlidersHorizontal className="h-4 w-4" />
              স্ক্রিনিং প্যারামিটার ও শর্তাবলী কনফিগারেশন
            </span>
            <p className="text-xs text-gray-600">
              নিচের শর্তসমূহ পূরণকারী আবেদনকারীকে সিস্টেম তাৎক্ষণিকভাবে &apos;যোগ্য&apos; হিসেবে চিহ্নিত করবে
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="flex items-center gap-1 bg-white border border-gray-200 px-3 py-1.5 rounded-xl">
              <span className="text-gray-500 font-semibold">বয়স সীমা:</span>
              <span className="font-bold text-gray-900">{toBengaliNumber(minAge)} — {toBengaliNumber(maxAge)} বছর</span>
            </div>

            <div className="flex items-center gap-1 bg-white border border-gray-200 px-3 py-1.5 rounded-xl">
              <span className="text-gray-500 font-semibold">ন্যূনতম সনদ:</span>
              <span className="font-bold text-gray-900">{requiredEducation}</span>
            </div>
          </div>
        </div>

        {screenSuccessMessage && (
          <div className="mt-4 p-3 bg-emerald-800 text-white rounded-xl text-xs flex items-center gap-2 animate-fadeIn font-semibold">
            <CheckCircle2 className="h-4 w-4 text-amber-300 shrink-0" />
            {screenSuccessMessage}
          </div>
        )}
      </Card>

      {/* Dynamic Custom Questions Panel (Requirement 2) */}
      {showQuestionModal && (
        <Card className="border-2 border-emerald-600 bg-white p-6 rounded-3xl shadow-lg space-y-5 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="space-y-1">
              <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                <ListPlus className="h-5 w-5 text-emerald-700" />
                ইভেন্ট ভেদে কাস্টম প্রশ্ন নির্ধারণ (Dynamic Custom Questions)
              </h3>
              <p className="text-xs text-gray-600">
                ইভেন্টের ধরন অনুযায়ী অতিরিক্ত আবশ্যক বা ঐচ্ছিক প্রশ্ন যুক্ত করুন, যা সরাসরি পাবলিক রেজিস্ট্রেশন ফর্মে যুক্ত হবে।
              </p>
            </div>
            <Button
              onClick={() => setShowQuestionModal(false)}
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 rounded-full text-gray-500 hover:bg-gray-100"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Event Selector */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-bold text-gray-700 block">কোন ইভেন্টের জন্য কাস্টম প্রশ্ন?</label>
              <select
                value={selectedEventSlug}
                onChange={(e) => setSelectedEventSlug(e.target.value)}
                className="w-full h-10 px-3 bg-white border border-gray-300 rounded-xl font-semibold text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              >
                <option value="imam-training-batch-4">ইমাম প্রশিক্ষণ কর্মশালা (ব্যাচ ৪)</option>
                <option value="madrasa-management-seminar">মাদরাসা পরিচালনা ও হিসাবরক্ষণ সেমিনার</option>
              </select>
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label className="font-bold text-gray-700 block">বর্তমান নির্ধারিত কাস্টম প্রশ্নসমূহ ({toBengaliNumber((customQuestions[selectedEventSlug] || []).length)}টি)</label>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {(customQuestions[selectedEventSlug] || []).map((q, idx) => (
                  <div
                    key={q.id}
                    className="flex items-center justify-between p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs"
                  >
                    <div className="space-y-0.5">
                      <span className="font-bold text-gray-900">
                        {toBengaliNumber(idx + 1)}. {q.question}
                      </span>
                      <div className="flex items-center gap-2 text-[10px] text-gray-500">
                        <Badge variant="outline" className="text-[10px] py-0 px-1.5 uppercase">
                          {q.type}
                        </Badge>
                        <span>{q.required ? "বাধ্যতামূলক (*)" : "ঐচ্ছিক"}</span>
                        {q.options && <span>বিকল্প: {q.options.join(" / ")}</span>}
                      </div>
                    </div>
                    <Button
                      onClick={() => handleDeleteQuestion(q.id)}
                      variant="ghost"
                      size="sm"
                      className="text-red-600 hover:text-red-700 hover:bg-red-50 h-7 w-7 p-0"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Add New Question Row */}
          <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-3 text-xs">
            <span className="font-bold text-emerald-900 flex items-center gap-1.5">
              <PlusCircle className="h-4 w-4 text-emerald-700" />
              + নতুন প্রশ্ন যোগ করুন
            </span>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="md:col-span-2 space-y-1">
                <label className="font-semibold text-gray-700 block">প্রশ্নের শিরোনাম *</label>
                <Input
                  type="text"
                  placeholder="যেমন: আপনার ড্রাইভিং লাইসেন্স আছে কি?"
                  value={newQuestionText}
                  onChange={(e) => setNewQuestionText(e.target.value)}
                  className="h-10 text-xs bg-white"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-gray-700 block">প্রশ্নের ধরন *</label>
                <select
                  value={newQuestionType}
                  onChange={(e) => setNewQuestionType(e.target.value as "text" | "number" | "dropdown")}
                  className="w-full h-10 px-2.5 bg-white border border-gray-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  <option value="text">সাধারণ টেক্সট (Text)</option>
                  <option value="number">সংখ্যা (Number)</option>
                  <option value="dropdown">ড্রপডাউন অপশন (Dropdown)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-gray-700 block">আবশ্যকতা</label>
                <select
                  value={newQuestionRequired ? "true" : "false"}
                  onChange={(e) => setNewQuestionRequired(e.target.value === "true")}
                  className="w-full h-10 px-2.5 bg-white border border-gray-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  <option value="true">হ্যাঁ (বাধ্যতামূলক)</option>
                  <option value="false">না (ঐচ্ছিক)</option>
                </select>
              </div>
            </div>

            {newQuestionType === "dropdown" && (
              <div className="space-y-1">
                <label className="font-semibold text-gray-700 block">ড্রপডাউন অপশনসমূহ (কমা দিয়ে আলাদা করুন)</label>
                <Input
                  type="text"
                  placeholder="যেমন: হ্যাঁ, না, আংশিক"
                  value={newQuestionOptions}
                  onChange={(e) => setNewQuestionOptions(e.target.value)}
                  className="h-10 text-xs bg-white"
                />
              </div>
            )}

            <div className="flex justify-end pt-1">
              <Button
                onClick={handleAddQuestion}
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs h-9 px-4 rounded-xl gap-1.5"
              >
                <Check className="h-3.5 w-3.5" />
                ইভেন্টে প্রশ্নটি যুক্ত করুন
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Search & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-2xl w-fit border border-gray-200">
          <button
            onClick={() => setActiveTab("ALL")}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition ${
              activeTab === "ALL" ? "bg-white text-emerald-800 shadow-xs" : "text-gray-600"
            }`}
          >
            সকল আবেদন ({toBengaliNumber(candidates.length)})
          </button>
          <button
            onClick={() => setActiveTab("ELIGIBLE")}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition ${
              activeTab === "ELIGIBLE" ? "bg-emerald-800 text-white shadow-xs" : "text-gray-600"
            }`}
          >
            যোগ্য নির্বাচিত ({toBengaliNumber(candidates.filter((c) => c.status === "SCREENED_ELIGIBLE" || c.status === "SELECTED").length)})
          </button>
          <button
            onClick={() => setActiveTab("REJECTED")}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition ${
              activeTab === "REJECTED" ? "bg-red-700 text-white shadow-xs" : "text-gray-600"
            }`}
          >
            বাতিলকৃত ({toBengaliNumber(candidates.filter((c) => c.status === "REJECTED").length)})
          </button>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="h-4 w-4 text-gray-400 absolute left-3 top-3" />
          <Input
            placeholder="নাম, ফোন বা জেলা দিয়ে খুঁজুন..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-10 text-xs w-full"
          />
        </div>
      </div>

      {/* Applications Table */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 font-bold">
              <tr>
                <th className="p-4 sm:p-5">ট্র্যাকিং ও আবেদনকারী</th>
                <th className="p-4 sm:p-5">বয়স ও শিক্ষা</th>
                <th className="p-4 sm:p-5">মসজিদ ও জেলা</th>
                <th className="p-4 sm:p-5">কাস্টম প্রশ্নের উত্তর</th>
                <th className="p-4 sm:p-5">অটো-স্ক্রিনিং ফলাফল</th>
                <th className="p-4 sm:p-5 text-right">স্ট্যাটাস ও অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50/80 transition">
                  <td className="p-4 sm:p-5">
                    <span className="font-mono text-[11px] text-gray-500 font-bold block">
                      {c.trackingNumber}
                    </span>
                    <h4 className="font-bold text-gray-900 text-sm">{c.name}</h4>
                    <span className="text-gray-500 text-xs font-mono">{c.phone}</span>
                  </td>

                  <td className="p-4 sm:p-5 text-gray-700">
                    <span className="font-semibold block">বয়স: {toBengaliNumber(c.age)} বছর</span>
                    <span className="text-gray-500 text-xs">{c.education}</span>
                  </td>

                  <td className="p-4 sm:p-5 text-gray-700">
                    <span className="font-semibold block">{c.mosqueName}</span>
                    <span className="text-gray-500 text-xs">{c.district}</span>
                  </td>

                  <td className="p-4 sm:p-5">
                    {c.customAnswers ? (
                      <div className="space-y-1 text-[11px]">
                        {Object.entries(c.customAnswers).slice(0, 2).map(([q, ans]) => (
                          <div key={q} className="text-gray-600">
                            <span className="font-semibold text-gray-800 line-clamp-1">{q}:</span>
                            <span className="text-emerald-800 font-bold block">{ans}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span className="text-gray-400 text-xs">—</span>
                    )}
                  </td>

                  <td className="p-4 sm:p-5">
                    {c.screeningNote ? (
                      <span
                        className={`text-xs font-semibold block ${
                          c.status === "REJECTED" ? "text-red-600" : "text-emerald-800"
                        }`}
                      >
                        {c.screeningNote}
                      </span>
                    ) : (
                      <span className="text-xs text-gray-400">স্ক্রিনিং অপেক্ষমান</span>
                    )}
                  </td>

                  <td className="p-4 sm:p-5 text-right space-y-1.5">
                    <div>
                      {c.status === "SELECTED" ? (
                        <Badge variant="success" className="text-xs">
                          ✓ QR পাস প্রেরিত
                        </Badge>
                      ) : c.status === "SCREENED_ELIGIBLE" ? (
                        <Badge className="bg-emerald-100 text-emerald-900 border-emerald-300 text-xs">
                          যোগ্য (Eligible)
                        </Badge>
                      ) : c.status === "REJECTED" ? (
                        <Badge variant="destructive" className="text-xs">
                          শর্ত পূরণ হয়নি
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="text-xs">
                          অপেক্ষমান
                        </Badge>
                      )}
                    </div>
                    <Button
                      onClick={() => setSelectedCandidate(c)}
                      variant="ghost"
                      size="sm"
                      className="text-emerald-800 hover:text-emerald-950 hover:bg-emerald-50 text-[11px] h-7 px-2"
                    >
                      <Eye className="h-3.5 w-3.5 mr-1" />
                      বিস্তারিত
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Candidate Details Modal */}
      {selectedCandidate && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-xl border border-gray-200 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <span className="font-mono text-xs text-gray-500 font-bold block">
                  {selectedCandidate.trackingNumber}
                </span>
                <h3 className="text-lg font-bold text-gray-900">{selectedCandidate.name}</h3>
              </div>
              <Button
                onClick={() => setSelectedCandidate(null)}
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 rounded-full text-gray-500 hover:bg-gray-100"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-gray-50 rounded-xl">
                <span className="text-gray-500 block text-[11px]">মোবাইল</span>
                <span className="font-bold text-gray-900 font-mono">{selectedCandidate.phone}</span>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl">
                <span className="text-gray-500 block text-[11px]">বয়স ও সনদ</span>
                <span className="font-bold text-gray-900">
                  {toBengaliNumber(selectedCandidate.age)} বছর • {selectedCandidate.education}
                </span>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl col-span-2">
                <span className="text-gray-500 block text-[11px]">মসজিদ ও পদবী</span>
                <span className="font-bold text-gray-900">
                  {selectedCandidate.designation}, {selectedCandidate.mosqueName}, {selectedCandidate.district}
                </span>
              </div>
            </div>

            {selectedCandidate.customAnswers && (
              <div className="p-4 bg-emerald-50/70 border border-emerald-100 rounded-2xl space-y-2 text-xs">
                <span className="font-bold text-emerald-900 block flex items-center gap-1.5">
                  <ListPlus className="h-4 w-4 text-emerald-700" />
                  কাস্টম প্রশ্নের উত্তরসমূহ:
                </span>
                <div className="space-y-1.5 divide-y divide-emerald-200/50">
                  {Object.entries(selectedCandidate.customAnswers).map(([q, ans]) => (
                    <div key={q} className="pt-1.5 first:pt-0">
                      <span className="text-gray-600 font-medium block text-[11px]">{q}</span>
                      <span className="text-emerald-900 font-bold block">{ans}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end pt-2">
              <Button
                onClick={() => setSelectedCandidate(null)}
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs h-9 px-4 rounded-xl"
              >
                বন্ধ করুন
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
