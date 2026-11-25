"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  CalendarDays,
  PlusCircle,
  Edit3,
  Trash2,
  CheckCircle2,
  HelpCircle,
  Layers,
  Sparkles,
  Eye,
  Check,
  X,
  MapPin,
  Clock,
  Users,
  Code2,
} from "lucide-react";
import { toBengaliNumber } from "@/lib/utils";
import { MockEvent, CustomQuestion } from "@/lib/mock-data";

export default function AdminEventsManagementPage() {
  const [events, setEvents] = useState<MockEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<MockEvent | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("ইমাম প্রশিক্ষণ");
  const [venue, setVenue] = useState("");
  const [eventStartDate, setEventStartDate] = useState("২০২৬-১২-১৫");
  const [eventEndDate, setEventEndDate] = useState("২০২৬-১২-১৭");
  const [description, setDescription] = useState("");
  const [seatCapacity, setSeatCapacity] = useState(150);
  const [customQuestions, setCustomQuestions] = useState<CustomQuestion[]>([]);

  // New Question Subform State
  const [newQuestionText, setNewQuestionText] = useState("");
  const [newQuestionType, setNewQuestionType] = useState<"text" | "number" | "dropdown">("text");
  const [newQuestionRequired, setNewQuestionRequired] = useState(true);
  const [newQuestionOptions, setNewQuestionOptions] = useState("হ্যাঁ, না");

  // Fetch events on mount
  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/events");
      const data = await res.json();
      if (data.success && Array.isArray(data.events)) {
        setEvents(data.events);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  const handleOpenCreateModal = () => {
    setIsCreatingNew(true);
    setIsEditing(false);
    setTitle("");
    setSlug(`event-${Date.now()}`);
    setCategory("ইমাম প্রশিক্ষণ");
    setVenue("আস-সুন্নাহ মিলনায়তন, আফতাবনগর, ঢাকা");
    setEventStartDate("২০২৬-১২-১৫");
    setEventEndDate("২০২৬-১২-১৭");
    setDescription("আস-সুন্নাহ ফাউন্ডেশনের বিশেষ প্রশিক্ষণ ও সামাজিক নেতৃত্ব উন্নয়ন কর্মশালা।");
    setSeatCapacity(150);
    setCustomQuestions([
      {
        id: `cq_${Date.now()}`,
        question: "আপনার মসজিদে জুমার খুতবা কি নিয়মিত দেন?",
        type: "dropdown",
        options: ["হ্যাঁ", "না", "সহকারী খতিব হিসেবে"],
        required: true,
      },
    ]);
  };

  const handleOpenEditModal = (evt: MockEvent) => {
    setSelectedEvent(evt);
    setIsEditing(true);
    setIsCreatingNew(false);
    setTitle(evt.title);
    setSlug(evt.slug);
    setCategory(evt.category);
    setVenue(evt.venue);
    setEventStartDate(evt.eventStartDate);
    setEventEndDate(evt.eventEndDate);
    setDescription(evt.description);
    setSeatCapacity(evt.seatCapacity);
    setCustomQuestions(evt.customQuestions || []);
  };

  // Add Custom Question to current form
  const handleAddCustomQuestion = () => {
    if (!newQuestionText.trim()) {
      alert("দয়া করে প্রশ্নের বিবরণ লিখুন।");
      return;
    }

    const newQuestion: CustomQuestion = {
      id: `cq_${Date.now()}`,
      question: newQuestionText.trim(),
      type: newQuestionType,
      required: newQuestionRequired,
      options:
        newQuestionType === "dropdown"
          ? newQuestionOptions.split(",").map((s) => s.trim()).filter(Boolean)
          : undefined,
    };

    setCustomQuestions([...customQuestions, newQuestion]);
    setNewQuestionText("");
    setNewQuestionOptions("হ্যাঁ, না");
  };

  // Remove question
  const handleRemoveQuestion = (id: string) => {
    setCustomQuestions(customQuestions.filter((q) => q.id !== id));
  };

  // Save Event (including custom questions as JSON)
  const handleSaveEvent = async () => {
    if (!title.trim() || !slug.trim() || !venue.trim()) {
      alert("শিরোনাম, স্ল্যাগ ও ভেন্যু পূরণ করুন।");
      return;
    }

    const payload = {
      id: isEditing && selectedEvent ? selectedEvent.id : undefined,
      title,
      slug,
      category,
      venue,
      eventStartDate,
      eventEndDate,
      description,
      seatCapacity,
      bannerImage: "/images/imam-training-group.webp",
      isUpcoming: true,
      isCompleted: false,
      customQuestions, // Saved directly as JSON
    };

    try {
      const res = await fetch("/api/admin/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        setFeedback("ইভেন্ট ও কাস্টম প্রশ্নাবলি সফলভাবে ডাটাবেজে সংরক্ষিত হয়েছে!");
        setIsEditing(false);
        setIsCreatingNew(false);
        fetchEvents();
      } else {
        alert(data.error || "সংরক্ষণ করতে সমস্যা হয়েছে");
      }
    } catch {
      alert("সার্ভার ত্রুটি");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <CalendarDays className="h-6 w-6 text-emerald-700" />
            ইভেন্ট ব্যবস্থাপনা ও ডাইনামিক কাস্টম প্রশ্ন নির্ধারণ
          </h1>
          <p className="text-xs text-gray-600 mt-1">
            ইভেন্ট তৈরি, তারিখ ও আসন ব্যবস্থাপনা এবং ইভেন্ট অনুযায়ী ডায়নামিক কাস্টম প্রশ্ন কনফিগারেশন
          </p>
        </div>

        <Button
          onClick={handleOpenCreateModal}
          className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs h-10 px-4 rounded-xl gap-2 shadow-sm"
        >
          <PlusCircle className="h-4 w-4" />
          + নতুন ইভেন্ট তৈরি করুন
        </Button>
      </div>

      {feedback && (
        <div className="p-4 bg-emerald-800 text-white rounded-2xl text-xs flex items-center justify-between font-semibold">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-amber-300 shrink-0" />
            <span>{feedback}</span>
          </div>
          <button onClick={() => setFeedback(null)} className="text-emerald-200 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Events List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {events.map((evt) => (
          <Card
            key={evt.id}
            className="border border-gray-200 bg-white rounded-3xl p-5 shadow-xs hover:border-emerald-500 transition space-y-4"
          >
            <div className="flex items-start justify-between gap-2">
              <Badge className="bg-emerald-100 text-emerald-900 border-emerald-300 text-[10px] font-bold">
                {evt.category}
              </Badge>
              <Badge variant="outline" className="text-[10px] font-mono">
                {toBengaliNumber((evt.customQuestions || []).length)}টি কাস্টম প্রশ্ন
              </Badge>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 text-base leading-snug">{evt.title}</h3>
              <p className="text-xs text-gray-500 mt-1 line-clamp-2">{evt.description}</p>
            </div>

            <div className="space-y-1.5 text-xs text-gray-600 pt-2 border-t border-gray-100">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
                <span className="truncate">{evt.venue}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
                <span>{evt.eventStartDate} — {evt.eventEndDate}</span>
              </div>
            </div>

            {/* Custom Questions pill display */}
            <div className="p-3 bg-gray-50 rounded-2xl border border-gray-200 space-y-1.5">
              <span className="text-[11px] font-bold text-gray-700 block flex items-center gap-1">
                <Layers className="h-3.5 w-3.5 text-emerald-700" />
                নির্ধারিত কাস্টম প্রশ্নসমূহ (JSON):
              </span>
              {(evt.customQuestions && evt.customQuestions.length > 0) ? (
                <ul className="space-y-1 text-[11px] text-gray-600">
                  {evt.customQuestions.map((q, idx) => (
                    <li key={q.id} className="flex items-center gap-1.5 truncate">
                      <span className="font-mono text-emerald-700 font-bold">{toBengaliNumber(idx + 1)}.</span>
                      <span className="truncate">{q.question}</span>
                      <span className="text-[9px] uppercase px-1 py-0.2 bg-gray-200 rounded text-gray-700 shrink-0">
                        {q.type}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <span className="text-[11px] text-gray-400 block">কোনো অতিরিক্ত প্রশ্ন নির্ধারণ করা হয়নি</span>
              )}
            </div>

            <div className="pt-2 flex items-center justify-between">
              <a
                href={`/events/${evt.slug}`}
                target="_blank"
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-900 inline-flex items-center gap-1"
              >
                <Eye className="h-3.5 w-3.5" />
                পাবলিক ফর্ম দেখুন
              </a>

              <Button
                onClick={() => handleOpenEditModal(evt)}
                variant="outline"
                size="sm"
                className="border-2 border-emerald-600 text-emerald-800 bg-white hover:bg-emerald-700 hover:border-emerald-700 hover:text-white transition-all duration-200 text-xs font-bold h-8 px-3 gap-1 rounded-xl cursor-pointer"
              >
                <Edit3 className="h-3.5 w-3.5" />
                এডিট ও প্রশ্ন কনফিগার
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Event Create / Edit Modal with Custom Question Builder */}
      {(isCreatingNew || isEditing) && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-7 space-y-6 shadow-2xl border border-gray-200 animate-fadeIn my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div>
                <h3 className="text-lg font-extrabold text-gray-900 flex items-center gap-2">
                  <CalendarDays className="h-5 w-5 text-emerald-700" />
                  {isCreatingNew ? "নতুন ইভেন্ট তৈরি ও কাস্টম প্রশ্ন নির্ধারণ" : "ইভেন্ট এডিট ও কাস্টম প্রশ্ন নির্ধারণ"}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  ইভেন্টের তথ্য এবং আবেদন ফর্মে প্রদর্শিত কাস্টম প্রশ্নাবলি কনফিগার করুন
                </p>
              </div>
              <Button
                onClick={() => {
                  setIsCreatingNew(false);
                  setIsEditing(false);
                }}
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 rounded-full text-gray-500 hover:bg-gray-100"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Event Basic Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5 sm:col-span-2">
                <label className="font-bold text-gray-700 block">ইভেন্টের পূর্ণ শিরোনাম *</label>
                <Input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="যেমন: দেশব্যাপী ইমাম ও খতিবদের আধুনিক দক্ষতা উন্নয়ন কর্মশালা"
                  className="h-10 text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-700 block">ইভেন্ট স্ল্যাগ (URL Identifier) *</label>
                <Input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="যেমন: imam-training-batch-5"
                  className="h-10 text-xs font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-700 block">ক্যাটাগরি *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-10 px-3 bg-white border border-gray-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  <option value="ইমাম প্রশিক্ষণ">ইমাম প্রশিক্ষণ</option>
                  <option value="মাদ্রাসা পরিচালনা">মাদ্রাসা পরিচালনা</option>
                  <option value="যুব হালাকা ও নেতৃত্ব">যুব হালাকা ও নেতৃত্ব</option>
                  <option value="ত্রাণ ও দুর্যোগ টিম">ত্রাণ ও দুর্যোগ টিম</option>
                </select>
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="font-bold text-gray-700 block">ভেন্যু / স্থান *</label>
                <Input
                  type="text"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  placeholder="যেমন: আস-সুন্নাহ মিলনায়তন, আফতাবনগর, ঢাকা"
                  className="h-10 text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-700 block">শুরুর তারিখ</label>
                <Input
                  type="text"
                  value={eventStartDate}
                  onChange={(e) => setEventStartDate(e.target.value)}
                  className="h-10 text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-700 block">সমাপ্তির তারিখ</label>
                <Input
                  type="text"
                  value={eventEndDate}
                  onChange={(e) => setEventEndDate(e.target.value)}
                  className="h-10 text-xs"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="font-bold text-gray-700 block">ইভেন্টের উদ্দেশ্য ও বিবরণ</label>
                <Input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="h-10 text-xs"
                />
              </div>
            </div>

            {/* DYNAMIC CUSTOM QUESTIONS BUILDER (Requirement 2) */}
            <div className="p-5 rounded-2xl bg-emerald-50/80 border border-emerald-300 space-y-4">
              <div className="flex items-center justify-between border-b border-emerald-200 pb-3">
                <div className="space-y-0.5">
                  <h4 className="text-sm font-extrabold text-emerald-950 flex items-center gap-1.5">
                    <Layers className="h-4 w-4 text-emerald-700" />
                    ইভেন্ট ভিত্তিক কাস্টম প্রশ্ন নির্ধারণ (JSON সেভ হবে)
                  </h4>
                  <p className="text-[11px] text-emerald-800">
                    আবেদন ফর্মে এই অতিরিক্ত প্রশ্নগুলো ডায়নামিকভাবে আসবে এবং উত্তর ডাটাবেজে জমা হবে।
                  </p>
                </div>
                <Badge className="bg-emerald-200 text-emerald-950 border-emerald-400 text-[10px] font-bold">
                  {toBengaliNumber(customQuestions.length)}টি প্রশ্ন যুক্ত
                </Badge>
              </div>

              {/* List of currently assigned custom questions */}
              <div className="space-y-2">
                {customQuestions.map((q, idx) => (
                  <div
                    key={q.id}
                    className="p-3 bg-white rounded-xl border border-gray-200 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-900">
                          {toBengaliNumber(idx + 1)}. {q.question}
                        </span>
                        {q.required ? (
                          <span className="text-[10px] font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded">
                            বাধ্যতামূলক *
                          </span>
                        ) : (
                          <span className="text-[10px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
                            ঐচ্ছিক
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-gray-500 flex items-center gap-2">
                        <span className="font-mono uppercase font-bold text-emerald-800">টাইপ: {q.type}</span>
                        {q.options && <span>বিকল্প: {q.options.join(" / ")}</span>}
                      </div>
                    </div>

                    <Button
                      type="button"
                      onClick={() => handleRemoveQuestion(q.id)}
                      variant="ghost"
                      size="sm"
                      className="text-red-600 hover:text-red-700 hover:bg-red-50 h-8 w-8 p-0 shrink-0"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>

              {/* Add Custom Question Box */}
              <div className="pt-3 border-t border-emerald-200 space-y-3 text-xs">
                <span className="font-bold text-emerald-900 block flex items-center gap-1.5">
                  <PlusCircle className="h-4 w-4 text-emerald-700" />
                  নতুন কাস্টম প্রশ্ন তৈরি করুন:
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2 space-y-1">
                    <label className="font-semibold text-gray-700 block">প্রশ্নের শিরোনাম *</label>
                    <Input
                      type="text"
                      placeholder="যেমন: আপনার কি মোটরসাইকেল ড্রাইভিং লাইসেন্স আছে?"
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
                      <option value="text">সাধারণ টেক্সট ইনপুট (Text)</option>
                      <option value="number">সংখ্যা (Number)</option>
                      <option value="dropdown">ড্রপডাউন অপশন (Dropdown)</option>
                    </select>
                  </div>
                </div>

                {newQuestionType === "dropdown" && (
                  <div className="space-y-1">
                    <label className="font-semibold text-gray-700 block">ড্রপডাউনের অপশনসমূহ (কমা দিয়ে লিখুন) *</label>
                    <Input
                      type="text"
                      placeholder="যেমন: হ্যাঁ (বৈধ লাইসেন্স আছে), না, লার্নার পর্যায়"
                      value={newQuestionOptions}
                      onChange={(e) => setNewQuestionOptions(e.target.value)}
                      className="h-10 text-xs bg-white"
                    />
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <label className="flex items-center gap-2 cursor-pointer font-medium text-gray-700">
                    <input
                      type="checkbox"
                      checked={newQuestionRequired}
                      onChange={(e) => setNewQuestionRequired(e.target.checked)}
                      className="h-4 w-4 rounded text-emerald-700 focus:ring-emerald-600"
                    />
                    <span>আবেদনকারীর জন্য এই প্রশ্নটির উত্তর দেওয়া আবশ্যক (Required)</span>
                  </label>

                  <Button
                    type="button"
                    onClick={handleAddCustomQuestion}
                    className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs h-9 px-4 rounded-xl gap-1.5 shrink-0"
                  >
                    <PlusCircle className="h-3.5 w-3.5" />
                    কাস্টম প্রশ্ন যুক্ত করুন (+ Add Custom Question)
                  </Button>
                </div>
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsCreatingNew(false);
                  setIsEditing(false);
                }}
                className="text-xs h-10 px-4 rounded-xl"
              >
                বাতিল করুন
              </Button>
              <Button
                type="button"
                onClick={handleSaveEvent}
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs h-10 px-6 rounded-xl gap-2 shadow"
              >
                <Check className="h-4 w-4" />
                ইভেন্ট ও কাস্টম প্রশ্ন সেভ করুন
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
