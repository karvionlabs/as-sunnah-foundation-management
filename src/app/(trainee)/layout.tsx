"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/public/Header";

export default function TraineeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // If inside the authenticated portal, the portal dashboard/pages provide their own dedicated PortalSidebar & PortalTopBar
  // Only public portal auth uses the regular public header
  const isInsidePortal = pathname.startsWith("/portal") && pathname !== "/portal/auth";

  if (isInsidePortal) {
    return (
      <div className="min-h-screen bg-stone-50 font-bangla text-stone-900 antialiased">
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      <Header />
      <div className="flex-1 flex flex-col">{children}</div>
    </div>
  );
}
