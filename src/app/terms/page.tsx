import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use (EULA) | Trade Sniper",
  description: "Trade Sniper Terms of Use, Auto-Renewable Subscription Terms, and Trading Risk Disclosure.",
};

export default function TermsPage() {
  return (
    <main style={{ maxWidth: 820, margin: "0 auto", padding: "2rem 1.25rem 4rem", lineHeight: 1.75 }}>
      <div style={{ marginBottom: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
        <Link href="/" style={{ fontWeight: 700, textDecoration: "underline" }}>← TRADE SNIPER Home</Link>
        <div style={{ display: "flex", gap: "1rem", fontSize: "0.9rem" }}>
          <Link href="/privacy" style={{ textDecoration: "underline" }}>Privacy Policy</Link>
          <Link href="/support" style={{ textDecoration: "underline" }}>Support</Link>
        </div>
      </div>

      <article style={{ background: "#ffffff", color: "#141820", border: "2px solid #111", padding: "2rem", boxShadow: "6px 6px 0 #111" }}>
        <h1 style={{ fontSize: "1.8rem", fontWeight: 900, marginBottom: "0.4rem" }}>Terms of Use (EULA) / 이용약관</h1>
        <p style={{ fontSize: "0.88rem", color: "#555", marginBottom: "1.8rem" }}>
          Effective Date: December 4, 2026 · Contact: <a href="mailto:hundeok@naver.com" style={{ textDecoration: "underline" }}>hundeok@naver.com</a>
        </p>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 800, borderBottom: "1px solid #ddd", paddingBottom: "0.35rem", marginBottom: "0.8rem" }}>
            1. English — Utility Scope, Risk Disclosure &amp; Subscriptions
          </h2>
          <ul style={{ paddingLeft: "1.3rem", marginBottom: "0.8rem" }}>
            <li><strong>Personal Execution Utility Only:</strong> Trade Sniper is a non-custodial order-entry utility tool connecting directly to your own exchange account via user-provided API keys. We do not hold funds, act as a broker, or execute autonomous algorithmic trades on your behalf.</li>
            <li><strong>No Financial Advice &amp; High Risk Warning:</strong> Nothing in the App constitutes investment, financial, or legal advice. Leveraged futures and derivatives trading carries substantial risk of loss. You assume full responsibility for all orders placed, API permissions configured (always keep Withdrawal disabled), and trading outcomes.</li>
            <li><strong>Auto-Renewable Subscriptions (Trade Sniper Pro):</strong>
              <ul style={{ paddingLeft: "1.2rem", marginTop: "0.35rem" }}>
                <li>Payment is charged to your Apple ID account at confirmation of purchase (or after any eligible free trial ends).</li>
                <li>Subscriptions automatically renew unless canceled at least 24 hours before the end of the current billing period.</li>
                <li>You can manage or cancel your subscription anytime in iOS Settings → Apple ID → Subscriptions.</li>
                <li>Lifetime Pro is a one-time non-consumable purchase that unlocks Pro features permanently on your Apple ID.</li>
              </ul>
            </li>
            <li><strong>Limitation of Liability:</strong> Exchange API outages, network latency, slippage, or market volatility are outside the developer&rsquo;s control. The App is provided &ldquo;AS IS&rdquo; without warranty of uninterrupted availability.</li>
          </ul>
        </section>

        <section>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 800, borderBottom: "1px solid #ddd", paddingBottom: "0.35rem", marginBottom: "0.8rem" }}>
            2. 한국어 — 유틸리티 성격, 투자 위험 고지 및 구독 약관
          </h2>
          <ul style={{ paddingLeft: "1.3rem", marginBottom: "0.8rem" }}>
            <li><strong>개인용 주문 보조 유틸리티:</strong> Trade Sniper는 사용자가 직접 발급한 API 키로 본인 거래소 계좌에 주문을 입력하도록 돕는 비수탁형(Non-custodial) 도구입니다. 개발자는 자금 보관·중개·자동 일임 매매를 수행하지 않습니다.</li>
            <li><strong>투자 권유 아님 및 책임 고지:</strong> 본 앱은 어떠한 투자 자문이나 수익 보장을 제공하지 않습니다. 선물·레버리지 파생상품 거래는 원금 손실 위험이 크며, 모든 주문 실행·API 권한 설정(출금 권한 반드시 해제)·거래 손익에 대한 책임은 전적으로 사용자 본인에게 있습니다.</li>
            <li><strong>자동 갱신 구독 (Trade Sniper Pro):</strong>
              <ul style={{ paddingLeft: "1.2rem", marginTop: "0.35rem" }}>
                <li>결제는 구매 확인 시(또는 무료 체험 기간 종료 시) 사용자의 Apple ID 계정으로 청구됩니다.</li>
                <li>현재 구독 기간 종료 최소 24시간 전에 해지하지 않으면 구독이 자동으로 갱신됩니다.</li>
                <li>구독 관리 및 해지는 언제든 iOS 설정 → Apple ID → 구독 메뉴에서 직접 할 수 있습니다.</li>
                <li>평생 소장권(Lifetime)은 1회 결제로 Pro 기능을 영구 활성화하는 비소모성 상품입니다.</li>
              </ul>
            </li>
            <li><strong>면책:</strong> 거래소 API 장애, 네트워크 지연, 슬리피지, 급격한 시세 변동으로 발생한 손실에 대해 개발자는 법적 책임을 지지 않습니다.</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
