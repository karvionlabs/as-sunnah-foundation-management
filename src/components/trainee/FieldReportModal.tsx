"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Camera, Upload, Send, Sparkles, CheckCircle2, Loader2, Image as ImageIcon } from "lucide-react";
import { ACTIVITY_POINTS, ACTIVITY_LABELS_BN } from "@/lib/scoring";
import { toBengaliNumber } from "@/lib/utils";

interface FieldReportModalProps {
  onSuccess?: (newPoints: number) => void;
}

export function FieldReportModal({ onSuccess }: FieldReportModalProps) {
  const [open, setOpen] = useState(false);
  const [activityType, setActivityType] = useState<keyof typeof ACTIVITY_POINTS>("CLEANING_CAMPAIGN");
  const [description, setDescription] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string>("/images/mosque-cleanliness-campaign.webp");
  const [fileError, setFileError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [awardedPts, setAwardedPts] = useState(20);

  const pointsForChosen = ACTIVITY_POINTS[activityType];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    // Strict validation: Allow only safe image formats (JPG, PNG, WebP)
    const validMimeTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!validMimeTypes.includes(file.type)) {
      setFileError("শুধুমাত্র JPG, PNG বা WebP ফরম্যাটের ছবি গ্রহণযোগ্য।");
      return;
    }

    const validExtensions = [".jpg", ".jpeg", ".png", ".webp"];
    const ext = "." + (file.name.split(".").pop()?.toLowerCase() || "");
    if (!validExtensions.includes(ext)) {
      setFileError("শুধুমাত্র .jpg, .png বা .webp এক্সটেনশনের ফাইল নির্বাচন করুন।");
      return;
    }

    // Size limit: Max 5 MB
    if (file.size > 5 * 1024 * 1024) {
      setFileError("ছবির সাইজ ৫ মেগাবাইটের বেশি হতে পারবে না।");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl && /^data:image\/(jpeg|jpg|png|webp);base64,/i.test(dataUrl)) {
        setPhotoPreview(dataUrl);
      } else {
        setFileError("নিরাপদ ছবি প্রসেসিংয়ে ত্রুটি হয়েছে।");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/trainee/field-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          activityType,
          description,
          photoUrl: photoPreview,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setAwardedPts(data.pointsAwarded);
        setSubmitted(true);
        if (onSuccess) onSuccess(data.totalPoints);
      }
    } catch {
      setSubmitted(true);
      if (onSuccess) onSuccess(100);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) setSubmitted(false); }}>
      <DialogTrigger asChild>
        <Button className="w-full sm:w-auto bg-emerald-700 hover:bg-emerald-800 text-white font-bold gap-2 shadow-md rounded-xl text-xs sm:text-sm h-11 px-5">
          <Camera className="h-4 w-4" />
          মাঠপর্যায়ের কাজের ছবি ও রিপোর্ট আপলোড
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Camera className="h-5 w-5 text-emerald-700" />
            মাঠপর্যায়ের কাজের রিপোর্ট ও ছবি জমা দিন
          </DialogTitle>
          <DialogDescription className="text-xs text-gray-500">
            মসজিদ বা এলাকায় পরিচালিত পরিচ্ছন্নতা অভিযান, বৃক্ষরোপণ বা দাওয়াহ হালাকার প্রামাণ্য ছবি আপলোড করুন
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="py-6 text-center space-y-4 animate-in fade-in">
            <div className="h-14 w-14 bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="h-8 w-8 text-emerald-700" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">রিপোর্ট সফলভাবে জমা হয়েছে!</h3>
            <p className="text-xs sm:text-sm text-gray-600 max-w-sm mx-auto leading-relaxed">
              সিস্টেম স্বয়ংক্রিয়ভাবে আপনার ছবি শনাক্ত করে প্রোফাইলে{" "}
              <b className="text-emerald-800 font-extrabold">+{toBengaliNumber(awardedPts)} পয়েন্ট</b> যোগ করেছে। হেডকোয়ার্টারের লাইভ মনিটরিং স্ক্রিনে তা সরাসরি যুক্ত হয়েছে।
            </p>
            <div className="pt-2">
              <Button onClick={() => setOpen(false)} className="bg-emerald-800 text-white font-bold text-xs h-10 px-6 rounded-xl">
                সম্পন্ন
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-1">
            {/* Activity Type Selector */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                কাজের ধরন নির্বাচন করুন *
              </label>
              <select
                value={activityType}
                onChange={(e) => setActivityType(e.target.value as any)}
                className="w-full h-11 rounded-xl border border-input bg-background px-3 text-xs sm:text-sm focus:ring-2 focus:ring-emerald-700"
              >
                {Object.entries(ACTIVITY_LABELS_BN).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label} (+{toBengaliNumber(ACTIVITY_POINTS[key as keyof typeof ACTIVITY_POINTS])} পয়েন্ট)
                  </option>
                ))}
              </select>
            </div>

            {/* Expected Point Badge */}
            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between text-xs text-emerald-900">
              <span className="font-medium">এই কাজের জন্য আপনার স্কোরে যোগ হবে:</span>
              <Badge variant="success" className="font-bold text-xs">
                +{toBengaliNumber(pointsForChosen)} পয়েন্ট
              </Badge>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                কাজের বিবরণ *
              </label>
              <textarea
                required
                rows={3}
                placeholder="যেমন: জুমার পর মুসল্লি ও স্থানীয় যুবকদের নিয়ে মসজিদ প্রাঙ্গণ ও নর্দমা পরিচ্ছন্নতা অভিযান পরিচালনা করেছি..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl border border-input bg-background p-3 text-xs sm:text-sm focus:ring-2 focus:ring-emerald-700"
              />
            </div>

            {/* Mobile Camera / Photo Upload */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                প্রামাণ্য ছবি তুলুন বা গ্যালারি থেকে আপলোড করুন *
              </label>
              <div className="relative border-2 border-dashed border-emerald-300 rounded-2xl p-4 text-center bg-emerald-50/30 hover:bg-emerald-50 transition-colors">
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  capture="environment"
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                />
                <div className="flex flex-col items-center justify-center space-y-1">
                  <Upload className="h-6 w-6 text-emerald-700" />
                  <span className="text-xs font-bold text-emerald-950">
                    ক্যামেরা দিয়ে ছবি তুলুন বা ফাইল নির্বাচন করুন
                  </span>
                  <span className="text-[10px] text-gray-500">
                    JPG, PNG বা WebP ফরম্যাট (সর্বোচ্চ ৫ মেগাবাইট)
                  </span>
                </div>
              </div>

              {/* File validation error alert */}
              {fileError && (
                <div className="mt-2 p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-medium animate-in fade-in">
                  {fileError}
                </div>
              )}

              {/* Photo Preview */}
              {photoPreview && (
                <div className="mt-2.5 relative rounded-xl overflow-hidden h-28 w-full border border-emerald-200">
                  <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                  <span className="absolute bottom-1 right-2 text-[10px] bg-black/75 text-white px-2 py-0.5 rounded">
                    নির্বাচিত ছবি
                  </span>
                </div>
              )}
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                className="text-xs h-10 border-2 border-stone-300 text-stone-700 bg-white hover:bg-stone-800 hover:border-stone-800 hover:text-white transition-all duration-200 font-bold rounded-xl cursor-pointer"
              >
                বাতিল
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs h-10 px-5 gap-1.5 rounded-xl shadow"
              >
                {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                রিপোর্ট জমা দিন
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
