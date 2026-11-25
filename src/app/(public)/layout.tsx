import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { EmergencyReliefBanner } from "@/components/public/EmergencyReliefBanner";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <EmergencyReliefBanner />
      <Header />
      <main className="flex-1 w-full min-h-[calc(100vh-160px)] overflow-x-hidden">
        {children}
      </main>
      <Footer />
    </div>
  );
}
