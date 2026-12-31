import type { Metadata } from "next";
import { Bebas_Neue, Mulish } from "next/font/google";
import "./globals.css";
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

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_BRAND.name} — Creative & Motion Digital Agency`,
    template: `%s — ${SITE_BRAND.name}`,
  },
  description:
    "We bring strategy, creativity, and agile thinking together to help brands connect with people and turn that connection into real results.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE_BRAND.name,
    // No title/description here: Next.js fills them from each page's own metadata.
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_BRAND.name} — Creative & Motion Digital Agency`,
    description:
      "We bring strategy, creativity, and agile thinking together to help brands connect with people and turn that connection into real results.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: `${SITE_BRAND.name} Studio`,
  url: siteUrl,
  logo: `${siteUrl}/brand/agats-logo-dark.png`,
  email: "hello@agatsstudio.com",
  sameAs: [
    "https://www.instagram.com/agatsstudio/",
    "https://www.linkedin.com",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${mulish.variable}`}>
      <body id="top" className="min-h-screen bg-[#f3f0ea] text-[#1d2b25] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
