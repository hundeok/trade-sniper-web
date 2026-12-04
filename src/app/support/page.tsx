import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Support & API Guide | Trade Sniper",
  description: "Trade Sniper Support, FAQ, and Binance/Bybit API setup guide.",
};

export default function SupportPage() {
  return (
    <main style={{ maxWidth: 820, margin: "0 auto", padding: "2rem 1.25rem 4rem", lineHeight: 1.75 }}>
      <div style={{ marginBottom: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
        <Link href="/" style={{ fontWeight: 700, textDecoration: "underline" }}>← TRADE SNIPER Home</Link>
        <div style={{ display: "flex", gap: "1rem", fontSize: "0.9rem" }}>
          <Link href="/privacy" style={{ textDecoration: "underline" }}>Privacy Policy</Link>
          <Link href="/terms" style={{ textDecoration: "underline" }}>Terms of Use</Link>
        </div>
      </div>

      <article style={{ background: "#ffffff", color: "#141820", border: "2px solid #111", padding: "2rem", boxShadow: "6px 6px 0 #111" }}>
        <h1 style={{ fontSize: "1.8rem", fontWeight: 900, marginBottom: "0.4rem" }}>Support &amp; FAQ / 고객지원</h1>
        <p style={{ fontSize: "0.95rem", color: "#333", marginBottom: "1.6rem" }}>
          Direct Developer Contact / 개발자 문의: <a href="mailto:hundeok@naver.com" style={{ fontWeight: 800, textDecoration: "underline" }}>hundeok@naver.com</a>
        </p>

        <section style={{ marginBottom: "1.8rem" }}>
          <h2 style={{ fontSize: "1.15rem", fontWeight: 800, marginBottom: "0.6rem" }}>Quick Setup Guide (Binance &amp; Bybit API)</h2>
          <ol style={{ paddingLeft: "1.3rem" }}>
            <li>Try every feature first in <strong>DEMO Mode</strong> ($10,000 virtual balance, live public market prices, no API key required).</li>
            <li>When ready for LIVE trading, create an API key in your Binance or Bybit account with <strong>Read + Futures/Contract Trading</strong> enabled and <strong>Withdraw DISABLED</strong>.</li>
            <li>Open <strong>Settings (⚙️)</strong> in Trade Sniper, paste your key &amp; secret (encrypted inside Apple Keychain on your device), tap <strong>Save &amp; Test</strong>, and switch from <strong>DEMO → LIVE</strong>.</li>
          </ol>
        </section>

        <section style={{ marginBottom: "1.8rem" }}>
          <h2 style={{ fontSize: "1.15rem", fontWeight: 800, marginBottom: "0.6rem" }}>자주 묻는 질문 (FAQ)</h2>
          <div style={{ marginBottom: "0.9rem" }}>
            <strong>Q. API 키가 외부 서버로 전송되나요?</strong>
            <p style={{ color: "#444" }}>아니요. Trade Sniper는 백엔드 서버가 전혀 없으며, API 키는 오직 기기 내부 Apple Keychain에만 암호화 저장됩니다.</p>
          </div>
          <div style={{ marginBottom: "0.9rem" }}>
            <strong>Q. 구독 해지 또는 구매 복원은 어떻게 하나요?</strong>
            <p style={{ color: "#444" }}>앱 내 Pro 화면의 &ldquo;구매 복원(Restore Purchases)&rdquo; 버튼으로 언제든 복원할 수 있으며, 구독 해지는 iOS 설정 → Apple ID → 구독에서 가능합니다.</p>
          </div>
          <div>
            <strong>Q. 버그 제보나 기능 요청은 어디로 하나요?</strong>
            <p style={{ color: "#444" }}><a href="mailto:hundeok@naver.com" style={{ fontWeight: 700, textDecoration: "underline" }}>hundeok@naver.com</a>으로 보내주시면 24시간 내에 답변드립니다.</p>
          </div>
        </section>
      </article>
    </main>
  );
}
