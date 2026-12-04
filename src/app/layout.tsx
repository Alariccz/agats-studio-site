import type { Metadata } from "next";
import { Bebas_Neue, Mulish } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";
import { SITE_BRAND } from "@/lib/content";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

const mulish = Mulish({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-mulish",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_BRAND.name} — Creative & Motion Digital Agency`,
  description:
    "We bring strategy, creativity, and agile thinking together to help brands connect with people and turn that connection into real results.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${mulish.variable}`}>
      <body id="top" className="min-h-screen bg-[#f3f0ea] text-[#1d2b25] antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
