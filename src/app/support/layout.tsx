import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guide & Support",
  description:
    "Official TRADE SNIPER user guide, safe Binance & Bybit API key setup checklist, 5 Spider-Net styles explained, FAQ, and direct developer support (hundeok@naver.com).",
  alternates: {
    canonical: "https://trade-sniper-web.vercel.app/support",
  },
};

export default function SupportLayout({ children }: { children: React.ReactNode }) {
  return children;
}
