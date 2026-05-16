import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const siteUrl = "https://drewzauel.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Drew Zauel — Building software at the intersection of data and design",
    template: "%s — Drew Zauel",
  },
  description:
    "Drew Zauel builds AI products with real users in mind. UVA Data Science. Currently shipping CruxCoach, a UVA dining-hall recommender, and an audio transcription Chrome extension.",
  keywords: [
    "Drew Zauel",
    "portfolio",
    "UVA",
    "Data Science",
    "software engineer",
    "AI",
    "Next.js",
    "Cyberpunk Amber Waves",
    "CruxCoach",
  ],
  authors: [{ name: "Drew Zauel" }],
  creator: "Drew Zauel",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Drew Zauel",
    title:
      "Drew Zauel — Building software at the intersection of data and design",
    description:
      "AI products with real users in mind. UVA Data Science. Shipping CruxCoach, a UVA dining-hall recommender, and an audio transcription Chrome extension.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Drew Zauel",
    description: "Building software at the intersection of data and design.",
    creator: "@drewzauel",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-bg text-text">
        {children}
      </body>
    </html>
  );
}
