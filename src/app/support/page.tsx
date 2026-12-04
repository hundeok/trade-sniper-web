'use client';

import RetroShell from '@/components/RetroShell';
import { useLang } from '@/lib/i18n';

export default function SupportPage() {
  const { lang } = useLang();

  return (
    <RetroShell titleText="GUIDE_AND_SUPPORT.md" badgeText="HELP DESK">
      {lang === 'en' ? (
        <>
          <div className="doc-header">
            <h1>Guide &amp; Customer Support</h1>
            <div className="doc-meta">
              <div>
                <strong>Official Support Email:</strong>{' '}
                <a href="mailto:hundeok@naver.com" style={{ color: '#000', fontWeight: 700 }}>
                  hundeok@naver.com
                </a>
              </div>
              <div><strong>Supported Platforms:</strong> iOS (App Store / TestFlight) · macOS (Apple Silicon) · Android &amp; Windows (Planned)</div>
              <div><strong>Response Time:</strong> Usually within 24 hours (KST)</div>
            </div>
          </div>

          <section className="doc-section">
            <h2>1. Quick Start — Try DEMO Mode First (Zero Setup)</h2>
            <p>
              You do not need an exchange account or API key to explore TRADE SNIPER. On first launch, the app starts in{' '}
              <strong>DEMO Mode</strong> with a simulated futures balance and live market prices. Test maker entries,
              snipe gaps, all 5 Spider-Net grid styles, pinpoint Undo/Redo, and 4-step split exits completely risk-free.
            </p>
          </section>

          <section className="doc-section">
            <h2>2. Safe API Key Setup Checklist (Binance &amp; Bybit)</h2>
            <div className="doc-callout doc-callout-warn">
              <strong>Security Rule #1:</strong> NEVER enable <em>Withdrawals</em> on any trading API key. TRADE SNIPER
              only needs Futures reading &amp; trading permissions.
            </div>
            <ol>
              <li>
                <strong>Binance Futures:</strong> Open <em>API Management</em> → Create <strong>System Generated</strong>{' '}
                HMAC key → Under <em>IP access restrictions</em>, add your trusted IP(s) → Enable{' '}
                <strong>Enable Reading</strong> &amp; <strong>Enable Futures</strong> only → Keep{' '}
                <strong>Enable Withdrawals OFF</strong>.
              </li>
              <li>
                <strong>Bybit V5 (Unified Trading Account):</strong> Open <em>API Management</em> → Create System
                Generated API key → Enable <strong>Read-Write</strong> and check <strong>Contract / Unified Trading
                Orders &amp; Positions</strong> → Keep <strong>Assets / Withdrawals OFF</strong>.
              </li>
              <li>
                <strong>Save Inside TRADE SNIPER:</strong> Tap <code>⚙️ Settings</code> → Paste your API Key &amp;
                Secret → Tap <strong>Save &amp; Test Connection</strong> → Switch mode from <code>DEMO</code> to{' '}
                <code>LIVE</code>.
              </li>
            </ol>
          </section>

          <section className="doc-section">
            <h2>3. Mastering the 5 Spider-Net Grid Styles</h2>
            <ul>
              <li><strong>🪜 Ladder (Uniform):</strong> Places evenly spaced orders using your exact Gap ($) step. Ideal for steady range scalping.</li>
              <li><strong>⇥ 3-Tier (Clustered):</strong> Groups orders into 3 strategic support/resistance shelves with breathing room between tiers.</li>
              <li><strong>📶 Accel (Progressive):</strong> Starts tight near price and gradually widens intervals further away to survive sharp volatility spikes.</li>
              <li><strong>⚓ Floor (Deep Heavy):</strong> Concentrates deeper bids/asks near extreme wick zones to lower average entry aggressively.</li>
              <li><strong>🥪 Sand (Balanced):</strong> Balances tighter entry clusters with protective deep catch layers in one click.</li>
            </ul>
          </section>

          <section className="doc-section">
            <h2>4. Frequently Asked Questions (FAQ)</h2>
            <p>
              <strong>Q. Does TRADE SNIPER ever upload my API keys to a server?</strong><br />
              A. Never. There is no developer server. On iOS, keys are stored solely inside Apple&apos;s hardware-backed
              Keychain (<code>ThisDeviceOnly</code>). On macOS, keys are encrypted locally with AES-256.
            </p>
            <p>
              <strong>Q. What does Face ID Lock protect?</strong><br />
              A. Your API keys are already protected by Apple Keychain even if Face ID is off. Enabling Face ID adds a
              second lock over the app UI (with selectable Immediate / 1m / 5m / 15m grace periods + app-switcher privacy
              cover) so nobody can peek at your balances or accidentally trigger orders when your phone is unlocked.
            </p>
            <p>
              <strong>Q. Why do &ldquo;Market-Speed Limit&rdquo; and &ldquo;Maker Exit&rdquo; save fees?</strong><br />
              A. Instead of paying expensive Taker fees (~0.05%), TRADE SNIPER submits Post-Only (GTX) limit orders at
              the top of the order book or synced to your Snipe Gap %, aiming for Maker fee rates (~0.02% or lower).
            </p>
            <p>
              <strong>Q. How do Pinpoint Undo (↩️) and Redo (↪️) work?</strong><br />
              A. Every Spider-Net drop or entry batch is tracked as its own transaction. Tapping Undo cancels only the
              most recent layer you placed without wiping earlier grids; Redo re-deploys that exact layer.
            </p>
            <p>
              <strong>Q. Windows shows a &ldquo;Windows protected your PC&rdquo; (SmartScreen) warning on first run. Is it safe?</strong><br />
              A. Yes. Independent indie Windows executables without an enterprise EV certificate trigger SmartScreen on
              first launch. Click <strong>More info → Run anyway</strong>. You can verify file integrity anytime against{' '}
              <code>SHA256SUMS.txt</code> on our GitHub Releases page. macOS builds are Apple Developer ID signed and
              Notarized.
            </p>
            <p>
              <strong>Q. How do I cancel or restore my Pro subscription?</strong><br />
              A. To restore purchases on a new device, open <code>⚙️ Settings</code> inside the app and tap{' '}
              <strong>Restore Purchases</strong>. To manage or cancel an active subscription, visit your Apple ID or
              Google Play Subscription settings.
            </p>
          </section>

          <section className="doc-section">
            <h2>5. Contact Developer</h2>
            <p>
              Found a bug, need help connecting Binance/Bybit API, or have a feature request? Email us directly with your
              device model, OS version, and a short description:
            </p>
            <div style={{ marginTop: '0.8rem' }}>
              <a href="mailto:hundeok@naver.com?subject=%5BTRADE%20SNIPER%20Support%5D%20" className="retro-btn">
                ✉️ Email Support: hundeok@naver.com
              </a>
            </div>
          </section>
        </>
      ) : (
        <>
          <div className="doc-header">
            <h1>사용 가이드 · 고객지원 (Support)</h1>
            <div className="doc-meta">
              <div>
                <strong>공식 지원 이메일:</strong>{' '}
                <a href="mailto:hundeok@naver.com" style={{ color: '#000', fontWeight: 700 }}>
                  hundeok@naver.com
                </a>
              </div>
              <div><strong>지원 플랫폼:</strong> iOS (App Store / TestFlight) · macOS (Apple Silicon) · Android / Windows (예정)</div>
              <div><strong>평균 답변 시간:</strong> 영업일 기준 24시간 이내</div>
            </div>
          </div>

          <section className="doc-section">
            <h2>1. 빠른 시작 — API 없이 DEMO 모드로 10초 체험</h2>
            <p>
              거래소 계정이 없거나 키를 넣기 전에 손맛을 먼저 보고 싶으시다면 바로 <strong>DEMO 모드</strong>를 사용해
              보세요. 앱 최초 실행 시 실시간 시세와 가상 선물 잔고가 즉시 연결되며, 메이커 진입·낚아채기·거미줄 5대
              스타일·핀셋 Undo/Redo·4분할 청산까지 모든 기능을 위험 없이 체험할 수 있습니다.
            </p>
          </section>

          <section className="doc-section">
            <h2>2. 안전한 API 키 발급 체크리스트 (바이낸스 &amp; 바이비트)</h2>
            <div className="doc-callout doc-callout-warn">
              <strong>보안 제1원칙:</strong> API 키 생성 시 <strong>출금(Withdrawals) 권한은 절대 켜지 마세요.</strong>{' '}
              TRADE SNIPER는 선물 조회 및 주문 권한만 사용합니다.
            </div>
            <ol>
              <li>
                <strong>바이낸스 선물 (Binance Futures):</strong> <em>API 관리</em> → <strong>시스템 생성(HMAC)</strong>{' '}
                키 생성 → <em>IP 접근 제한</em>에 본인 신뢰 IP 등록 → <strong>읽기(Enable Reading)</strong> 및{' '}
                <strong>선물(Enable Futures)</strong>만 체크 → <strong>출금(Withdrawals) 반드시 해제</strong>.
              </li>
              <li>
                <strong>바이비트 (Bybit V5 통합계정):</strong> <em>API 관리</em> → 시스템 생성 API 키 생성 →{' '}
                <strong>읽기-쓰기(Read-Write)</strong> 선택 후 <strong>계약 / 통합 거래 주문·포지션</strong> 권한만
                체크 → <strong>자산/출금 권한 반드시 해제</strong>.
              </li>
              <li>
                <strong>TRADE SNIPER 등록:</strong> 앱 우측 상단 <code>⚙️ 설정</code> → API Key / Secret 입력 →{' '}
                <strong>저장 및 연결 테스트</strong> 확인 → 상단 모드를 <code>DEMO</code>에서 <code>LIVE</code>로 전환.
              </li>
            </ol>
          </section>

          <section className="doc-section">
            <h2>3. 거미줄 5대 스타일 핵심 정리</h2>
            <ul>
              <li><strong>🪜 균등 (Ladder):</strong> 설정한 Gap($) 간격으로 일정하게 분할 배치합니다. 기본 박스권 스캘핑에 최적입니다.</li>
              <li><strong>⇥ 3단 (3-Tier):</strong> 주요 지지·저항 구간 3개 영역으로 묶어 촘촘하게 매집하고 구간 사이 여유를 둡니다.</li>
              <li><strong>📶 가속 (Accel):</strong> 현재가 근처는 촘촘하게, 멀어질수록 간격을 넓혀 급변동 빔에도 탄탄하게 대응합니다.</li>
              <li><strong>⚓ 바닥 (Floor):</strong> 깊은 눌림목·심해 투매 구간에 밀도를 집중해 평균 단가를 공격적으로 낮춥니다.</li>
              <li><strong>🥪 샌드 (Sand):</strong> 초근접 낚아채기 영역과 하단 방어 영역을 균형 있게 동시에 깔아줍니다.</li>
            </ul>
          </section>

          <section className="doc-section">
            <h2>4. 자주 묻는 질문 (FAQ)</h2>
            <p>
              <strong>Q. 내 API 키가 개발자 서버로 전송되나요?</strong><br />
              A. 절대 전송되지 않습니다. 개발자 서버 자체가 존재하지 않으며, iOS는 Apple 하드웨어 Keychain(
              <code>ThisDeviceOnly</code>), macOS는 로컬 AES-256 금고에만 암호화 보관됩니다.
            </p>
            <p>
              <strong>Q. Face ID 잠금은 정확히 무엇을 보호하나요?</strong><br />
              A. API 키 자체는 Face ID를 꺼도 Apple Keychain으로 완벽히 보호됩니다. Face ID 잠금은 폰이 잠금 해제된
              상태에서 타인의 엿보기(멀티태스킹 프라이버시 커버)와 실전 주문 오조작을 막아주는 2차 보안막이며, 설정에서
              유예 시간(즉시/1분/5분/15분)을 조절할 수 있습니다.
            </p>
            <p>
              <strong>Q. &ldquo;시장가 같은 지정가&rdquo;와 &ldquo;갭 연동 지정가 청산&rdquo;은 왜 좋은가요?</strong><br />
              A. 비싼 시장가(Taker ~0.05%) 대신 Post-Only(GTX) 최우선 호가 또는 낚아채기 갭%에 지정가로 진입·청산하여
              저렴한 메이커(Maker ~0.02% 이하) 수수료를 지키는 것이 핵심입니다.
            </p>
            <p>
              <strong>Q. 핀셋 되돌리기(↩️)와 다시실행(↪️)은 어떻게 작동하나요?</strong><br />
              A. 거미줄을 여러 겹 레이어링할 때 각 배치 회차를 독립 트랜잭션으로 기억합니다. ↩️를 누르면 전체 주문이
              날아가지 않고 방금 깐 마지막 회차만 핀셋처럼 취소되며, ↪️로 즉시 복원할 수 있습니다.
            </p>
            <p>
              <strong>Q. Windows에서 처음 실행할 때 &ldquo;Windows의 PC 보호(SmartScreen)&rdquo; 파란 창이 뜨는데 안전한가요?</strong><br />
              A. 네, 안전합니다. 기업용 EV 인증서가 없는 독립 Windows 실행 파일은 최초 실행 시 SmartScreen 안내가
              1회 표시됩니다. <strong>추가 정보 → 실행</strong>을 누르시면 정상 실행되며, GitHub Releases의{' '}
              <code>SHA256SUMS.txt</code>로 파일 무결성을 직접 대조하실 수 있습니다. (macOS 빌드는 Apple 공식 공증이
              완료되어 경고 없이 즉시 실행됩니다.)
            </p>
            <p>
              <strong>Q. Pro 구독 해지나 구매 복원은 어떻게 하나요?</strong><br />
              A. 기기 변경 시 앱 <code>⚙️ 설정</code> 내 <strong>구매 복원(Restore Purchases)</strong>을 누르시면
              즉시 복구됩니다. 구독 해지는 아이폰 설정 → Apple 계정 → 구독(또는 Google Play 구독)에서 언제든 가능합니다.
            </p>
          </section>

          <section className="doc-section">
            <h2>5. 개발자 직접 문의</h2>
            <p>
              버그 제보, API 연결 문의, 기능 제안은 사용 중인 기기/OS 정보와 함께 아래 이메일로 보내주시면 빠르게
              확인해 드리겠습니다.
            </p>
            <div style={{ marginTop: '0.8rem' }}>
              <a href="mailto:hundeok@naver.com?subject=%5BTRADE%20SNIPER%20%EB%AC%B8%EC%9D%98%5D%20" className="retro-btn">
                ✉️ 고객지원 이메일: hundeok@naver.com
              </a>
            </div>
          </section>
        </>
      )}
    </RetroShell>
  );
}
