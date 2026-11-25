"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShieldAlert, KeyRound, ArrowRight, Lock, Loader2 } from "lucide-react";

export function HiddenAdminTrigger() {
  const [open, setOpen] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Secret combo: Ctrl + Shift + A (or Cmd + Shift + A)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "a" || e.key === "A")) {
        e.preventDefault();
        setOpen(true);
        setErrorMessage(null);
      }
    };

    const handleCustomTrigger = () => {
      setOpen(true);
      setErrorMessage(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-admin-trigger", handleCustomTrigger);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-admin-trigger", handleCustomTrigger);
    };
  }, []);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setLoading(true);

    try {
      // Secure server-side validation & RBAC cookie issuance
      const res = await fetch("/api/auth/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode: passcode.trim() }),
      });

      const data = await res.json();
      if (data.success) {
        setOpen(false);
        setPasscode("");
        router.push("/admin");
        router.refresh();
      } else {
        setErrorMessage(data.error || "ভুল অ্যাডমিন পাসকোড!");
      }
    } catch {
      setErrorMessage("সার্ভারের সাথে যোগাযোগে ব্যর্থতা। পুনরায় চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md rounded-3xl border-2 border-emerald-800 bg-emerald-950 text-white shadow-2xl p-6 sm:p-8">
          <DialogHeader className="text-center space-y-3">
            <div className="h-16 w-16 mx-auto rounded-2xl bg-emerald-800/80 border border-emerald-600 text-amber-300 flex items-center justify-center shadow-inner">
              <Lock className="h-8 w-8 text-amber-300 animate-pulse" />
            </div>
            <div className="space-y-1">
              <Badge className="bg-emerald-800 text-amber-300 border-emerald-600 text-[11px] font-mono mx-auto">
                গোপন অ্যাডমিন গেটওয়ে (Ctrl + Shift + A)
              </Badge>
              <DialogTitle className="text-xl font-bold text-white">
                আস-সুন্নাহ কেন্দ্রীয় অ্যাডমিন কন্ট্রোল
              </DialogTitle>
              <DialogDescription className="text-xs text-emerald-200/80">
                অননুমোদিত প্রবেশ নিষিদ্ধ। কেন্দ্রীয় নিরাপত্তা পাসকোড প্রবেশ করান।
              </DialogDescription>
            </div>
          </DialogHeader>

          <form onSubmit={handleUnlock} className="space-y-4 pt-4">
            <div className="space-y-2">
              <div className="relative">
                <Input
                  type="password"
                  placeholder="অ্যাডমিন পাসকোড লিখুন (যেমন: sunnah2026)"
                  value={passcode}
                  onChange={(e) => {
                    setPasscode(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  className="bg-emerald-900/60 border-emerald-700 text-white placeholder:text-emerald-400/60 h-12 text-sm pr-10 focus:ring-amber-400 focus:border-amber-400"
                  autoFocus
                />
                <KeyRound className="h-5 w-5 text-emerald-400 absolute right-3 top-3.5" />
              </div>
              {errorMessage && (
                <p className="text-xs text-rose-300 font-semibold flex items-center gap-1.5 animate-bounce">
                  <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                  {errorMessage}
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-amber-500 hover:bg-amber-600 text-emerald-950 font-bold h-11 text-sm gap-2 shadow-lg cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  নিরাপত্তা যাচাই হচ্ছে...
                </>
              ) : (
                <>
                  প্রবেশ করুন
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
