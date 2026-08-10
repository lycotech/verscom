import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/layout/SiteChrome";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Verscom Group Limited | Driving Innovation Across Industries",
  description:
    "Verscom Group Limited is a diversified business group committed to driving innovation, economic growth, and sustainable development across technology, media, hospitality, agriculture, entertainment, and real estate.",
  keywords: [
    "Verscom Group",
    "African conglomerate",
    "technology",
    "media",
    "hospitality",
    "agriculture",
    "entertainment",
    "real estate",
    "Nigeria",
    "Africa",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-white">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
