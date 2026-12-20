import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About & Pricing",
  description:
    "Meet Agats, a creative and motion studio in Yogyakarta. See how we work, from discovery to launch, and our starting prices for websites and brands.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
