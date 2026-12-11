import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SITE, SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "CreatorKit Tools — Free YouTube Thumbnail Downloader, Safe-Zone Checker & Bitrate Calculator",
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "YouTube thumbnail downloader",
    "video file size calculator",
    "bitrate calculator",
    "TikTok safe zone",
    "YouTube Shorts overlay",
    "Instagram Reels safe zone",
    "video editor tools",
    "online creator tools",
    "video creator tools",
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["en_GB"],
    siteName: SITE.name,
    title:
      "CreatorKit Tools — Free YouTube Thumbnail Downloader, Safe-Zone Checker & Bitrate Calculator",
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title:
      "CreatorKit Tools — Free YouTube Thumbnail Downloader, Safe-Zone Checker & Bitrate Calculator",
    description: SITE.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-zinc-950 text-zinc-50">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
