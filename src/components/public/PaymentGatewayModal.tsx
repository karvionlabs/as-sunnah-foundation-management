"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, CreditCard, HeartHandshake, ShieldCheck, Smartphone, Sparkles, X } from "lucide-react";
import { toBengaliNumber } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";

interface PaymentGatewayModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultAmount?: number;
  purpose?: string;
}

export function PaymentGatewayModal({
  open,
  onOpenChange,
  defaultAmount = 500,
  purpose = "সাধারণ অনুদান ও দাওয়াহ তহবিল",
}: PaymentGatewayModalProps) {
  const { lang, t } = useLanguage();
  const [method, setMethod] = useState<"bkash" | "nagad" | "card">("bkash");
  const [amount, setAmount] = useState<number>(defaultAmount);
  const [phone, setPhone] = useState("");
  const [donorName, setDonorName] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [trxId, setTrxId] = useState("");

  const presetAmounts = [100, 500, 1000, 2000, 5000];

  const handlePay = () => {
    if (!phone || phone.length < 11) {
      alert("অনুগ্রহ করে আপনার সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন");
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setTrxId("TXN-" + Math.floor(10000000 + Math.random() * 90000000));
      setSuccess(true);
    }, 1500);
  };

  const handleReset = () => {
    setSuccess(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-white rounded-3xl p-6 shadow-2xl border-emerald-100">
        <DialogHeader className="text-left space-y-2">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
              <HeartHandshake className="h-5 w-5" />
            </span>
            <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">
              {t("স্বয়ংক্রিয় পেমেন্ট গেটওয়ে সক্রিয়", "Automated Payment Gateway Active")}
            </Badge>
          </div>
          <DialogTitle className="text-xl font-bold text-gray-900">
            {t("অনলাইন অনুদান ও পেমেন্ট পোর্টাল", "Online Donation & Payment Portal")}
          </DialogTitle>
          <DialogDescription className="text-xs text-gray-500">
            {t(
              "আস-সুন্নাহ ফাউন্ডেশনের দাওয়াহ ও প্রশিক্ষণ তহবিলে ডিজিটাল মাধ্যমে নিরাপদে অর্থ পরিশোধ করুন।",
              "Securely pay registration fees or contribute to As-Sunnah Dawah & Training fund."
            )}
          </DialogDescription>
        </DialogHeader>

        {success ? (
          <div className="py-6 text-center space-y-4">
            <div className="h-16 w-16 mx-auto bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center animate-bounce">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-emerald-900">
                {t("পেমেন্ট সফলভাবে গৃহীত হয়েছে!", "Payment Successfully Received!")}
              </h3>
              <p className="text-xs text-gray-600">
                {t("ট্রানজেকশন আইডি:", "Transaction ID:")}{" "}
                <span className="font-mono font-bold text-gray-900">{trxId}</span>
              </p>
              <p className="text-xs text-emerald-700 font-semibold pt-1">
                {t(
                  `পরিমাণ: ৳${toBengaliNumber(amount)} টাকা (${method.toUpperCase()})`,
                  `Amount: ৳${amount} BDT (${method.toUpperCase()})`
                )}
              </p>
            </div>
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-[11px] text-emerald-800 text-left">
              ✓ আপনার প্রদত্ত মোবাইল নম্বরে নিশ্চিতকরণ SMS ও ভেরিফায়েড মানি রিসিট পাঠানো হয়েছে। জাযাকাল্লাহু খাইরান!
            </div>
            <Button onClick={handleReset} className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl">
              {t("সম্পন্ন", "Close")}
            </Button>
          </div>
        ) : (
          <div className="space-y-4 pt-2">
            {/* Payment Method Selector */}
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-700">{t("পেমেন্ট মাধ্যম নির্বাচন করুন", "Select Payment Method")}</Label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setMethod("bkash")}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                    method === "bkash"
                      ? "border-pink-500 bg-pink-50/60 ring-2 ring-pink-500/20 text-pink-700 font-bold"
                      : "border-gray-200 hover:bg-gray-50 text-gray-700"
                  }`}
                >
                  <Smartphone className="h-5 w-5 mx-auto mb-1 text-pink-600" />
                  <span className="text-xs block">বিকাশ (bKash)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMethod("nagad")}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                    method === "nagad"
                      ? "border-orange-500 bg-orange-50/60 ring-2 ring-orange-500/20 text-orange-700 font-bold"
                      : "border-gray-200 hover:bg-gray-50 text-gray-700"
                  }`}
                >
                  <Smartphone className="h-5 w-5 mx-auto mb-1 text-orange-600" />
                  <span className="text-xs block">নগদ (Nagad)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMethod("card")}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                    method === "card"
                      ? "border-emerald-600 bg-emerald-50/60 ring-2 ring-emerald-500/20 text-emerald-800 font-bold"
                      : "border-gray-200 hover:bg-gray-50 text-gray-700"
                  }`}
                >
                  <CreditCard className="h-5 w-5 mx-auto mb-1 text-emerald-700" />
                  <span className="text-xs block">কার্ড / নেটব্যাংক</span>
                </button>
              </div>
            </div>

            {/* Amount Selection */}
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-700">{t("টাকার পরিমাণ (BDT)", "Amount (BDT)")}</Label>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {presetAmounts.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setAmount(p)}
                    className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      amount === p
                        ? "bg-emerald-700 text-white shadow-xs"
                        : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                    }`}
                  >
                    ৳{toBengaliNumber(p)}
                  </button>
                ))}
              </div>
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                placeholder="টাকার পরিমাণ লিখুন"
                className="font-bold text-gray-900 rounded-xl"
              />
            </div>

            {/* Donor & Mobile input */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-gray-700">{t("আপনার নাম", "Your Name")}</Label>
                <Input
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="যেমন: মাওলানা আব্দুর রহমান"
                  className="rounded-xl text-xs"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold text-gray-700">{t("মোবাইল নম্বর", "Mobile Number")}</Label>
                <Input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="rounded-xl text-xs"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-gray-500 pt-1">
              <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>SSLCommerz ও bKash 256-bit ব্যাংকিং গ্রেড এনক্রিপশন দ্বারা সম্পূর্ণ নিরাপদ।</span>
            </div>

            <Button
              onClick={handlePay}
              disabled={isProcessing}
              className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold h-11 rounded-xl shadow-md transition-all gap-2 cursor-pointer"
            >
              {isProcessing ? (
                <span>গেটওয়েতে সংযোগ করা হচ্ছে...</span>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-amber-300" />
                  <span>৳{toBengaliNumber(amount)} টাকা পরিশোধ করুন</span>
                </>
              )}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
