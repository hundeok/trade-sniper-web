import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://trade-sniper-web.vercel.app"),
  title: "TRADE SNIPER | Binance & Bybit Ultra-Fast Futures Scalping Cockpit (iOS & Mac)",
  description: "Ultra-lightweight native futures scalping cockpit for iOS & macOS. Binance & Bybit direct API, 5-style spider grid, pinpoint Undo/Redo, 100% local Keychain vault.",
  other: {
    "google-adsense-account": "ca-pub-8295877269663675",
  },
  keywords: [
    "TRADE SNIPER", "Binance Futures scalping", "Bybit scalping tool", "crypto trading terminal",
    "zero latency trading", "crypto snipe limit orders", "iOS trading app", "mac trading software"
  ],
  openGraph: {
    title: "TRADE SNIPER | Futures Scalping Cockpit (iOS & Mac)",
    description: "Zero-latency futures scalping cockpit for Binance & Bybit on iOS & macOS.",
    url: "https://trade-sniper-web.vercel.app",
    siteName: "TRADE SNIPER",
    images: [
      {
        url: "/logo.jpg",
        width: 1024,
        height: 1024,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
