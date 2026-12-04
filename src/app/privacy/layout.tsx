import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "TRADE SNIPER Privacy Policy — Non-custodial, zero-server futures trading cockpit. Local Keychain/AES-256 storage, Face ID privacy, and website AdSense disclosure.",
  alternates: {
    canonical: "https://trade-sniper-web.vercel.app/privacy",
  },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
