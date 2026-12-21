import type { Metadata } from "next";
import { Instrument_Sans, Outfit } from "next/font/google";
import { AnnouncementBar, SiteFooter, SiteHeader } from "@/components/petz/chrome";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-petz-heading" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-petz-body" });

export const metadata: Metadata = {
  title: "Healthy Petz | Everyday supplements for happy dogs",
  description: "Vet-informed supplements for skin, coat and joint support in dogs.",
};

export default function PetzLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${outfit.variable} ${instrument.variable} petz flex min-h-screen flex-col bg-white text-[#121212]/90`}
      style={{ fontFamily: "var(--font-petz-body), system-ui, sans-serif" }}
    >
      <style>{`.petz .font-heading{font-family:var(--font-petz-heading),system-ui,sans-serif}`}</style>
      <AnnouncementBar />
      <SiteHeader />
      <div className="flex-1">{children}</div>
      <SiteFooter />
    </div>
  );
}
