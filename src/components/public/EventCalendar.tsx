"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, Clock, MapPin, Users, ArrowRight } from "lucide-react";
import {
  toBengaliNumber,
  toEnglishNumber,
  localizeEventTitle,
  localizeDateText,
  localizeEventDescription,
  localizeVenue,
} from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { MockEvent } from "@/lib/mock-data";

export function EventCalendar() {
  const { lang, t } = useLanguage();
  const [events, setEvents] = useState<MockEvent[]>([]);
  const [loading, setLoading] = useState(true);

  // Dynamically fetch events from Database API on mount
  useEffect(() => {
    let isMounted = true;
    async function fetchCalendarEvents() {
      try {
        const res = await fetch("/api/events", { cache: "no-store" });
        const data = await res.json();
        if (isMounted && data.success && Array.isArray(data.events)) {
          setEvents(data.events);
        }
      } catch (err) {
        console.warn("EventCalendar fetch fallback:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    fetchCalendarEvents();
    return () => {
      isMounted = false;
    };
  }, []);

  // Dynamically compute event days based on database events dates
  const eventDays: Record<number, MockEvent> = {};
  events.forEach((ev) => {
    try {
      // Matches ISO "2026-12-18" or "18"
      const startMatch = ev.eventStartDate?.match(/(\d{1,2})$/);
      const endMatch = ev.eventEndDate?.match(/(\d{1,2})$/);
      if (startMatch && endMatch) {
        const s = parseInt(startMatch[1], 10);
        const e = parseInt(endMatch[1], 10);
        for (let d = s; d <= e; d++) {
          if (!eventDays[d]) eventDays[d] = ev;
        }
      }
    } catch {
      // fallback
    }
  });

  const availableDays = Object.keys(eventDays).map(Number);
  const defaultSelectedDay = availableDays.length > 0 ? availableDays[0] : 18;
  const [selectedDay, setSelectedDay] = useState<number>(defaultSelectedDay);

  // Sync selectedDay if availableDays changes
  useEffect(() => {
    if (availableDays.length > 0 && !eventDays[selectedDay]) {
      setSelectedDay(availableDays[0]);
    }
  }, [events]);

  const activeEvent = eventDays[selectedDay] || (events.length > 0 ? events[0] : null);
  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

  const formatDay = (d: number) => (lang === "en" ? String(d) : toBengaliNumber(d));

  const getEventCategory = (cat: string) => {
    if (cat === "ইমাম প্রশিক্ষণ") return t("ইমাম প্রশিক্ষণ", "Imam Training");
    if (cat === "মাদ্রাসা পরিচালনা") return t("মাদ্রাসা পরিচালনা", "Madrasa Management");
    if (cat === "ত্রাণ ও পুনর্বাসন") return t("ত্রাণ ও পুনর্বাসন", "Relief & Rehabilitation");
    return cat;
  };

  return (
    <section className="py-14 bg-gray-50">
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-wider font-semibold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
            {t("সময়সূচি ও ক্যালেন্ডার", "Schedule & Calendar")}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
            {t("ইন্টারেক্টিভ ইভেন্ট ক্যালেন্ডার (ডিসেম্বর ২০২৬)", "Interactive Event Calendar (December 2026)")}
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            {t(
              "যে কোনো চিহ্নিত তারিখে ক্লিক করে উক্ত কর্মশালার বিস্তারিত তথ্য ও আবেদনের লিঙ্ক দেখুন।",
              "Click on any highlighted date to view the workshop schedule, venue, and direct application link."
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch w-full">
          {/* Calendar Grid (Col 1) */}
          <div className="bg-[#f0fdf4] p-6 sm:p-8 rounded-2xl border border-emerald-200 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-gray-900 text-base sm:text-lg flex items-center gap-2">
                  <CalendarIcon className="h-5 w-5 text-emerald-800" />
                  <span>{t("ডিসেম্বর ২০২৬", "December 2026")}</span>
                </h3>
                <div className="flex items-center gap-3 text-xs">
                  <span className="flex items-center gap-1.5 text-gray-700">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-600"></span>
                    {t("প্রশিক্ষণ দিন", "Training Day")}
                  </span>
                  <span className="flex items-center gap-1.5 text-gray-700">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-100 border border-emerald-300"></span>
                    {t("নির্বাচিত দিন", "Selected Day")}
                  </span>
                </div>
              </div>

              {/* Weekdays */}
              <div className="grid grid-cols-7 gap-2 text-center text-xs sm:text-sm font-semibold text-gray-600 mb-3">
                {["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহঃ", "শুক্র", "শনি"].map((d, i) => (
                  <div key={i} className="py-1">
                    {lang === "en" ? ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][i] : d}
                  </div>
                ))}
              </div>

              {/* Days Grid: December 2026 starts on Tuesday (offset 2) */}
              <div className="grid grid-cols-7 gap-2 sm:gap-2.5">
                {/* Empty offset spaces */}
                <div className="aspect-square"></div>
                <div className="aspect-square"></div>

                {daysInMonth.map((day) => {
                  const hasEvent = Boolean(eventDays[day]);
                  const isSelected = selectedDay === day;

                  return (
                    <button
                      key={day}
                      onClick={() => {
                        if (hasEvent) setSelectedDay(day);
                      }}
                      disabled={!hasEvent}
                      className={`aspect-square rounded-xl text-xs sm:text-sm font-semibold flex flex-col items-center justify-center transition-all relative ${
                        isSelected
                          ? "bg-emerald-700 text-white shadow-md scale-105 z-10 font-bold"
                          : hasEvent
                          ? "bg-emerald-100/90 text-emerald-900 hover:bg-emerald-200 border border-emerald-300/80 cursor-pointer"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <span>{formatDay(day)}</span>
                      {hasEvent && (
                        <span
                          className={`h-1.5 w-1.5 rounded-full mt-0.5 ${
                            isSelected ? "bg-amber-300" : "bg-emerald-700"
                          }`}
                        ></span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Event Details Card (Col 2) */}
          <div className="h-full flex flex-col">
            {activeEvent ? (
              <div className="bg-[#f0fdf4] p-6 sm:p-8 rounded-2xl border border-emerald-200 shadow-xs flex-1 flex flex-col justify-between space-y-6 animate-fadeIn">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <Badge className="bg-emerald-700 text-white text-xs px-2.5 py-0.5">
                      {getEventCategory(activeEvent.category)}
                    </Badge>
                    <span className="text-xs font-semibold text-emerald-900 bg-emerald-100/80 px-2.5 py-1 rounded-full border border-emerald-200">
                      {lang === "en" ? `${selectedDay} December 2026` : `${toBengaliNumber(selectedDay)} ডিসেম্বর ২০২৬`}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 leading-snug">
                      {localizeEventTitle(activeEvent.title, lang)}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-700 mt-2.5 leading-relaxed">
                      {localizeEventDescription(activeEvent.description, lang)}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-emerald-200/60 text-xs sm:text-sm text-gray-700">
                    <div className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 text-emerald-700 shrink-0" />
                      <span>{t("সকাল ৯:০০ - বিকাল ৫:০০ (৩ দিনব্যাপী)", "9:00 AM - 5:00 PM (3 Days)")}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <MapPin className="h-4 w-4 text-emerald-700 shrink-0" />
                      <span>{lang === "en" ? localizeVenue(activeEvent.venue, lang) : activeEvent.venue}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Users className="h-4 w-4 text-emerald-700 shrink-0" />
                      <span>
                        {lang === "en"
                          ? `${toEnglishNumber(activeEvent.seatCapacity)} Selected Khatibs & Imams`
                          : `${toBengaliNumber(activeEvent.seatCapacity)} জন নির্বাচিত খতিব ও পেশ ইমাম`}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-emerald-200/60">
                  <Link href={`/events/${activeEvent.slug}`} className="block">
                    <Button className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm h-11 gap-2 shadow-xs rounded-xl">
                      {t("বিস্তারিত দেখুন ও আবেদন করুন", "View Details & Apply")}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="bg-[#f0fdf4] p-6 sm:p-7 rounded-2xl border border-dashed border-emerald-300 text-center text-gray-700 flex-1 flex flex-col items-center justify-center py-12">
                <CalendarIcon className="h-8 w-8 mx-auto text-emerald-600 mb-2" />
                <p className="text-xs sm:text-sm text-gray-700">
                  {t(
                    "ক্যালেন্ডারের চিহ্নিত তারিখে ক্লিক করে ইভেন্টের বিবরণ দেখুন।",
                    "Click on a highlighted calendar date to see event details."
                  )}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
