import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site, product } from "@/lib/config";
import "./globals.css";

const tiro = localFont({
  src: "./fonts/TiroBangla-Regular.ttf",
  variable: "--font-display",
  display: "swap",
});

const anek = localFont({
  src: "./fonts/AnekBangla-Variable.ttf",
  variable: "--font-body",
  weight: "100 800",
  display: "swap",
});

const title = "নলেন | খাঁটি খেজুরের পাটালি গুড় — ঢাকাসহ সারাদেশে হোম ডেলিভারি";
const description = `${product.origin} থেকে আনা, খেজুর গাছের রস থেকে তৈরি ঐতিহ্যবাহী খাঁটি পাটালি গুড়। প্রতি পিস ${product.pricePerPiece} টাকা, ওজন ${product.weight}। অনলাইনে অর্ডার করুন, ঘরে বসে পান।`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  applicationName: "নলেন",
  keywords: [
    "খেজুরের গুড়",
    "পাটালি গুড়",
    "খেজুরের পাটালি গুড়",
    "খাঁটি খেজুর গুড়",
    "নলেন গুড়",
    "গুড় অর্ডার",
    "খেজুর গুড় ঢাকা",
    "রাজশাহীর খেজুর গুড়",
    "বানেশ্বরের গুড়",
    "khejur gur",
    "patali gur",
    "date palm jaggery Bangladesh",
    "nolen gur Dhaka",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    url: "/",
    siteName: "নলেন",
    title,
    description,
    images: [{ url: "/images/nolen-patali-gur.jpg", width: 1536, height: 1024, alt: "নলেন খাঁটি খেজুরের পাটালি গুড়" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  robots: { index: true, follow: true },
  category: "food",
};

export const viewport: Viewport = {
  themeColor: "#3b1f12",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={`${tiro.variable} ${anek.variable}`}>
      <body>{children}</body>
    </html>
  );
}
