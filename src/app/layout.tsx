// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import MobileStickyDock from "@/components/layout/MobileStickyDock";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://learninghub.example.com"),
  title: {
    default: "Learning HUB | Coaching for 10th, +2, Banking, NEET & JEE",
    template: "%s | Learning HUB",
  },
  description:
    "Premium coaching and study center for 10th Boards, +2 (Class 12 Boards), Banking (IBPS/SBI/RRB), NEET, and JEE preparation. Free demo classes, experienced faculty, proven results.",
  keywords: [
    "10th coaching",
    "+2 coaching",
    "IBPS",
    "SBI",
    "RRB",
    "NEET",
    "JEE",
    "coaching center",
    "free demo class",
  ],
  openGraph: {
    type: "website",
    siteName: "Learning HUB",
    title: "Learning HUB | Coaching for 10th, +2, Banking, NEET & JEE",
    description:
      "Premium coaching for 10th Boards, +2 Boards, Banking, NEET, and JEE. Free demo class, experienced faculty, proven results.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-full flex flex-col bg-surface font-body text-text-primary antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <MobileStickyDock />
        <Footer />
      </body>
    </html>
  );
}
