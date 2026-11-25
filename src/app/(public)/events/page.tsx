"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, MapPin, Users, ArrowRight, Search } from "lucide-react";
import { MOCK_EVENTS, MockEvent } from "@/lib/mock-data";
import {
  toBengaliNumber,
  toEnglishNumber,
  localizeEventTitle,
  localizeDateText,
  localizeEventDescription,
  localizeVenue,
} from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";

export default function EventsPage() {
  const { lang, t, formatNum } = useLanguage();
  const [events, setEvents] = useState<MockEvent[]>(MOCK_EVENTS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function loadEvents() {
      try {
        const res = await fetch("/api/events", { cache: "no-store" });
        const data = await res.json();
        if (isMounted && data.success && Array.isArray(data.events)) {
          setEvents(data.events);
        }
      } catch (err) {
        console.warn("EventsPage API fetch fallback:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadEvents();
    return () => {
      isMounted = false;
    };
  }, []);

  const upcomingEvents = events.filter((e) => e.isUpcoming);
  const completedEvents = events.filter((e) => e.isCompleted);

  const getEventCategory = (cat: string) => {
    if (cat === "ইমাম প্রশিক্ষণ") return t("ইমাম প্রশিক্ষণ", "Imam Training");
    if (cat === "মাদ্রাসা পরিচালনা") return t("মাদ্রাসা পরিচালনা", "Madrasa Management");
    if (cat === "ত্রাণ ও পুনর্বাসন") return t("ত্রাণ ও পুনর্বাসন", "Relief & Rehabilitation");
    return cat;
  };

  const getSeatStats = (capacity: number, slug: string) => {
    const filled =
      slug.includes("batch-4") || slug.includes("batch-5")
        ? Math.min(capacity, 118)
        : slug.includes("madrasa")
        ? Math.min(capacity, 145)
        : Math.round(capacity * 0.75);
    const remaining = Math.max(0, capacity - filled);
    const percent = Math.min(100, Math.round((filled / capacity) * 100));
    return { filled, remaining, percent };
  };

  return (
    <div className="py-12 sm:py-16 bg-gray-50 min-h-screen">
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300 text-xs px-3 py-1">
            {t("আস-সুন্নাহ প্রশিক্ষণ ও কর্মশালা", "As-Sunnah Trainings & Workshops")}
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            {t("সকল ইভেন্ট ও সম্মেলন", "All Events & Conferences")}
          </h1>
          <p className="text-base text-gray-600">
            {t(
              "আস-সুন্নাহ মিলনায়তনে আয়োজিত আসন্ন প্রশিক্ষণসমূহে আবেদন করুন অথবা পূর্ববর্তী সমাপ্ত ইভেন্টসমূহের প্রতিবেদন দেখুন।",
              "Apply for upcoming residential training sessions or explore reports and photos from previous completed events."
            )}
          </p>
          <div className="pt-2">
            <Link href="/events/check-status">
              <Button
                variant="outline"
                size="sm"
                className="border-2 border-emerald-600 text-emerald-800 bg-white hover:bg-emerald-700 hover:border-emerald-700 hover:text-white transition-all duration-200 text-xs gap-1.5 font-bold rounded-xl cursor-pointer shadow-2xs"
              >
                <Search className="h-3.5 w-3.5" />
                {t("আপনার আবেদনের বর্তমান অবস্থা দেখুন", "Check Your Application Status")}
              </Button>
            </Link>
          </div>
        </div>

        {/* Tabs: Upcoming vs Completed */}
        <Tabs defaultValue="upcoming" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="bg-white border border-gray-200 p-1 rounded-xl shadow-sm">
              <TabsTrigger
                value="upcoming"
                className="text-sm px-6 py-2.5 font-bold data-[state=active]:bg-emerald-700 data-[state=active]:text-white"
              >
                {t("আসন্ন ইভেন্ট", "Upcoming Events")} (
                {lang === "en" ? upcomingEvents.length : toBengaliNumber(upcomingEvents.length)})
              </TabsTrigger>
              <TabsTrigger
                value="completed"
                className="text-sm px-6 py-2.5 font-bold data-[state=active]:bg-emerald-700 data-[state=active]:text-white"
              >
                {t("পূর্ববর্তী ইভেন্ট", "Past Events")} (
                {lang === "en" ? completedEvents.length : toBengaliNumber(completedEvents.length)})
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Upcoming Tab */}
          <TabsContent value="upcoming" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {upcomingEvents.map((evt) => {
                const stats = getSeatStats(evt.seatCapacity, evt.slug);
                return (
                  <Card
                    key={evt.id}
                    className="overflow-hidden border border-emerald-200 hover:border-emerald-600 hover:shadow-lg transition-colors bg-[#f0fdf4] flex flex-col justify-between rounded-2xl h-full"
                  >
                    <div className="flex-1 flex flex-col">
                      <div className="relative aspect-video overflow-hidden bg-emerald-950">
                        <img
                          src={evt.bannerImage}
                          alt={evt.title}
                          className="w-full h-full object-cover object-top"
                        />
                        <Badge className="absolute top-4 left-4 bg-emerald-700 text-white font-bold text-xs">
                          {getEventCategory(evt.category)}
                        </Badge>
                        <span className="absolute bottom-3 right-3 text-xs bg-black/75 backdrop-blur text-white px-2.5 py-1 rounded-md font-medium">
                          {t("ডেডলাইন:", "Deadline:")} {formatNum(evt.applicationEnd)}
                        </span>
                      </div>

                      <CardContent className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-3">
                          <h2 className="text-xl font-bold text-gray-900 leading-snug min-h-[3.25rem] flex items-center">
                            {localizeEventTitle(evt.title, lang)}
                          </h2>
                          <p className="text-sm text-gray-700 min-h-[4rem] line-clamp-3 leading-relaxed">
                            {localizeEventDescription(evt.description, lang)}
                          </p>

                          <div className="space-y-2 pt-2 border-t border-emerald-200/60 text-xs text-gray-700">
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-emerald-700 shrink-0" />
                              <span>
                                {t("তারিখ:", "Date:")} {formatNum(evt.eventStartDate)} —{" "}
                                {formatNum(evt.eventEndDate)}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 min-h-[1.25rem]">
                              <MapPin className="h-4 w-4 text-emerald-700 shrink-0" />
                              <span className="line-clamp-1">
                                {lang === "en" ? `Venue: ${localizeVenue(evt.venue, lang)}` : `স্থান: ${evt.venue}`}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Seat Capacity with Interactive Progress Bar */}
                        <div className="space-y-1.5 pt-3 border-t border-emerald-200/60">
                          <div className="flex items-center justify-between text-xs">
                            <span className="flex items-center gap-1.5 text-gray-800 font-medium">
                              <Users className="h-4 w-4 text-emerald-700 shrink-0" />
                              {t("মোট আসন:", "Total Seats:")}{" "}
                              <strong className="text-gray-900">
                                {lang === "en"
                                  ? evt.seatCapacity
                                  : toBengaliNumber(evt.seatCapacity)}
                              </strong>{" "}
                              {t("জন", "persons")}
                            </span>
                            <span className="text-emerald-900 font-semibold bg-emerald-100/70 px-2.5 py-0.5 rounded border border-emerald-200 text-[11px]">
                              {t("বাকি আছে:", "Remaining:")}{" "}
                              <strong>
                                {lang === "en"
                                  ? stats.remaining
                                  : toBengaliNumber(stats.remaining)}
                              </strong>{" "}
                              {t("টি আসন", "seats")}
                            </span>
                          </div>
                          <div className="w-full bg-emerald-100/70 border border-emerald-200 h-2 rounded-full overflow-hidden">
                            <div
                              className="bg-emerald-700 h-full rounded-full transition-all duration-500"
                              style={{ width: `${stats.percent}%` }}
                            />
                          </div>
                        </div>
                      </CardContent>
                    </div>

                    <div className="p-6 pt-0">
                      <Link href={"/events/" + evt.slug} className="block w-full">
                        <Button className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold gap-2 h-11 rounded-xl shadow-xs">
                          {t("শর্তাবলী ও সরাসরি আবেদন", "Requirements & Apply Now")}
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Completed Archive Tab */}
          <TabsContent value="completed" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {completedEvents.map((evt) => (
                <Card key={evt.id} className="overflow-hidden border border-emerald-200 bg-[#f0fdf4] rounded-2xl shadow-xs">
                  <div className="relative aspect-video overflow-hidden bg-gray-100">
                    <img
                      src={evt.bannerImage}
                      alt={evt.title}
                      className="w-full h-full object-cover object-top"
                    />
                    <Badge
                      variant="secondary"
                      className="absolute top-4 left-4 bg-gray-900/80 text-white font-bold text-xs"
                    >
                      {t("সম্পন্ন হয়েছে", "Completed")}
                    </Badge>
                  </div>
                  <CardContent className="p-6 space-y-3">
                    <div className="text-xs text-gray-500 flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-emerald-600" />
                      <span>
                        {formatNum(evt.eventStartDate)} — {formatNum(evt.eventEndDate)}
                      </span>
                      <span>•</span>
                      <span>
                        {t("অংশগ্রহণকারী:", "Participants:")}{" "}
                        {lang === "en"
                          ? evt.participantCount || 120
                          : toBengaliNumber(evt.participantCount || 120)}{" "}
                        {t("জন", "people")}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {localizeEventTitle(evt.title, lang)}
                    </h3>
                    <p className="text-sm text-gray-700">{localizeEventDescription(evt.description, lang)}</p>
                    <div className="pt-2">
                      <Link href={"/events/" + evt.slug}>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-2 border-emerald-600 text-emerald-800 bg-white hover:bg-emerald-700 hover:border-emerald-700 hover:text-white transition-all duration-200 font-bold rounded-xl cursor-pointer shadow-2xs"
                        >
                          {t("ফটো অ্যালবাম ও বিস্তারিত রেকর্ড", "Photo Album & Full Records")}
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
