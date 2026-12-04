import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "TRADE SNIPER Terms of Service — Non-custodial execution tool disclaimer, leverage trading risk warning, and App Store / Google Play subscription terms.",
  alternates: {
    canonical: "https://trade-sniper-web.vercel.app/terms",
  },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
