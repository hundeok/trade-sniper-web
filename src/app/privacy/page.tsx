import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Trade Sniper",
  description: "Trade Sniper Privacy Policy — 100% local on-device Apple Keychain storage, zero servers, zero personal data collection.",
};

export default function PrivacyPage() {
  return (
    <main style={{ maxWidth: 820, margin: "0 auto", padding: "2rem 1.25rem 4rem", lineHeight: 1.75 }}>
      <div style={{ marginBottom: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
        <Link href="/" style={{ fontWeight: 700, textDecoration: "underline" }}>← TRADE SNIPER Home</Link>
        <div style={{ display: "flex", gap: "1rem", fontSize: "0.9rem" }}>
          <Link href="/terms" style={{ textDecoration: "underline" }}>Terms of Use</Link>
          <Link href="/support" style={{ textDecoration: "underline" }}>Support</Link>
        </div>
      </div>

      <article style={{ background: "#ffffff", color: "#141820", border: "2px solid #111", padding: "2rem", boxShadow: "6px 6px 0 #111" }}>
        <h1 style={{ fontSize: "1.8rem", fontWeight: 900, marginBottom: "0.4rem" }}>Privacy Policy / 개인정보 처리방침</h1>
        <p style={{ fontSize: "0.88rem", color: "#555", marginBottom: "1.8rem" }}>
          Effective Date: December 4, 2026 · Contact: <a href="mailto:hundeok@naver.com" style={{ textDecoration: "underline" }}>hundeok@naver.com</a>
        </p>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 800, borderBottom: "1px solid #ddd", paddingBottom: "0.35rem", marginBottom: "0.8rem" }}>
            1. English — Zero-Server, Local-Only Architecture
          </h2>
          <p style={{ marginBottom: "0.8rem" }}>
            <strong>Trade Sniper</strong> (&ldquo;the App&rdquo;), developed by Hundeok Cho, is designed as a 100% client-side personal trading execution utility.
            We do <strong>not</strong> operate any backend server that stores your personal information, exchange API keys, account balances, or trade history.
          </p>
          <ul style={{ paddingLeft: "1.3rem", marginBottom: "0.8rem" }}>
            <li><strong>No Personal Data Collected:</strong> The App does not require user registration and collects zero personal identifiers, analytics, or tracking data.</li>
            <li><strong>API Key Security (Apple Keychain):</strong> Exchange API Keys and Secrets (Binance, Bybit) are stored strictly on your device inside hardware-encrypted Apple Keychain (<code>kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly</code>) and are never backed up to iCloud or transmitted to the developer.</li>
            <li><strong>Direct Exchange Communication:</strong> All market data and order requests are sent directly from your device to official exchange endpoints (<code>fapi.binance.com</code>, <code>api.bybit.com</code>) over encrypted HTTPS/WSS.</li>
            <li><strong>Biometric Authentication:</strong> Optional Face ID / Touch ID lock is processed exclusively by iOS LocalAuthentication; biometric data never leaves your device.</li>
            <li><strong>In-App Purchases:</strong> Subscriptions and lifetime unlocks are processed solely by Apple via StoreKit 2. We do not receive or store payment card details.</li>
          </ul>
        </section>

        <section>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 800, borderBottom: "1px solid #ddd", paddingBottom: "0.35rem", marginBottom: "0.8rem" }}>
            2. 한국어 — 무서버(Zero-Server) 로컬 보안 원칙
          </h2>
          <p style={{ marginBottom: "0.8rem" }}>
            <strong>Trade Sniper</strong>(이하 &ldquo;앱&rdquo;)는 사용자의 개인정보, 거래소 API 키, 잔고 및 매매 내역을 개발자 서버로 일절 수집·전송·보관하지 않는 100% 기기 로컬 실행 유틸리티입니다.
          </p>
          <ul style={{ paddingLeft: "1.3rem", marginBottom: "0.8rem" }}>
            <li><strong>수집하는 개인정보 없음:</strong> 회원가입이 없으며 이름, 연락처, 위치, 사용 로그, 광고 추적 데이터를 수집하지 않습니다.</li>
            <li><strong>API 키 로컬 암호화 보관:</strong> 사용자가 입력한 바이낸스/바이비트 API Key 및 Secret은 기기 내부 <strong>Apple Keychain</strong>(하드웨어 암호화, 기기 전용)에만 저장되며 개발자나 제3자에게 절대 전송되지 않습니다.</li>
            <li><strong>거래소 공식 API 직결:</strong> 모든 시세 조회 및 주문 요청은 사용자의 기기에서 거래소 공식 서버(Binance, Bybit)로 직접 HTTPS/WSS 암호화 통신합니다.</li>
            <li><strong>생체 인증(Face ID / Touch ID):</strong> 앱 잠금 기능은 iOS 시스템 내부에서만 처리되며 생체 정보는 앱이나 외부로 전달되지 않습니다.</li>
            <li><strong>결제 및 환불:</strong> 유료 구독 및 평생 소장권 결제는 Apple App Store(StoreKit 2)를 통해 안전하게 처리되며, 개발자는 카드·결제 정보를 보관하지 않습니다.</li>
          </ul>
          <p style={{ marginTop: "1rem", fontSize: "0.9rem" }}>
            개인정보 관련 문의 / Privacy Inquiries: <a href="mailto:hundeok@naver.com" style={{ fontWeight: 700, textDecoration: "underline" }}>hundeok@naver.com</a>
          </p>
        </section>
      </article>
    </main>
  );
}
