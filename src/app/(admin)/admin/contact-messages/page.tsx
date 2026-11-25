"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/context/LanguageContext";
import {
  MessageSquare,
  ArrowLeft,
  Search,
  Phone,
  Clock,
  CheckCircle2,
  AlertCircle,
  Eye,
  RefreshCw,
  Filter,
  Check,
  Calendar,
} from "lucide-react";
import { toBengaliNumber } from "@/lib/utils";

interface ContactMessageItem {
  id: string;
  name: string;
  phone: string;
  message: string;
  status: "UNREAD" | "READ" | "RESOLVED" | "ARCHIVED";
  ipAddress?: string | null;
  createdAt: string;
  updatedAt?: string;
}

export default function AdminContactMessagesPage() {
  const { lang, t, formatNum } = useLanguage();
  const [messages, setMessages] = useState<ContactMessageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [selectedMessage, setSelectedMessage] = useState<ContactMessageItem | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/contact-messages");
      const data = await res.json();
      if (data.success && Array.isArray(data.messages)) {
        setMessages(data.messages);
      }
    } catch (err) {
      console.error("Failed to load contact messages:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: "READ" | "RESOLVED" | "UNREAD") => {
    setUpdatingId(id);
    try {
      const res = await fetch("/api/admin/contact-messages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setMessages((prev) =>
          prev.map((m) => (m.id === id ? { ...m, status: newStatus } : m))
        );
        if (selectedMessage && selectedMessage.id === id) {
          setSelectedMessage((prev) => (prev ? { ...prev, status: newStatus } : null));
        }
      }
    } catch (err) {
      console.error("Status update error:", err);
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredMessages = messages.filter((m) => {
    const matchesQuery =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.phone.includes(searchQuery) ||
      m.message.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "ALL"
        ? true
        : statusFilter === "UNREAD"
        ? m.status === "UNREAD"
        : statusFilter === "READ"
        ? m.status === "READ"
        : statusFilter === "RESOLVED"
        ? m.status === "RESOLVED"
        : true;

    return matchesQuery && matchesStatus;
  });

  const unreadCount = messages.filter((m) => m.status === "UNREAD").length;
  const resolvedCount = messages.filter((m) => m.status === "RESOLVED").length;

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-5">
        <div className="space-y-1">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:text-emerald-950 mb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t("অ্যাডমিন ড্যাশবোর্ডে ফিরে যান", "Back to Admin Dashboard")}
          </Link>
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-800 text-white shadow-xs">
              <MessageSquare className="h-6 w-6 text-emerald-100" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900">
                {t("যোগাযোগ ও সাধারণ জিজ্ঞাসা ইনবক্স", "Contact Inquiries & Messages")}
              </h1>
              <p className="text-xs text-gray-500">
                {t(
                  "মেইন ওয়েবসাইটের 'বার্তা পাঠান' ফর্ম থেকে প্রাপ্ত সাধারণ মানুষের সকল প্রশ্ন ও বার্তা",
                  "All inquiries and questions received via the main website contact form"
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={fetchMessages}
            variant="outline"
            size="sm"
            className="gap-1.5 text-xs border-stone-300 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            {t("রিফ্রেশ", "Refresh")}
          </Button>
        </div>
      </div>

      {/* KPI Stats Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border border-stone-200 bg-white shadow-2xs">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <span className="text-xs text-stone-500 font-medium block">
                {t("মোট প্রাপ্ত বার্তা", "Total Received")}
              </span>
              <span className="text-2xl font-black text-gray-900 mt-1 block">
                {formatNum(messages.length)}
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-800">
              <MessageSquare className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-amber-200 bg-amber-50/50 shadow-2xs">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <span className="text-xs text-amber-800 font-semibold block">
                {t("অপঠিত / নতুন বার্তা", "Unread Messages")}
              </span>
              <span className="text-2xl font-black text-amber-900 mt-1 block">
                {formatNum(unreadCount)}
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800">
              <AlertCircle className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-emerald-200 bg-emerald-50/50 shadow-2xs">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <span className="text-xs text-emerald-800 font-semibold block">
                {t("উত্তর দেওয়া / সমাধানকৃত", "Resolved / Responded")}
              </span>
              <span className="text-2xl font-black text-emerald-950 mt-1 block">
                {formatNum(resolvedCount)}
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-800">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-stone-200 shadow-2xs">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <Input
            placeholder={t("নাম, মোবাইল অথবা বার্তা খুঁজুন...", "Search by name, phone or message...")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9 text-xs rounded-xl"
          />
        </div>

        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <Filter className="h-3.5 w-3.5 text-stone-400 shrink-0" />
          <span className="text-xs text-stone-500 font-medium shrink-0 mr-1">
            {t("ফিল্টার:", "Filter:")}
          </span>
          {[
            { id: "ALL", label: t("সকল বার্তা", "All") },
            { id: "UNREAD", label: t("অপঠিত", "Unread") },
            { id: "READ", label: t("পঠিত", "Read") },
            { id: "RESOLVED", label: t("সমাধানকৃত", "Resolved") },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                statusFilter === tab.id
                  ? "bg-emerald-800 text-white shadow-2xs"
                  : "bg-stone-100 text-stone-700 hover:bg-stone-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Messages List & Detail Modal View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Messages List Column */}
        <div className={`${selectedMessage ? "lg:col-span-7" : "lg:col-span-12"} space-y-3`}>
          {loading ? (
            <div className="p-12 text-center text-sm text-stone-500 bg-white rounded-2xl border border-stone-200">
              <RefreshCw className="h-6 w-6 animate-spin mx-auto text-emerald-800 mb-2" />
              {t("বার্তা লোড হচ্ছে...", "Loading messages...")}
            </div>
          ) : filteredMessages.length === 0 ? (
            <div className="p-12 text-center text-sm text-stone-500 bg-white rounded-2xl border border-stone-200 space-y-2">
              <MessageSquare className="h-8 w-8 text-stone-300 mx-auto" />
              <p className="font-semibold text-gray-700">
                {t("কোনো বার্তা পাওয়া যায়নি", "No messages found")}
              </p>
              <p className="text-xs text-stone-400">
                {t(
                  "এই ফিল্টারের আওতায় কোনো অনুসন্ধানী বার্তা নেই।",
                  "There are no messages matching your search criteria."
                )}
              </p>
            </div>
          ) : (
            filteredMessages.map((item) => (
              <Card
                key={item.id}
                onClick={() => {
                  setSelectedMessage(item);
                  if (item.status === "UNREAD") {
                    handleUpdateStatus(item.id, "READ");
                  }
                }}
                className={`border transition-all cursor-pointer hover:border-emerald-500 hover:shadow-xs rounded-2xl ${
                  selectedMessage?.id === item.id
                    ? "border-emerald-600 bg-emerald-50/30 ring-1 ring-emerald-500"
                    : item.status === "UNREAD"
                    ? "border-amber-300 bg-amber-50/20"
                    : "border-stone-200 bg-white"
                }`}
              >
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-gray-900">{item.name}</span>
                      <a
                        href={`tel:${item.phone}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-xs font-mono font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 hover:bg-emerald-100 flex items-center gap-1"
                      >
                        <Phone className="h-3 w-3" />
                        {item.phone}
                      </a>
                    </div>

                    <div className="flex items-center gap-2">
                      {item.status === "UNREAD" ? (
                        <Badge className="bg-amber-100 text-amber-900 border-amber-300 text-[10px] font-bold">
                          {t("নতুন বার্তা", "Unread")}
                        </Badge>
                      ) : item.status === "RESOLVED" ? (
                        <Badge className="bg-emerald-100 text-emerald-900 border-emerald-300 text-[10px] font-bold">
                          {t("সমাধানকৃত", "Resolved")}
                        </Badge>
                      ) : (
                        <Badge className="bg-stone-100 text-stone-700 border-stone-300 text-[10px] font-medium">
                          {t("পঠিত", "Read")}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-gray-700 line-clamp-2 leading-relaxed">
                    {item.message}
                  </p>

                  <div className="flex items-center justify-between text-[11px] text-stone-400 pt-1 border-t border-stone-100">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(item.createdAt).toLocaleString(lang === "bn" ? "bn-BD" : "en-US", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </span>
                    <span className="text-emerald-800 font-semibold hover:underline flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      {t("বিস্তারিত দেখুন", "View details")}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Selected Message Detail Column */}
        {selectedMessage && (
          <div className="lg:col-span-5">
            <Card className="border-2 border-emerald-500 bg-white shadow-md rounded-2xl sticky top-20">
              <CardContent className="p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                  <h3 className="font-bold text-base text-gray-900 flex items-center gap-1.5">
                    <MessageSquare className="h-4 w-4 text-emerald-800" />
                    {t("বার্তার পূর্ণ বিবরণ", "Message Details")}
                  </h3>
                  <button
                    onClick={() => setSelectedMessage(null)}
                    className="text-stone-400 hover:text-stone-600 text-xs font-bold"
                  >
                    ✕ {t("বন্ধ করুন", "Close")}
                  </button>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-stone-500 block font-medium">
                      {t("প্রেরকের নাম:", "Sender Name:")}
                    </span>
                    <span className="text-sm font-bold text-gray-900 block mt-0.5">
                      {selectedMessage.name}
                    </span>
                  </div>

                  <div>
                    <span className="text-stone-500 block font-medium">
                      {t("মোবাইল নম্বর:", "Phone Number:")}
                    </span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-mono font-bold text-sm text-emerald-900">
                        {selectedMessage.phone}
                      </span>
                      <a
                        href={`tel:${selectedMessage.phone}`}
                        className="px-2.5 py-1 bg-emerald-800 text-white rounded-lg text-[11px] font-bold flex items-center gap-1 shadow-2xs"
                      >
                        <Phone className="h-3 w-3" />
                        {t("কল করুন", "Call")}
                      </a>
                    </div>
                  </div>

                  <div>
                    <span className="text-stone-500 block font-medium">
                      {t("প্রাপ্তির সময় ও তারিখ:", "Received Date & Time:")}
                    </span>
                    <span className="text-stone-700 block mt-0.5 font-medium">
                      {new Date(selectedMessage.createdAt).toLocaleString(
                        lang === "bn" ? "bn-BD" : "en-US",
                        {
                          dateStyle: "full",
                          timeStyle: "medium",
                        }
                      )}
                    </span>
                  </div>

                  <div>
                    <span className="text-stone-500 block font-medium mb-1">
                      {t("বক্তব্য বা জিজ্ঞাসা:", "Inquiry / Message Content:")}
                    </span>
                    <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 text-gray-800 leading-relaxed whitespace-pre-wrap font-normal text-xs">
                      {selectedMessage.message}
                    </div>
                  </div>
                </div>

                {/* Status Action Buttons */}
                <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-stone-600 block w-full mb-1">
                    {t("স্ট্যাটাস পরিবর্তন করুন:", "Update Status:")}
                  </span>

                  <Button
                    size="sm"
                    disabled={updatingId === selectedMessage.id}
                    onClick={() => handleUpdateStatus(selectedMessage.id, "RESOLVED")}
                    className="h-8 text-xs bg-emerald-800 hover:bg-emerald-900 text-white font-bold gap-1 rounded-xl"
                  >
                    <Check className="h-3.5 w-3.5" />
                    {t("সমাধানকৃত হিসেবে চিহ্নিত করুন", "Mark Resolved")}
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    disabled={updatingId === selectedMessage.id}
                    onClick={() => handleUpdateStatus(selectedMessage.id, "UNREAD")}
                    className="h-8 text-xs border-2 border-amber-400 text-amber-900 bg-white hover:bg-amber-600 hover:border-amber-600 hover:text-white transition-all duration-200 font-bold gap-1 rounded-xl cursor-pointer"
                  >
                    {t("অপঠিত রাখুন", "Mark Unread")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
