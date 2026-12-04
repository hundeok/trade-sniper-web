'use client';

import RetroShell from '@/components/RetroShell';
import { useLang } from '@/lib/i18n';

export default function PrivacyPage() {
  const { lang } = useLang();

  return (
    <RetroShell titleText="PRIVACY_POLICY.txt" badgeText="ZERO-SERVER">
      {lang === 'en' ? (
        <>
          <div className="doc-header">
            <h1>Privacy Policy</h1>
            <div className="doc-meta">
              <div><strong>App / Service:</strong> TRADE SNIPER (iOS, macOS, Android, Windows &amp; Official Website)</div>
              <div><strong>Developer:</strong> Hundeok Cho · <strong>Contact:</strong> hundeok@naver.com</div>
              <div><strong>Effective Date:</strong> December 4, 2026</div>
            </div>
          </div>

          <div className="doc-callout">
            <strong>TL;DR — 100% Non-Custodial &amp; Zero-Server Architecture:</strong><br />
            TRADE SNIPER does <strong>not</strong> operate any developer backend server. Your exchange API keys, secrets,
            balances, positions, and order history are never sent to, stored on, or accessible by the developer.
          </div>

          <section className="doc-section">
            <h2>1. Information We Do Not Collect (Application)</h2>
            <p>
              TRADE SNIPER is a strictly client-side, non-custodial trading execution utility. The application does not
              require account registration and does not collect, transmit, or sell any of the following personal data:
            </p>
            <ul>
              <li>Exchange API Keys, API Secrets, or passphrases</li>
              <li>Account balances, positions, PnL, or order execution history</li>
              <li>Personal identifiers (name, phone number, email address, or device tracking IDs)</li>
              <li>Biometric data (Face ID / Touch ID) or behavioral telemetry</li>
            </ul>
          </section>

          <section className="doc-section">
            <h2>2. On-Device Storage &amp; Security</h2>
            <p>
              All credentials and user preferences remain exclusively on your personal device:
            </p>
            <ul>
              <li>
                <strong>iOS (Apple Keychain):</strong> Binance and Bybit API keys are encrypted at the hardware level
                using iOS Keychain Services (<code>kSecAttrAccessibleWhenUnlockedThisDeviceOnly</code>) and are never
                synced to external developer servers.
              </li>
              <li>
                <strong>macOS / Desktop (AES-256 Local Vault):</strong> Credentials are encrypted locally with AES-256
                and never leave your computer.
              </li>
              <li>
                <strong>Face ID / Biometric App Lock:</strong> Optional biometric protection uses Apple&apos;s native{' '}
                <code>LocalAuthentication</code> framework purely on-device. The app only receives a pass/fail result
                and never accesses raw biometric data.
              </li>
            </ul>
          </section>

          <section className="doc-section">
            <h2>3. Direct Communication with Third-Party Exchanges</h2>
            <p>
              When you enable LIVE mode, your device connects directly to the official REST and WebSocket endpoints of{' '}
              <strong>Binance Futures</strong> and <strong>Bybit V5</strong> to fetch market data and submit orders you
              explicitly trigger. Requests are signed locally on your device using HMAC-SHA256. Your relationship with
              those exchanges is governed by their respective privacy policies.
            </p>
          </section>

          <section className="doc-section">
            <h2>4. In-App Purchases &amp; Subscriptions</h2>
            <p>
              Optional Pro subscriptions and lifetime licenses on iOS (via Apple StoreKit 2) and Android (via Google Play
              Billing) are processed entirely by Apple Inc. or Google LLC. The developer never receives your credit card
              number, billing address, or financial payment credentials. Entitlement validation occurs natively via
              platform StoreKit / Play Billing APIs.
            </p>
          </section>

          <section className="doc-section">
            <h2>5. Official Website Cookies &amp; Google AdSense</h2>
            <p>
              Our informational website (<code>https://trade-sniper-web.vercel.app</code>) stores your preferred display
              language (<code>EN</code> / <code>KO</code>) in your browser&apos;s <code>localStorage</code> for
              convenience.
            </p>
            <p>
              This website also uses <strong>Google AdSense</strong> (Publisher ID: <code>pub-8295877269663675</code>)
              to display advertisements. Third-party vendors, including Google, use cookies to serve ads based on a
              user&apos;s prior visits to this website or other websites. Users may opt out of personalized advertising
              at any time by visiting{' '}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#000', fontWeight: 700 }}
              >
                Google Ads Settings
              </a>{' '}
              or{' '}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#000', fontWeight: 700 }}
              >
                aboutads.info
              </a>
              .
            </p>
          </section>

          <section className="doc-section">
            <h2>6. Data Retention &amp; Deletion</h2>
            <p>
              Because no user data is stored on any external server controlled by the developer, you have complete
              control over deletion at all times. Clearing your API keys inside the app Settings or uninstalling the
              application permanently erases all stored local credentials and preferences from your device.
            </p>
          </section>

          <section className="doc-section">
            <h2>7. Children&apos;s Privacy &amp; Policy Updates</h2>
            <p>
              TRADE SNIPER is a financial trading utility intended strictly for adults (18 years or older, or the legal
              age of majority in your jurisdiction). We do not knowingly collect data from minors. Any updates to this
              Privacy Policy will be posted on this page with an updated effective date.
            </p>
            <p>
              For privacy inquiries, contact:{' '}
              <a href="mailto:hundeok@naver.com" style={{ color: '#000', fontWeight: 700 }}>
                hundeok@naver.com
              </a>
            </p>
          </section>
        </>
      ) : (
        <>
          <div className="doc-header">
            <h1>개인정보 처리방침 (Privacy Policy)</h1>
            <div className="doc-meta">
              <div><strong>대상 서비스:</strong> TRADE SNIPER (iOS, macOS, Android, Windows 앱 및 공식 웹사이트)</div>
              <div><strong>개발자:</strong> 조헌덕 (Hundeok Cho) · <strong>문의:</strong> hundeok@naver.com</div>
              <div><strong>시행일:</strong> 2026년 12월 4일</div>
            </div>
          </div>

          <div className="doc-callout">
            <strong>핵심 요약 — 100% 비수탁(Non-custodial) · 무서버(Zero-Server) 구조:</strong><br />
            TRADE SNIPER는 개발자 백엔드 서버를 운영하지 않습니다. 사용자의 거래소 API Key, Secret Key, 계좌 잔고,
            포지션, 주문 내역은 단 1바이트도 개발자 서버로 전송되거나 수집되지 않습니다.
          </div>

          <section className="doc-section">
            <h2>1. 수집하지 않는 개인정보 (애플리케이션)</h2>
            <p>
              TRADE SNIPER는 회원가입이 필요 없는 100% 클라이언트 전용 트레이딩 실행 도구입니다. 개발자는 다음 정보를
              수집, 저장, 열람 또는 제3자에게 판매하지 않습니다:
            </p>
            <ul>
              <li>거래소 API Key, Secret Key 및 보안 자격 증명</li>
              <li>계좌 잔고, 보유 포지션, 실현/미실현 손익 및 매매 기록</li>
              <li>이름, 이메일, 전화번호 등 개인 식별 정보 및 광고 추적 ID</li>
              <li>Face ID / Touch ID 생체 인식 원본 데이터</li>
            </ul>
          </section>

          <section className="doc-section">
            <h2>2. 기기 내부 암호화 저장 및 보안</h2>
            <p>모든 민감 정보와 환경설정은 오직 사용자 본인의 기기 내부에만 안전하게 저장됩니다:</p>
            <ul>
              <li>
                <strong>iOS (Apple Keychain):</strong> 바이낸스·바이비트 API 키는 기기 전용 하드웨어 암호화 영역(
                <code>kSecAttrAccessibleWhenUnlockedThisDeviceOnly</code>)에 저장되며 외부 서버로 동기화되지
                않습니다.
              </li>
              <li>
                <strong>macOS / 데스크탑 (AES-256 로컬 볼트):</strong> 자격 증명은 내 PC 내부에 AES-256으로 암호화
                보관되며 외부로 전송되지 않습니다.
              </li>
              <li>
                <strong>Face ID 생체 잠금:</strong> 선택적 앱 잠금 기능은 Apple 공식{' '}
                <code>LocalAuthentication</code> 프레임워크만 사용하며, 앱은 인증 성공/실패 여부만 전달받을 뿐 생체
                데이터에 접근하지 않습니다.
              </li>
            </ul>
          </section>

          <section className="doc-section">
            <h2>3. 거래소 서버와의 직접 통신</h2>
            <p>
              사용자가 LIVE 모드를 활성화하면 앱은 기기 내에서 로컬 HMAC-SHA256 서명을 수행한 뒤{' '}
              <strong>Binance Futures</strong> 및 <strong>Bybit V5</strong> 공식 API·WebSocket 서버로 직접 통신합니다.
              중간 중계 서버는 존재하지 않으며, 각 거래소 이용에 따른 개인정보 처리는 해당 거래소의 정책을 따릅니다.
            </p>
          </section>

          <section className="doc-section">
            <h2>4. 인앱결제 및 구독 정보</h2>
            <p>
              iOS(Apple StoreKit 2) 및 Android(Google Play 결제)의 Pro 구독 및 평생 소장권 결제는 전적으로 Apple 또는
              Google이 안전하게 처리합니다. 개발자는 사용자의 신용카드 번호나 결제 수단 정보에 접근하거나 이를 저장하지
              않습니다.
            </p>
          </section>

          <section className="doc-section">
            <h2>5. 웹사이트 쿠키 및 Google AdSense 광고 고지</h2>
            <p>
              공식 웹사이트(<code>https://trade-sniper-web.vercel.app</code>)는 사용자의 언어 선택(<code>EN/KO</code>)을
              기억하기 위해 브라우저의 <code>localStorage</code>를 사용합니다.
            </p>
            <p>
              또한 본 웹사이트는 <strong>Google AdSense</strong>(게시자 ID: <code>pub-8295877269663675</code>) 광고를
              게재할 수 있습니다. Google을 포함한 제3자 광고 사업자는 쿠키를 사용하여 사용자의 이전 방문 기록을 기반으로
              맞춤형 광고를 제공할 수 있습니다. 사용자는 언제든지{' '}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#000', fontWeight: 700 }}
              >
                Google 광고 설정
              </a>{' '}
              페이지에서 맞춤형 광고를 비활성화할 수 있습니다.
            </p>
          </section>

          <section className="doc-section">
            <h2>6. 데이터 보관 및 삭제 방법</h2>
            <p>
              개발자 서버에 보관되는 사용자 데이터가 없으므로, 앱 내 설정에서 API 키를 삭제하거나 기기에서 앱을
              삭제하면 저장된 모든 로컬 데이터와 암호화 키가 즉시 영구 삭제됩니다.
            </p>
          </section>

          <section className="doc-section">
            <h2>7. 이용 연령 및 문의처</h2>
            <p>
              TRADE SNIPER는 성인(만 18세 이상 또는 거주 국가의 성년 기준)을 위한 금융 거래 실행 유틸리티입니다.
              개인정보 관련 문의는 아래 이메일로 연락해 주시면 신속히 답변드리겠습니다.
            </p>
            <p>
              문의 이메일:{' '}
              <a href="mailto:hundeok@naver.com" style={{ color: '#000', fontWeight: 700 }}>
                hundeok@naver.com
              </a>
            </p>
          </section>
        </>
      )}
    </RetroShell>
  );
}
