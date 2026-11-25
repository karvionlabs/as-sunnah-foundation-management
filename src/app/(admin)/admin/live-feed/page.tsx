"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Tv,
  ArrowLeft,
  MapPin,
  Flame,
  CheckCircle2,
  Clock,
  Sparkles,
  Maximize2,
  Minimize2,
  ThumbsUp,
  MessageCircle,
  Share2,
  XCircle,
  AlertTriangle,
  LayoutList,
  Grid,
  Filter,
  Eye,
  Check,
  Ban,
} from "lucide-react";
import { toBengaliNumber } from "@/lib/utils";

interface FeedPost {
  id: string;
  imamName: string;
  district: string;
  mosqueName: string;
  activityType: string;
  points: number;
  description: string;
  photoUrl: string;
  timestamp: string;
  status: "APPROVED" | "PENDING" | "REJECTED";
  rejectionReason?: string;
  likes: number;
}

export default function LiveFeedMonitoringPage() {
  const [feed, setFeed] = useState<FeedPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"FEED" | "HQ_SCREEN">("FEED");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [pulse, setPulse] = useState(false);

  // Rejection modal state
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const fetchFeed = async () => {
    try {
      const res = await fetch("/api/admin/feed");
      const data = await res.json();
      if (data.success && data.feed) {
        setFeed(data.feed);
      }
    } catch (err) {
      console.error("Feed fetch failed", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeed();
    const interval = setInterval(() => {
      setPulse(true);
      setTimeout(() => setPulse(false), 800);
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleApprove = async (id: string) => {
    try {
      const res = await fetch("/api/admin/feed", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action: "APPROVE" }),
      });
      const data = await res.json();
      if (data.success) {
        setFeed(data.feed);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleOpenReject = (id: string) => {
    setSelectedPostId(id);
    setRejectReason("কাজের ছবিটি নির্দেশিকা অনুযায়ী স্পষ্ট নয় বা অন্য বিষয়ের ছবি");
    setRejectModalOpen(true);
  };

  const handleConfirmReject = async () => {
    if (!selectedPostId) return;
    try {
      const res = await fetch("/api/admin/feed", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: selectedPostId, action: "REJECT", reason: rejectReason }),
      });
      const data = await res.json();
      if (data.success) {
        setFeed(data.feed);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setRejectModalOpen(false);
      setSelectedPostId(null);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
        setIsFullscreen(false);
      }
    }
  };

  return (
    <div className={`min-h-screen bg-gray-100 ${isFullscreen ? "fixed inset-0 z-50 overflow-y-auto bg-gray-950 text-white p-6" : "space-y-6 pb-16"}`}>
      {/* Top Controller Header */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-8 py-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link href="/admin">
            <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-900 text-xs gap-1">
              <ArrowLeft className="h-4 w-4" />
              ড্যাশবোর্ড
            </Button>
          </Link>
          <div className="h-4 w-[1px] bg-gray-300" />
          <div className="flex items-center gap-2">
            <span className={`h-3 w-3 rounded-full bg-emerald-600 ${pulse ? "scale-125 bg-red-500" : "animate-pulse"}`} />
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
              সারাদেশের ইমামদের লাইভ কাজের ফিড
            </h1>
          </div>
        </div>

        {/* View Switcher & Fullscreen Button */}
        <div className="flex items-center gap-2">
          <div className="bg-gray-100 p-1 rounded-xl flex items-center border border-gray-200">
            <button
              onClick={() => setViewMode("FEED")}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition ${
                viewMode === "FEED" ? "bg-white text-emerald-800 shadow-xs" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <LayoutList className="h-3.5 w-3.5" />
              ফেসবুক স্টাইল সোশ্যাল ফিড
            </button>
            <button
              onClick={() => setViewMode("HQ_SCREEN")}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition ${
                viewMode === "HQ_SCREEN" ? "bg-emerald-800 text-white shadow-xs" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <Grid className="h-3.5 w-3.5" />
              HQ বিগ-স্ক্রিন গ্রিড
            </button>
          </div>

          <Button
            onClick={toggleFullscreen}
            variant="outline"
            size="sm"
            className="border-gray-300 text-gray-700 hover:text-gray-900 text-xs gap-1.5"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            {isFullscreen ? "ফুলস্ক্রিন বন্ধ" : "ফুলস্ক্রিন"}
          </Button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {viewMode === "FEED" ? (
          /* ========================================================
             1. Facebook-Style Newsfeed Mode (ফেসবুক সোশ্যাল ফিড)
             ======================================================== */
          <div className="max-w-2xl mx-auto space-y-6">
            {/* Feed Status Summary */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center justify-between text-xs text-emerald-900 shadow-xs">
              <span className="font-semibold flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-emerald-700" />
                স্বয়ংক্রিয় পয়েন্ট নির্ধারণ ইঞ্জিন সক্রিয় (খুতবা ৫, পরিচ্ছন্নতা ২০, বৃক্ষরোপণ ২০)
              </span>
              <Badge className="bg-emerald-700 text-white text-[10px]">
                {toBengaliNumber(feed.length)} টি পোস্ট লাইভ
              </Badge>
            </div>

            {feed.map((post) => (
              <Card
                key={post.id}
                className="bg-white border border-gray-200 rounded-3xl shadow-sm overflow-hidden hover:shadow-md transition-all duration-200 transform-gpu"
              >
                {/* Post Header */}
                <div className="p-4 sm:p-5 flex items-start justify-between gap-3 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 rounded-full bg-emerald-800 text-white font-bold flex items-center justify-center text-sm shadow-sm ring-2 ring-emerald-100">
                      {post.imamName.charAt(post.imamName.indexOf(" ") + 1) || "ই"}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-bold text-gray-900 text-sm">{post.imamName}</h3>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 fill-emerald-100" />
                      </div>
                      <p className="text-xs text-gray-500 flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-emerald-700" />
                        {post.mosqueName} • {post.district}
                      </p>
                      <span className="text-[11px] text-gray-400 block pt-0.5">{post.timestamp}</span>
                    </div>
                  </div>

                  {/* Activity Badge with Points */}
                  <div className="text-right space-y-1">
                    <Badge
                      variant={post.status === "APPROVED" ? "success" : post.status === "REJECTED" ? "destructive" : "secondary"}
                      className="text-xs font-bold px-2.5 py-1"
                    >
                      {post.activityType} ({post.status === "APPROVED" ? `+${toBengaliNumber(post.points)}` : "০"} পয়েন্ট)
                    </Badge>
                    {post.status === "REJECTED" && (
                      <span className="text-[10px] text-red-600 block font-semibold">
                        বাতিলকৃত: {post.rejectionReason}
                      </span>
                    )}
                  </div>
                </div>

                {/* Post Body Description */}
                <div className="p-4 sm:p-5 pt-3 space-y-3">
                  <p className="text-sm text-gray-800 leading-relaxed">{post.description}</p>
                </div>

                {/* Post Attached High-Res Photo */}
                <div className="relative bg-gray-900 max-h-[460px] overflow-hidden group">
                  <img
                    src={post.photoUrl}
                    alt={post.activityType}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-102"
                  />
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-semibold flex items-center gap-1.5">
                    <Clock className="h-3 w-3 text-amber-400" />
                    মাঠপর্যায়ের প্রামাণ্য চিত্র
                  </div>
                </div>

                {/* Social Counter & Admin Action Bar */}
                <div className="p-4 bg-gray-50/70 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1 text-emerald-800 font-semibold">
                      <ThumbsUp className="h-3.5 w-3.5 fill-emerald-700" />
                      {toBengaliNumber(post.likes)} জন মাশাআল্লাহ বলেছেন
                    </span>
                  </div>

                  {/* Admin Quick Verification Buttons */}
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    {post.status !== "APPROVED" ? (
                      <Button
                        onClick={() => handleApprove(post.id)}
                        size="sm"
                        className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold gap-1.5 h-9 flex-1 sm:flex-initial"
                      >
                        <Check className="h-4 w-4" />
                        অনুমোদন ও পয়েন্ট বহাল (+{toBengaliNumber(post.points || 20)})
                      </Button>
                    ) : (
                      <Badge className="bg-emerald-100 text-emerald-900 border-emerald-300 text-xs py-1 px-3">
                        ✓ অনুমোদিত ও পয়েন্ট যুক্ত
                      </Badge>
                    )}

                    {post.status !== "REJECTED" && (
                      <Button
                        onClick={() => handleOpenReject(post.id)}
                        variant="outline"
                        size="sm"
                        className="border-2 border-red-300 text-red-700 bg-white hover:bg-red-700 hover:border-red-700 hover:text-white transition-all duration-200 text-xs font-bold gap-1.5 h-9"
                      >
                        <Ban className="h-3.5 w-3.5" />
                        অপ্রাসঙ্গিক ছবি বাতিল
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          /* ========================================================
             2. HQ Big-Screen Grid Mode (হেডকোয়ার্টার বিগ-স্ক্রিন মোড)
             ======================================================== */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {feed.map((post) => (
              <div
                key={post.id}
                className="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-xl text-white flex flex-col justify-between"
              >
                <div className="relative h-56 bg-black">
                  <img src={post.photoUrl} alt={post.activityType} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-emerald-700 text-white font-bold text-xs">
                      {post.activityType} (+{toBengaliNumber(post.points)})
                    </Badge>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 text-xs">
                    <h4 className="font-bold text-white text-sm drop-shadow">{post.imamName}</h4>
                    <p className="text-gray-300 text-[11px] drop-shadow">{post.mosqueName}, {post.district}</p>
                  </div>
                </div>

                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-gray-300 leading-relaxed line-clamp-3">{post.description}</p>

                  <div className="pt-3 border-t border-gray-800 flex items-center justify-between text-xs">
                    <span className="text-gray-400">{post.timestamp}</span>
                    {post.status === "APPROVED" ? (
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5" /> পয়েন্ট নিশ্চিত
                      </span>
                    ) : (
                      <Button
                        onClick={() => handleApprove(post.id)}
                        size="sm"
                        className="bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] h-7 px-3"
                      >
                        অনুমোদন দিন
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Reject Modal */}
      <Dialog open={rejectModalOpen} onOpenChange={setRejectModalOpen}>
        <DialogContent className="sm:max-w-md rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              অপ্রাসঙ্গিক ছবি বাতিল ও পয়েন্ট প্রত্যাহার
            </DialogTitle>
            <DialogDescription className="text-xs text-gray-500">
              ছবিটি বাতিল করলে প্রশিক্ষণার্থীর একাউন্ট থেকে সংশ্লিষ্ট কাজের অর্জিত পয়েন্ট বাদ দেওয়া হবে।
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 pt-2">
            <label className="text-xs font-semibold text-gray-700">বাতিলের কারণ উল্লেখ করুন:</label>
            <Input
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="যেমন: অস্পষ্ট ছবি বা কোনো প্রামাণ্য প্রমাণ নেই"
              className="text-xs h-10"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-4">
            <Button variant="outline" size="sm" onClick={() => setRejectModalOpen(false)} className="text-xs">
              ফিরে যান
            </Button>
            <Button
              onClick={handleConfirmReject}
              size="sm"
              className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold gap-1.5"
            >
              <Ban className="h-3.5 w-3.5" />
              ছবি বাতিল করুন
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
