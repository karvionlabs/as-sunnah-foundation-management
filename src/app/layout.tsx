import type { Metadata } from "next";
import { Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { HiddenAdminTrigger } from "@/components/admin/HiddenAdminTrigger";
import { LanguageProvider } from "@/context/LanguageContext";
import { SystemConfigProvider } from "@/context/SystemConfigContext";

const hindSiliguri = Hind_Siliguri({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["bengali", "latin"],
  variable: "--font-bangla",
  display: "swap",
});

export const metadata: Metadata = {
  title: "আস-সুন্নাহ ফাউন্ডেশন — ইভেন্ট ও ফলো-আপ প্ল্যাটফর্ম",
  description: "আস-সুন্নাহ ফাউন্ডেশনের প্রশিক্ষণ, কর্মশালা, সেমিনার এবং ইমাম-ভলান্টিয়ার ফলো-আপের সমন্বিত ডিজিটাল পোর্টাল",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className={hindSiliguri.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-bangla antialiased flex flex-col selection:bg-emerald-100 selection:text-emerald-900">
        <LanguageProvider>
          <SystemConfigProvider>
            {children}
            <HiddenAdminTrigger />
          </SystemConfigProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
