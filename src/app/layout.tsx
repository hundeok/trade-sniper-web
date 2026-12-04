import type { Metadata } from "next";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const SITE_URL = "https://trade-sniper-web.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "TRADE SNIPER | Binance & Bybit Ultra-Fast Futures Scalping Cockpit",
    template: "%s | TRADE SNIPER",
  },
  description:
    "Non-custodial, zero-server futures scalping cockpit for iOS & macOS. Market-speed maker orders, 5-style Spider-Net grids, pinpoint Undo/Redo, and 100% local Keychain/AES-256 vault.",
  keywords: [
    "TRADE SNIPER",
    "Binance Futures scalping",
    "Bybit scalping app",
    "iOS futures trading terminal",
    "macOS crypto trading app",
    "spider net grid order",
    "maker limit order scalping",
    "non-custodial trading cockpit",
    "zero latency crypto trading",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "TRADE SNIPER | Binance & Bybit Futures Scalping Cockpit",
    description:
      "Zero screen clutter, zero backend server. Ultra-fast maker execution, 5-style Spider-Net grids, and pinpoint Undo/Redo on iOS & macOS.",
    url: SITE_URL,
    siteName: "TRADE SNIPER",
    images: [
      {
        url: "/logo.jpg",
        width: 1024,
        height: 1024,
        alt: "TRADE SNIPER Pixel Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TRADE SNIPER | Futures Scalping Cockpit",
    description:
      "Non-custodial Binance & Bybit futures scalping cockpit for iOS & macOS.",
    images: ["/logo.jpg"],
  },
  other: {
    "google-adsense-account": "ca-pub-8295877269663675",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "TRADE SNIPER",
  applicationCategory: "FinanceApplication",
  operatingSystem: "iOS, macOS, Android, Windows",
  url: SITE_URL,
  description:
    "Non-custodial, zero-server futures scalping cockpit for Binance and Bybit with market-speed maker limit orders, 5-style Spider-Net grids, and local Keychain/AES-256 security.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  author: {
    "@type": "Organization",
    name: "HDC COMPANY",
    email: "hundeok@naver.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google AdSense */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8295877269663675"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
