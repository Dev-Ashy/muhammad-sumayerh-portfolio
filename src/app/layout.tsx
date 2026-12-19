import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter_Tight, Playfair_Display } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-sans",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://muhammadsumayerh.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: "%s | Muhammad Sumayerh",
    default: "Muhammad Sumayerh — Photographer & Filmmaker",
  },
  description:
    "Editorial photography and cinematic moving images shaped by atmosphere, light, and the quiet moments in between.",
  applicationName: "Muhammad Sumayerh Portfolio",
  authors: [{ name: "Muhammad Sumayerh", url: siteUrl }],
  creator: "Muhammad Sumayerh",
  publisher: "Muhammad Sumayerh",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Muhammad Sumayerh — Photographer & Filmmaker",
    description:
      "Editorial photography and cinematic moving images shaped by atmosphere, light, and the quiet moments in between.",
    type: "website",
    url: siteUrl,
    siteName: "Muhammad Sumayerh Portfolio",
    locale: "en_US",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Muhammad Sumayerh — Editorial photography and cinematic moving images",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Sumayerh — Photographer & Filmmaker",
    description:
      "Editorial photography and cinematic moving images shaped by atmosphere, light, and the quiet moments in between.",
    images: ["/og-image.jpg"],
    creator: "@muhammadsumayerh",
  },
  alternates: {
    canonical: siteUrl,
  },
  keywords: [
    "photographer",
    "filmmaker",
    "editorial photography",
    "cinematic film",
    "visual direction",
    "Muhammad Sumayerh",
  ],
  category: "portfolio",
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#111114",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${interTight.variable} ${playfairDisplay.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.svg" sizes="any" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
