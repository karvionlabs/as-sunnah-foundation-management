"use client";

import { useState, useEffect, useCallback } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  ImageIcon,
  Video,
  Play,
  X,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { localizeGalleryTag, localizeGalleryTitle } from "@/lib/utils";

export default function GalleryPage() {
  const { lang, t } = useLanguage();
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [theaterVideo, setTheaterVideo] = useState<{
    id: string;
    title: string;
    duration: string;
    tag: string;
    youtubeId: string;
  } | null>(null);

  // Category filter state for Photos
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Lightbox state for Photos
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const [dbPhotos, setDbPhotos] = useState<any[]>([]);

  useEffect(() => {
    let isMounted = true;
    fetch("/api/public/cms", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (isMounted && data.success && Array.isArray(data.galleryPhotos) && data.galleryPhotos.length > 0) {
          setDbPhotos(data.galleryPhotos);
        }
      })
      .catch((err) => console.warn("Gallery CMS load fallback:", err));
    return () => {
      isMounted = false;
    };
  }, []);

  const categories = [
    { id: "all", label: { bn: "সকল", en: "All" } },
    { id: "imam-training", label: { bn: "ইমাম প্রশিক্ষণ", en: "Imam Training" } },
    { id: "field-activities", label: { bn: "মাঠপর্যায়ের কার্যক্রম", en: "Field Activities" } },
    { id: "tree-plantation", label: { bn: "বৃক্ষরোপণ", en: "Tree Plantation" } },
    { id: "halaqah", label: { bn: "হালাকা", en: "Halaqah" } },
  ];

  const photos = [
    {
      id: "p1",
      category: "imam-training",
      title: t("ইমাম প্রশিক্ষণ ব্যাচ ৩ — উদ্বোধনী অধিবেশন", "Imam Training Batch 3 — Inaugural Session"),
      image: "/images/imam-training-auditorium-session.webp",
      tag: t("আস-সুন্নাহ মিলনায়তন", "As-Sunnah Auditorium"),
      desc: t(
        "আস-সুন্নাহ মিলনায়তনে দেশব্যাপী নির্বাচিত ইমাম ও খতিবদের আবাসিক প্রশিক্ষণ অধিবেশন।",
        "Residential training session for selected imams and khatibs at As-Sunnah Auditorium."
      ),
      aspectRatio: "aspect-[16/10]",
    },
    {
      id: "p2",
      category: "field-activities",
      title: t("কুমিল্লায় জুমার পর মসজিদ পরিচ্ছন্নতা অভিযান", "Post-Jumuah Mosque Cleanliness Campaign in Cumilla"),
      image: "/images/mosque-cleanliness-campaign.webp",
      tag: t("মাঠপর্যায়ের কার্যক্রম", "Field Activity"),
      desc: t(
        "জুমার নামাজের পর ইমাম ও মুসল্লিদের যৌথ অংশগ্রহণে মসজিদ চত্বর পরিচ্ছন্নতা কর্মসূচি।",
        "Mosque premises cleanliness drive with active participation of imams and worshippers."
      ),
      aspectRatio: "aspect-[16/10]",
    },
    {
      id: "p3",
      category: "tree-plantation",
      title: t("রংপুরে ইমামদের উদ্যোগে চারা রোপণ কর্মসূচি", "Tree Plantation Initiative by Imams in Rangpur"),
      image: "/images/tree-plantation-campaign-shaikh-ahmadullah.webp",
      tag: t("বৃক্ষরোপণ", "Tree Plantation"),
      desc: t(
        "পরিবেশ সংরক্ষণ ও সামাজিক দায়বদ্ধতায় ইমামদের নেতৃত্বে ফলদ ও বনজ বৃক্ষরোপণ।",
        "Fruit and forest tree plantation led by Imams for environmental preservation."
      ),
      aspectRatio: "aspect-[16/10]",
    },
    {
      id: "p4",
      category: "imam-training",
      title: t("সারাদেশের প্রশিক্ষণপ্রাপ্ত ইমামদের সনদ বিতরণ", "Certificate Distribution to Trained Imams Nationwide"),
      image: "/images/certificate-distribution-shaikh-ahmadullah.webp",
      tag: t("সনদপত্র প্রদান", "Certification"),
      desc: t(
        "শায়খ আহমাদুল্লাহর উপস্থিতিতে সফলভাবে প্রশিক্ষণ সম্পন্নকারী ইমামদের সনদ ও সম্মাননা প্রদান।",
        "Conferment of certificates and honors to graduating imams in presence of Shaikh Ahmadullah."
      ),
      aspectRatio: "aspect-[16/10]",
    },
    {
      id: "p5",
      category: "imam-training",
      title: t("মাদরাসা পরিচালনা কর্মশালার গ্রুপ ডিসকাশন", "Group Discussion at Madrasa Governance Workshop"),
      image: "/images/madrasa-management-group-discussion.webp",
      tag: t("মাদরাসা সেমিনার", "Madrasa Seminar"),
      desc: t(
        "মাদরাসার আধুনিক প্রশাসন, পাঠ্যক্রম ও আর্থিক স্বচ্ছতা বিষয়ক দলগত পর্যালোচনা।",
        "Group review on modern madrasa administration, syllabus, and financial transparency."
      ),
      aspectRatio: "aspect-[16/10]",
    },
    {
      id: "p6",
      category: "halaqah",
      title: t("যুবকদের নিয়ে দাওয়াতুস সুন্নাহ হালাকা অধিবেশন", "Dawat-us-Sunnah Halaqah Session with Youth"),
      image: "/images/dawat-us-sunnah-halaqah-session.webp",
      tag: t("হালাকা", "Halaqah"),
      desc: t(
        "নৈতিক ও আত্মিক উৎকর্ষ সাধনে তরুণদের সঙ্গে উন্মুক্ত প্রশ্নোত্তর ও পরামর্শ হালাকা।",
        "Open Q&A and spiritual advisory halaqah with youth for moral and character development."
      ),
      aspectRatio: "aspect-[16/10]",
    },
  ];

  // Dynamic photos from database/CMS with fallback
  const activePhotoList = dbPhotos.length > 0 ? dbPhotos : photos;

  // Filtered photos based on selected category
  const filteredPhotos =
    selectedCategory === "all"
      ? activePhotoList
      : activePhotoList.filter((p) => p.category === selectedCategory);

  // Keyboard navigation for Lightbox
  const handleNextPhoto = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => ((prev! + 1) % filteredPhotos.length));
  }, [lightboxIndex, filteredPhotos.length]);

  const handlePrevPhoto = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => ((prev! - 1 + filteredPhotos.length) % filteredPhotos.length));
  }, [lightboxIndex, filteredPhotos.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") handleNextPhoto();
      if (e.key === "ArrowLeft") handlePrevPhoto();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, handleNextPhoto, handlePrevPhoto]);

  const videos = [
    {
      id: "vid_keynote",
      title: t(
        "শায়খ আহমাদুল্লাহর বক্তব্য: ইমামদের সামাজিক নেতৃত্ব ও নাগরিক দায়িত্ব",
        "Speech by Shaikh Ahmadullah: Imams Social Leadership & Civic Responsibility"
      ),
      duration: t("১২ মিনিট", "12 min"),
      thumbnail: "/images/mosque-social-role-seminar.webp",
      tag: t("মূল অধিবেশন", "Keynote Session"),
      youtubeId: "Vk3zW3sdkxM",
    },
    {
      id: "vid_batch3",
      title: t(
        "ইমাম প্রশিক্ষণ ব্যাচ ৩ — প্রামাণ্য ভিডিও ও অংশগ্রহণকারীদের অনুভূতি",
        "Imam Training Batch 3 — Documentary Video & Participant Feedback"
      ),
      duration: t("০৮ মিনিট", "08 min"),
      thumbnail: "/images/certificate-distribution-shaikh-ahmadullah.webp",
      tag: t("ডকুমেন্টারি", "Documentary"),
      youtubeId: "JF68vxlRJsg",
    },
    {
      id: "vid_cleanliness",
      title: t(
        "মাঠপর্যায়ে মসজিদভিত্তিক পরিচ্ছন্নতা কার্যক্রমের ভিডিও সারসংক্ষেপ",
        "Video Summary of Field-level Mosque-based Cleanliness Drives"
      ),
      duration: t("০৫ মিনিট", "05 min"),
      thumbnail: "/images/mosque-cleanliness-campaign.webp",
      tag: t("ফিল্ড ভিডিও", "Field Video"),
      youtubeId: "7gwmW1Djkz0",
    },
  ];

  const currentPhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <div className="py-14 bg-stone-50 min-h-screen font-bangla">
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 space-y-10">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <Badge className="bg-emerald-100 text-emerald-900 border-emerald-300 text-xs px-3.5 py-1 font-semibold">
            {t("স্মৃতি ও প্রামাণ্য চিত্র", "Memories & Documentaries")}
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            {t("ইভেন্ট ও মাঠপর্যায়ের ফটো ও ভিডিও গ্যালারি", "Events & Field Activity Photo & Video Gallery")}
          </h1>
          <p className="text-xs sm:text-sm text-stone-600">
            {t(
              "আস-সুন্নাহ অডিটোরিয়ামের প্রশিক্ষণ ও সারা দেশের ইমামদের সমাজসেবার স্থিরচিত্র ও ভিডিও ক্লিপ",
              "Still photographs and video clips of As-Sunnah Auditorium trainings and nationwide social welfare initiatives by Imams"
            )}
          </p>
        </div>

        <Tabs defaultValue="photos" className="w-full">
          <div className="flex justify-center mb-6">
            <TabsList className="bg-white border border-stone-200 p-1 rounded-xl shadow-sm">
              <TabsTrigger
                value="photos"
                className="text-xs sm:text-sm px-6 py-2 font-bold data-[state=active]:bg-emerald-800 data-[state=active]:text-white flex items-center gap-2"
              >
                <ImageIcon className="h-4 w-4" />
                {t("ফটো গ্যালারি", "Photo Gallery")}
              </TabsTrigger>
              <TabsTrigger
                value="videos"
                className="text-xs sm:text-sm px-6 py-2 font-bold data-[state=active]:bg-emerald-800 data-[state=active]:text-white flex items-center gap-2"
              >
                <Video className="h-4 w-4" />
                {t("ভিডিও গ্যালারি", "Video Gallery")}
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Photo Tab */}
          <TabsContent value="photos" className="space-y-6">
            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 pb-2">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setLightboxIndex(null);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-emerald-800 text-white shadow-sm"
                        : "bg-white text-stone-700 border border-stone-200 hover:border-emerald-600 hover:text-emerald-900"
                    }`}
                  >
                    {t(cat.label.bn, cat.label.en)}
                  </button>
                );
              })}
            </div>

            {/* Photos Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {filteredPhotos.map((item, idx) => (
                <Card
                  key={item.id}
                  onClick={() => setLightboxIndex(idx)}
                  className="overflow-hidden border border-stone-200 bg-white group shadow-sm rounded-2xl cursor-pointer hover:shadow-md transition-all hover:border-emerald-300"
                >
                  <div className="aspect-[16/10] relative overflow-hidden bg-stone-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 text-[11px] bg-black/75 backdrop-blur text-white px-2.5 py-0.5 rounded font-medium shadow">
                      {localizeGalleryTag(item.tag, lang)}
                    </span>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <span className="bg-emerald-800/90 text-white p-2.5 rounded-full shadow-lg transform group-hover:scale-110 transition-transform">
                        <ZoomIn className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-xs sm:text-sm font-bold text-gray-900 leading-snug group-hover:text-emerald-900 transition-colors">
                      {localizeGalleryTitle(item.title, lang)}
                    </h3>
                  </div>
                </Card>
              ))}
            </div>

            {filteredPhotos.length === 0 && (
              <div className="text-center py-12 text-stone-500 text-sm">
                {t("এই ক্যাটাগরিতে কোনো ছবি পাওয়া যায়নি।", "No photos found in this category.")}
              </div>
            )}
          </TabsContent>

          {/* Video Tab */}
          <TabsContent value="videos">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {videos.map((vid) => {
                const isPlaying = activeVideoId === vid.id;

                return (
                  <Card
                    key={vid.id}
                    className="overflow-hidden border border-stone-200 bg-white group shadow-sm rounded-2xl flex flex-col transition-all hover:shadow-md"
                  >
                    {isPlaying ? (
                      /* Inline YouTube Player inside card */
                      <div className="h-56 relative overflow-hidden bg-black flex items-center justify-center">
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${vid.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                          title={vid.title}
                          className="w-full h-full border-0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveVideoId(null);
                          }}
                          className="absolute top-2 right-2 bg-black/80 hover:bg-red-600 text-white text-[11px] px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md transition-colors z-20 cursor-pointer"
                          title={t("ভিডিও বন্ধ করুন", "Close Player")}
                        >
                          <X className="h-3 w-3" />
                          <span>{t("বন্ধ করুন", "Close")}</span>
                        </button>
                      </div>
                    ) : (
                      /* Video Thumbnail with Instant Play Trigger */
                      <div
                        onClick={() => setActiveVideoId(vid.id)}
                        className="h-56 relative overflow-hidden bg-stone-900 flex items-center justify-center cursor-pointer group/thumb"
                        title={t("ভিডিওটি এই পেইজেই সরাসরি চালাতে ক্লিক করুন", "Click to watch video directly on this page")}
                      >
                        <img
                          src={vid.thumbnail}
                          alt={vid.title}
                          className="w-full h-full object-cover opacity-85 group-hover/thumb:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/40 group-hover/thumb:bg-black/25 transition-colors flex items-center justify-center">
                          <div className="h-14 w-14 rounded-full bg-emerald-700/90 text-white flex items-center justify-center shadow-2xl group-hover/thumb:scale-110 group-hover/thumb:bg-emerald-600 transition-all">
                            <Play className="h-6 w-6 fill-white ml-0.5" />
                          </div>
                        </div>
                        <span className="absolute bottom-3 right-3 text-[10px] bg-black/85 font-mono text-white px-2 py-0.5 rounded shadow">
                          {vid.duration}
                        </span>
                        <span className="absolute top-3 left-3 text-[10px] bg-emerald-800 text-white px-2.5 py-0.5 rounded font-medium shadow">
                          {vid.tag}
                        </span>
                        <span className="absolute bottom-3 left-3 text-[10px] bg-emerald-700 text-white px-2 py-0.5 rounded font-medium flex items-center gap-1 shadow">
                          <Play className="h-2.5 w-2.5 fill-white" />
                          {t("এখানেই দেখুন", "Watch Here")}
                        </span>
                      </div>
                    )}

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <h3 className="text-xs sm:text-sm font-bold text-gray-900 leading-snug">
                        {vid.title}
                      </h3>

                      <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between text-xs">
                        {isPlaying ? (
                          <span className="text-emerald-700 font-semibold flex items-center gap-1.5 animate-pulse">
                            <span className="h-2 w-2 rounded-full bg-emerald-600"></span>
                            {t("ভিডিও চলছে", "Playing Now")}
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setActiveVideoId(vid.id)}
                            className="text-emerald-700 hover:text-emerald-800 font-semibold flex items-center gap-1.5 hover:underline cursor-pointer"
                          >
                            <Play className="h-3.5 w-3.5 fill-emerald-700" />
                            {t("ভিডিও চালু করুন", "Play Video")}
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => setTheaterVideo(vid)}
                          className="text-stone-500 hover:text-stone-800 font-medium flex items-center gap-1 hover:underline cursor-pointer"
                          title={t("বড় স্ক্রিনে দেখতে ক্লিক করুন", "Watch in full theater screen")}
                        >
                          <Maximize2 className="h-3 w-3" />
                          <span>{t("বড় স্ক্রিন", "Theater")}</span>
                        </button>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>

        {/* Fullscreen Photo Lightbox Modal */}
        <Dialog open={lightboxIndex !== null} onOpenChange={(open) => !open && setLightboxIndex(null)}>
          <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black/95 border-stone-800 text-white sm:rounded-2xl">
            <DialogTitle className="sr-only">
              {currentPhoto ? currentPhoto.title : "Photo Viewer"}
            </DialogTitle>
            {currentPhoto && (
              <div className="relative flex flex-col max-h-[90vh]">
                {/* Header Bar */}
                <div className="p-3 sm:p-4 bg-stone-900/90 border-b border-stone-800 flex items-center justify-between text-xs text-stone-300 z-10">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-emerald-800 text-white rounded font-medium">
                      {localizeGalleryTag(currentPhoto.tag, lang)}
                    </span>
                    <span className="text-stone-400">
                      {lang === "en"
                        ? `${lightboxIndex! + 1} / ${filteredPhotos.length}`
                        : `${lightboxIndex! + 1} / ${filteredPhotos.length}`}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    className="p-1.5 rounded-lg hover:bg-stone-800 text-stone-300 hover:text-white transition-colors cursor-pointer"
                    title={t("বন্ধ করুন (Esc)", "Close (Esc)")}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Main Image with Navigation Buttons */}
                <div className="relative flex-1 bg-black flex items-center justify-center min-h-[350px] sm:min-h-[460px] overflow-hidden">
                  <img
                    src={currentPhoto.image}
                    alt={currentPhoto.title}
                    className="max-h-[65vh] w-auto max-w-full object-contain select-none"
                  />

                  {/* Previous Button */}
                  {filteredPhotos.length > 1 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePrevPhoto();
                      }}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-black/60 hover:bg-emerald-800 text-white transition-all cursor-pointer shadow-lg hover:scale-110"
                      title={t("পূর্ববর্তী ছবি (Left Arrow)", "Previous Photo (Left Arrow)")}
                    >
                      <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
                    </button>
                  )}

                  {/* Next Button */}
                  {filteredPhotos.length > 1 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleNextPhoto();
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-black/60 hover:bg-emerald-800 text-white transition-all cursor-pointer shadow-lg hover:scale-110"
                      title={t("পরবর্তী ছবি (Right Arrow)", "Next Photo (Right Arrow)")}
                    >
                      <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
                    </button>
                  )}
                </div>

                {/* Footer Caption */}
                <div className="p-4 bg-stone-900 border-t border-stone-800">
                  <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                    {localizeGalleryTitle(currentPhoto.title, lang)}
                  </h3>
                  {currentPhoto.desc && (
                    <p className="text-xs text-stone-300 mt-1 leading-relaxed">
                      {currentPhoto.desc}
                    </p>
                  )}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Theater Lightbox Modal for Large Screen Playback */}
        <Dialog open={!!theaterVideo} onOpenChange={(open) => !open && setTheaterVideo(null)}>
          <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black border-stone-800 text-white sm:rounded-2xl">
            <DialogTitle className="sr-only">
              {theaterVideo ? theaterVideo.title : "Video Player"}
            </DialogTitle>
            {theaterVideo && (
              <div className="flex flex-col">
                <div className="aspect-video w-full bg-black">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${theaterVideo.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                    title={theaterVideo.title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <div className="p-4 bg-stone-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                      {theaterVideo.title}
                    </h3>
                    <p className="text-xs text-stone-400 mt-0.5">
                      {theaterVideo.tag} • {theaterVideo.duration} • আস-সুন্নাহ ফাউন্ডেশন
                    </p>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
