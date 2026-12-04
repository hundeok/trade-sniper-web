'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import RetroShell from '@/components/RetroShell';
import { useLang } from '@/lib/i18n';
import releaseMeta from '@/lib/release-meta.json';

// ============================================================================
// 🚀 스토어 출시 / 공개 배포 링크 (release-meta.json 자동 동기화)
// ============================================================================
const PLATFORM_LINKS = {
  ios: '',     // App Store 출시 즉시 URL 입력 (예: "https://apps.apple.com/app/id...")
  android: '', // Google Play 출시 즉시 URL 입력
  mac: releaseMeta.mac.ready ? releaseMeta.mac.url : '',
  win: releaseMeta.win.ready ? releaseMeta.win.url : '',
};

type PlatformKey = keyof typeof PLATFORM_LINKS;

const copy = {
  en: {
    statusRight: 'MULTI-PLATFORM · ZERO SERVER',
    heroTag: 'Zero Screen Clutter. Zero Backend Server.\nThe All-in-One Futures Scalping Cockpit.',
    heroSub:
      'Tired of lagging web dashboards when volatility explodes? TRADE SNIPER is a native, non-custodial execution cockpit for iOS and macOS — built for scalpers who demand maker-fee speed, 5-style Spider-Net grids, and local Keychain/AES-256 security.',
    pill1: '⚡ SUB-10MS EXECUTION',
    pill2: '🎯 SNIPE & 5-STYLE SPIDER GRID',
    pill3: '🛡️ ZERO-SERVER LOCAL VAULT',
    pill4: '📱 iOS · macOS ALL-IN-ONE',
    secWeapons: 'CORE EXECUTION & PLATFORM ARCHITECTURE',
    secWeaponsTag: '🟠 EXECUTION  ·  🟢 PLATFORM',
    card1Title: 'Cross-Platform Cockpit',
    card1Desc:
      '425×550 golden-ratio macOS desktop terminal plus native SwiftUI iOS app with 15-timeframe live WebSocket candle charts, avg-price lines, and order overlays.',
    card2Title: 'Snipe Limit & 4-Step Maker Exit',
    card2Desc:
      'Catch violent wicks with 0.01%–30% gap sniping. Scale out with 10% / 25% / 50% / 100% pure maker exits synced directly to your snipe gap percentage.',
    card3Title: 'Market-Speed Maker & Split Stops',
    card3Desc:
      'Inject Post-Only top-of-book orders for instant fills at maker rates. Defend positions with Entry-Price or Mark-Price stops and independent 100/50/25/10% split layering.',
    card4Title: '5-Style Spider-Net & Pinpoint Undo',
    card4Desc:
      'Deploy Ladder, 3-Tier, Accel, Floor, or Sand grids in one tap. Shift live nets in-place without cancel-storms, and step back layer-by-layer with pinpoint Undo/Redo (↩️/↪️).',
    card5Title: '100% Zero-Server Security Vault',
    card5Desc:
      'Non-custodial by design. No developer backend ever touches your API keys — encrypted exclusively on-device via Apple Keychain + Face ID (iOS) or AES-256 Vault (macOS).',
    card6Title: 'Binance & Bybit + AI Trade Audit',
    card6Desc:
      'Switch between Binance Futures and Bybit V5 (Crypto & TradFi) with isolated per-symbol presets, plus 7d–5y AI-ready trade reports and raw CSV export.',
    secFlow: 'HOW IT WORKS (30-SECOND START)',
    secFlowTag: 'NO ACCOUNT SIGN-UP REQUIRED',
    step1Title: 'Instant DEMO Sandbox',
    step1Desc:
      'Launch the app and test every maker entry, Spider-Net style, Undo/Redo, and split exit immediately in DEMO mode — zero API key required.',
    step2Title: 'Device-Only API Key Setup',
    step2Desc:
      'Create a Futures-only API key on Binance or Bybit (Withdrawals OFF) and store it strictly in your device Keychain or encrypted local vault.',
    step3Title: 'Snipe & Layer at Maker Rates',
    step3Desc:
      'Connect directly from your device to exchange WebSockets & REST APIs with zero middleman server, zero latency penalty, and zero telemetry.',
    secPricing: 'SIMPLE, TRANSPARENT PLANS (iOS / MOBILE)',
    secPricingTag: 'STOREKIT 2 · NO SUBSCRIPTION SERVER',
    freeTier: 'FREE TIER',
    freeBadge: 'FOREVER FREE',
    freePrice: '$0  /  ₩0',
    freeItems: [
      '✓ Unlimited DEMO Paper Trading (All Features)',
      '✓ Real-Time WebSocket Candle Chart (15 Timeframes)',
      '✓ LIVE API Basic Maker Entry & Exit',
      '✓ 100% Local Apple Keychain + Face ID Security',
      '✓ Light (macOS Heritage) / Dark / System Themes',
    ],
    proTier: 'TRADE SNIPER PRO',
    proBadge: 'FULL ARSENAL',
    proPrice: 'Monthly $5.99 (₩7,900)  ·  Yearly $39.99 (₩59,000 · 7d Trial)\nLifetime License $89.99 (₩129,000)',
    proItems: [
      '★ All 5 Spider-Net Grid Styles (Ladder · 3-Tier · Accel · Floor · Sand)',
      '★ In-Place Net Shift Up/Down (No Order Evaporation)',
      '★ Pinpoint Layer-by-Layer Undo / Redo (↩️ / ↪️)',
      '★ Entry / Mark Split Stop-Loss Layering (100/50/25/10%)',
      '★ Full Multi-Exchange Access (Binance Futures + Bybit V5)',
    ],
    ctaTitle: 'ALL-IN-ONE PLATFORM HUB',
    ctaDesc:
      'Native speed across mobile and desktop. Choose your platform below or check our Guide & Support page.',
    iosLabel: 'App Store (iOS)',
    iosSub: 'TestFlight Active · Launch Soon',
    androidLabel: 'Google Play',
    androidSub: 'Android Roadmap',
    macLabel: 'macOS Desktop',
    macSub: 'Apple Silicon · Notarized v2.0',
    winLabel: 'Windows x64',
    winSub: 'Desktop Pipeline',
    kofiBtn: 'Buy Me a Coffee (Ko-fi)',
    supportLink: 'Need help setting up API keys or reading our Privacy Policy?',
    supportBtn: 'Open Guide & Support →',
    modalHeader: 'SYSTEM NOTICE: PLATFORM RELEASE PIPELINE',
    modalConfirm: '[ CONFIRM ]',
    modalPlatformInfo: {
      ios: {
        title: '📱 TRADE SNIPER for iOS (App Store)',
        desc: 'Native SwiftUI build is live on Apple TestFlight and currently in final StoreKit 2 & App Store review prep.\nOfficial App Store link will activate here upon approval.',
        specs: [
          '• Bundle ID: com.hundeok.tradesniper',
          '• Security: Apple Keychain + Face ID Grace Lock',
          '• Exchanges: Binance Futures & Bybit V5 Direct',
        ],
      },
      android: {
        title: '🤖 TRADE SNIPER for Android (Google Play)',
        desc: 'Native Kotlin / Jetpack Compose port is scheduled right after the iOS App Store release, bringing the exact same 5-style Spider-Net and zero-server vault to Android.',
        specs: [
          '• Status: Scheduled Next Platform Release',
          '• Security: Android Keystore + BiometricPrompt',
          '• Contact: hundeok@naver.com',
        ],
      },
      mac: {
        title: '💻 TRADE SNIPER for macOS (Apple Silicon)',
        desc: 'Apple Notarized v2.0 desktop build is verified in live trading. Public clean-room installer package (without personal presets) is being finalized for direct download.',
        specs: [
          '• Version: v2.0 (Apple Silicon ARM64)',
          '• Security: Hardened Runtime & Apple Notarized',
          '• Features: 425×550 Cockpit, Hotkeys, AI Audit CSV',
        ],
      },
      win: {
        title: '🪟 TRADE SNIPER for Windows (x64)',
        desc: 'Windows desktop packaging pipeline is planned following the macOS public release and iOS App Store launch.',
        specs: [
          '• Target: Windows 10 / 11 (x64)',
          '• Security: 100% Local AES-256 Vault',
          '• Contact: hundeok@naver.com',
        ],
      },
    },
  },
  ko: {
    statusRight: '멀티 플랫폼 · 서버 0% 비수탁',
    heroTag: '차트를 가리지 않는 초경량 스캘핑 콕핏.\n외부 서버 없는 100% 로컬 선물 트레이딩 터미널.',
    heroSub:
      '변동성 폭발할 때 버벅이는 무거운 웹 화면에 지치셨나요? TRADE SNIPER는 iOS와 macOS에서 0.01초 메이커 체결, 5대 거미줄 스타일, 핀셋 Undo/Redo, 그리고 기기 전용 Keychain/AES-256 보안을 제공하는 네이티브 스캘퍼 전용 터미널입니다.',
    pill1: '⚡ 0.01초 초저지연 체결',
    pill2: '🎯 낚아채기 & 5대 거미줄',
    pill3: '🛡️ 서버 0% 로컬 보안 금고',
    pill4: '📱 iOS · macOS 올인원',
    secWeapons: '핵심 실전 무기 & 플랫폼 아키텍처',
    secWeaponsTag: '🟠 실전 무기  ·  🟢 플랫폼/보안',
    card1Title: '크로스 플랫폼 스캘핑 콕핏',
    card1Desc:
      '차트 옆에 밀착되는 425×550 macOS 데스크탑과 15개 타임프레임 실시간 WebSocket 캔들 차트·평단선·주문선이 통합된 SwiftUI 네이티브 iOS 앱을 제공합니다.',
    card2Title: '낚아채기 & 4분할 메이커 청산',
    card2Desc:
      '0.01%~30% 퍼센트 갭으로 급락·급등 꼬리를 낚아챕니다. 10% / 25% / 50% / 100% 4분할 청산 시 낚아채기 갭과 연동해 100% 순수 메이커 수수료로 익절합니다.',
    card3Title: '시장가급 1호가 메이커 & 분할 스탑',
    card3Desc:
      '최우선 호가(Post-Only)로 즉시 체결을 노려 비싼 테이커 수수료를 아낍니다. 평단·현재가 스탑에 독립 비중(100/50/25/10%) 적층 방어까지 지원합니다.',
    card4Title: '거미줄 5대 스타일 & 핀셋 Undo/Redo',
    card4Desc:
      '균등·3단·가속·바닥·샌드 5가지 패턴으로 그물을 한 방에 투하합니다. 취소 없는 제자리 그물 이동과 회차별 핀셋 되돌리기/다시실행(↩️/↪️)으로 정교하게 레이어링하세요.',
    card5Title: '100% Zero-Server 로컬 보안 금고',
    card5Desc:
      '비수탁(Non-custodial) 구조로 개발자 서버가 존재하지 않습니다. API 키는 iOS Apple Keychain + Face ID 또는 macOS AES-256 로컬 금고에만 암호화 저장됩니다.',
    card6Title: '바이낸스·바이비트 듀얼 & AI 매매분석',
    card6Desc:
      '바이낸스 선물과 바이비트 V5(코인·미국주식 TradFi)를 종목별 독립 설정으로 즉시 전환하고, 7일~5년 장기 매매분석 리포트와 CSV를 1초 만에 추출합니다.',
    secFlow: '30초 실전 시작 워크플로우',
    secFlowTag: '회원가입 없음 · 즉시 실행',
    step1Title: 'API 없이 DEMO 즉시 체험',
    step1Desc:
      '앱을 켜자마자 DEMO 모의투자 모드에서 메이커 진입, 5대 거미줄, 핀셋 Undo/Redo, 4분할 청산까지 모든 손맛을 먼저 체험하세요.',
    step2Title: '출금 OFF API 키 기기 저장',
    step2Desc:
      '바이낸스·바이비트에서 출금 권한을 끈 선물 전용 API 키를 발급해 내 기기 Keychain 또는 로컬 암호화 금고에만 안전하게 보관합니다.',
    step3Title: '기기 ↔ 거래소 0.01초 직결 매매',
    step3Desc:
      '중간 서버를 거치지 않고 내 기기에서 거래소 WebSocket·REST 서버로 직접 통신하여, 최저 지연시간과 완벽한 프라이버시를 동시에 확보합니다.',
    secPricing: '명확한 요금제 구성 (iOS / 모바일)',
    secPricingTag: 'APPLE STOREKIT 2 · 공식 인앱결제',
    freeTier: '무료 (FREE)',
    freeBadge: '평생 무료',
    freePrice: '₩0  /  $0',
    freeItems: [
      '✓ DEMO 모의투자 전 기능 무제한 체험',
      '✓ 실시간 WebSocket 캔들 차트 (15개 타임프레임)',
      '✓ LIVE 실전 기본 단일 메이커 진입 & 청산',
      '✓ 100% 로컬 Apple Keychain + Face ID 보안 잠금',
      '✓ 라이트(macOS 컬러 계승) · 다크 · 시스템 테마',
    ],
    proTier: 'TRADE SNIPER PRO',
    proBadge: '풀 아스널',
    proPrice: '월간 ₩7,900 ($5.99)  ·  연간 ₩59,000 ($39.99 · 7일 무료)\n평생 소장권 ₩129,000 ($89.99)',
    proItems: [
      '★ 거미줄 5대 스타일 전체 해금 (균등·3단·가속·바닥·샌드)',
      '★ 주문 증발 없는 제자리 그물 올리기 / 내리기',
      '★ 회차별 핀셋 Undo / Redo (↩️ / ↪️) 엔진',
      '★ 평단 · 현재가 분할 적층 스탑 (100/50/25/10%)',
      '★ 바이낸스 선물 + 바이비트 V5 멀티 거래소 완전 지원',
    ],
    ctaTitle: '올인원 멀티플랫폼 다운로드 허브',
    ctaDesc:
      '모바일과 데스크탑 어디서나 네이티브의 압도적 속도감을 경험하세요. 플랫폼별 출시 및 다운로드 상태를 확인할 수 있습니다.',
    iosLabel: 'App Store (iOS)',
    iosSub: 'TestFlight 가동 중 · 곧 정식 출시',
    androidLabel: 'Google Play',
    androidSub: 'Android 출시 예정',
    macLabel: 'macOS 데스크탑',
    macSub: 'Apple Silicon · 공증 v2.0',
    winLabel: 'Windows x64',
    winSub: '데스크탑 배포 예정',
    kofiBtn: '개발자 커피 후원하기 (Ko-fi)',
    supportLink: 'API 키 안전 발급 방법이나 개인정보 보호 정책이 궁금하신가요?',
    supportBtn: '가이드 · 고객지원 보기 →',
    modalHeader: '시스템 알림: 플랫폼 릴리즈 파이프라인',
    modalConfirm: '[ 확인 (CONFIRM) ]',
    modalPlatformInfo: {
      ios: {
        title: '📱 TRADE SNIPER for iOS (App Store)',
        desc: 'SwiftUI 네이티브 앱이 Apple TestFlight에서 실계좌 검증을 마쳤으며, 현재 StoreKit 2 유료화 및 App Store 정식 심사 마무리 단계입니다.\n승인 즉시 이 버튼이 App Store 공식 페이지로 연결됩니다.',
        specs: [
          '• 번들 ID: com.hundeok.tradesniper',
          '• 보안: Apple Keychain + Face ID 유예 잠금',
          '• 거래소: Binance Futures & Bybit V5 직접 연동',
        ],
      },
      android: {
        title: '🤖 TRADE SNIPER for Android (Google Play)',
        desc: 'iOS App Store 정식 출시 직후 Kotlin / Jetpack Compose 네이티브 버전으로 이식하여, 동일한 5대 거미줄과 로컬 보안 금고를 Google Play에 선보일 예정입니다.',
        specs: [
          '• 상태: 차기 플랫폼 출시 로드맵 확정',
          '• 보안: Android Keystore + 생체인증 잠금',
          '• 문의: hundeok@naver.com',
        ],
      },
      mac: {
        title: '💻 TRADE SNIPER for macOS (Apple Silicon)',
        desc: 'Apple 공식 공증(Notarized) v2.0 데스크탑 앱의 실전 검증이 완료되었습니다. 일반 사용자용 클린 설치 패키지(개인 키 미포함) 마무리 후 다운로드가 열립니다.',
        specs: [
          '• 버전: v2.0 (Apple Silicon ARM64)',
          '• 보안: Hardened Runtime & Apple Notarized',
          '• 주요기능: 425×550 콕핏, 단축키, AI 매매분석 CSV',
        ],
      },
      win: {
        title: '🪟 TRADE SNIPER for Windows (x64)',
        desc: 'macOS 공개 패키지 및 iOS App Store 정식 출시 이후 Windows x64 데스크탑 빌드가 순차 공개될 예정입니다.',
        specs: [
          '• 지원 환경: Windows 10 / 11 (x64)',
          '• 보안: 100% 로컬 AES-256 암호화 볼트',
          '• 문의: hundeok@naver.com',
        ],
      },
    },
  },
};

export default function Home() {
  const { lang } = useLang();
  const [showModal, setShowModal] = useState(false);
  const [targetPlatform, setTargetPlatform] = useState<PlatformKey>('ios');

  const cur = copy[lang];

  const handlePlatformClick = (platform: PlatformKey) => {
    const url = PLATFORM_LINKS[platform];
    if (url) {
      if (url.startsWith('http')) {
        window.open(url, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = url;
      }
    } else {
      setTargetPlatform(platform);
      setShowModal(true);
    }
  };

  const modalData = cur.modalPlatformInfo[targetPlatform];

  return (
    <RetroShell
      titleText="TRADE_SNIPER.app"
      badgeText="v2.0 · iOS & MAC"
      onTitleControlClick={() => {
        setTargetPlatform('ios');
        setShowModal(true);
      }}
    >
      {/* Status Bar */}
      <div className="retro-status-bar">
        <div className="status-indicator">
          <span className="pulse-dot" />
          {lang === 'en' ? (
            <span>
              SYSTEM:{' '}
              <span style={{ color: '#c27803', fontWeight: 700 }}>BINANCE</span> &amp;{' '}
              <span style={{ color: '#ea580c', fontWeight: 700 }}>BYBIT</span> FUTURES ENGINE LIVE
            </span>
          ) : (
            <span>
              시스템:{' '}
              <span style={{ color: '#c27803', fontWeight: 700 }}>바이낸스</span> &amp;{' '}
              <span style={{ color: '#ea580c', fontWeight: 700 }}>바이비트</span> 선물 엔진 가동 중
            </span>
          )}
        </div>
        <div>
          <span style={{ color: '#16a34a', fontWeight: 700 }}>{cur.statusRight}</span>
        </div>
      </div>

      {/* Hero Section */}
      <div className="hero-box">
        <div className="hero-logo-frame">
          <Image
            src="/logo.jpg"
            alt="TRADE SNIPER Logo"
            width={800}
            height={800}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            priority
          />
        </div>

        <h1 className="hero-tagline" style={{ whiteSpace: 'pre-line' }}>
          {cur.heroTag}
        </h1>

        <p className="hero-subtext">{cur.heroSub}</p>

        <div className="specs-bar">
          <span className="spec-pill spec-pill-orange">{cur.pill1}</span>
          <span className="spec-pill spec-pill-orange">{cur.pill2}</span>
          <span className="spec-pill spec-pill-green">{cur.pill3}</span>
          <span className="spec-pill spec-pill-green">{cur.pill4}</span>
        </div>
      </div>

      {/* Section 1: 6 Core Weapons (비정형 컬러 체계 유지: 외적=네온그린, 내적=네온오렌지) */}
      <div className="section-heading">
        <h2>{cur.secWeapons}</h2>
        <span className="section-tag">{cur.secWeaponsTag}</span>
      </div>

      <div className="features-grid">
        {/* 1. 외적: 크로스 플랫폼 콕핏 (네온그린) */}
        <div className="feature-card card-accent-green">
          <div className="feature-card-header">
            <span>📐</span> {cur.card1Title}
          </div>
          <div className="feature-card-body">{cur.card1Desc}</div>
        </div>

        {/* 2. 내적: 낚아채기 & 4분할 메이커 청산 (네온오렌지) */}
        <div className="feature-card card-accent-orange">
          <div className="feature-card-header">
            <span>🎯</span> {cur.card2Title}
          </div>
          <div className="feature-card-body">{cur.card2Desc}</div>
        </div>

        {/* 3. 내적: 시장가급 1호가 메이커 & 분할 스탑 (네온오렌지) */}
        <div className="feature-card card-accent-orange">
          <div className="feature-card-header">
            <span>⚡</span> {cur.card3Title}
          </div>
          <div className="feature-card-body">{cur.card3Desc}</div>
        </div>

        {/* 4. 내적: 거미줄 5대 스타일 & 핀셋 Undo/Redo (네온오렌지) */}
        <div className="feature-card card-accent-orange">
          <div className="feature-card-header">
            <span>🕸️</span> {cur.card4Title}
          </div>
          <div className="feature-card-body">{cur.card4Desc}</div>
        </div>

        {/* 5. 외적: 100% Zero-Server 보안 금고 (네온그린) */}
        <div className="feature-card card-accent-green">
          <div className="feature-card-header">
            <span>🛡️</span> {cur.card5Title}
          </div>
          <div className="feature-card-body">{cur.card5Desc}</div>
        </div>

        {/* 6. 외적: 바이낸스 & 바이비트 듀얼 + AI 매매분석 (네온그린) */}
        <div className="feature-card card-accent-green">
          <div className="feature-card-header">
            <span>🔄</span> {cur.card6Title}
          </div>
          <div className="feature-card-body">{cur.card6Desc}</div>
        </div>
      </div>

      {/* Section 2: 3-Step Workflow */}
      <div className="section-heading">
        <h2>{cur.secFlow}</h2>
        <span className="section-tag">{cur.secFlowTag}</span>
      </div>

      <div className="workflow-grid">
        <div className="workflow-step">
          <span className="workflow-num">STEP 01</span>
          <div className="workflow-title">{cur.step1Title}</div>
          <div className="workflow-desc">{cur.step1Desc}</div>
        </div>
        <div className="workflow-step">
          <span className="workflow-num">STEP 02</span>
          <div className="workflow-title">{cur.step2Title}</div>
          <div className="workflow-desc">{cur.step2Desc}</div>
        </div>
        <div className="workflow-step">
          <span className="workflow-num">STEP 03</span>
          <div className="workflow-title">{cur.step3Title}</div>
          <div className="workflow-desc">{cur.step3Desc}</div>
        </div>
      </div>

      {/* Section 3: Pricing (Free vs Pro) */}
      <div className="section-heading">
        <h2>{cur.secPricing}</h2>
        <span className="section-tag">{cur.secPricingTag}</span>
      </div>

      <div className="pricing-grid">
        <div className="pricing-card pricing-card-free">
          <div>
            <div className="pricing-header">
              <span className="pricing-tier">{cur.freeTier}</span>
              <span className="retro-badge-neon" style={{ marginLeft: 0 }}>
                {cur.freeBadge}
              </span>
            </div>
            <div className="pricing-price">{cur.freePrice}</div>
            <ul className="pricing-list">
              {cur.freeItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pricing-card pricing-card-pro">
          <div>
            <div className="pricing-header">
              <span className="pricing-tier">{cur.proTier}</span>
              <span className="retro-badge-orange">{cur.proBadge}</span>
            </div>
            <div className="pricing-price" style={{ whiteSpace: 'pre-line', fontSize: '0.88rem' }}>
              {cur.proPrice}
            </div>
            <ul className="pricing-list">
              {cur.proItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Section 4: All-in-One Download Hub */}
      <div className="cta-container">
        <div className="cta-title">{cur.ctaTitle}</div>
        <p className="cta-desc">{cur.ctaDesc}</p>

        <div className="platform-grid">
          {/* 1. macOS Desktop (LIVE · Apple Notarized) */}
          <a
            href={releaseMeta.mac.url}
            className="store-btn store-btn-live-mac"
            download
          >
            <div className="store-btn-left">
              <div className="store-icon-box" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="#111111">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.63-.78 1.07-1.86.95-2.94-1 .04-2.17.67-2.85 1.46-.59.69-1.11 1.8-1 2.86 1.12.09 2.24-.57 2.9-1.38z" />
                </svg>
              </div>
              <div>
                <span className="store-btn-eyebrow">
                  {lang === 'en' ? 'DIRECT DOWNLOAD · APPLE SILICON' : '즉시 다운로드 · 애플 실리콘'}
                </span>
                <span className="store-btn-main">
                  {lang === 'en' ? 'macOS Desktop' : 'macOS 데스크탑'}
                </span>
                <span className="store-btn-meta">
                  {releaseMeta.version} · {releaseMeta.mac.sizeMB} · Notarized
                </span>
              </div>
            </div>
            <span className="store-pill store-pill-live">LIVE</span>
          </a>

          {/* 2. Windows x64 Desktop (LIVE · Portable ZIP) */}
          <a
            href={releaseMeta.win.url}
            className="store-btn store-btn-live-win"
            download
          >
            <div className="store-btn-left">
              <div className="store-icon-box" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <rect x="1" y="1" width="10.2" height="10.2" fill="#0078D4" />
                  <rect x="12.8" y="1" width="10.2" height="10.2" fill="#0078D4" />
                  <rect x="1" y="12.8" width="10.2" height="10.2" fill="#0078D4" />
                  <rect x="12.8" y="12.8" width="10.2" height="10.2" fill="#0078D4" />
                </svg>
              </div>
              <div>
                <span className="store-btn-eyebrow">
                  {lang === 'en' ? 'DIRECT DOWNLOAD · WIN 10/11 x64' : '즉시 다운로드 · 윈도우 x64'}
                </span>
                <span className="store-btn-main">
                  {lang === 'en' ? 'Windows Desktop' : 'Windows 데스크탑'}
                </span>
                <span className="store-btn-meta">
                  {releaseMeta.version} · {releaseMeta.win.sizeMB} · Portable ZIP
                </span>
              </div>
            </div>
            <span className="store-pill store-pill-live">LIVE</span>
          </a>

          {/* 3. Apple App Store (iOS) */}
          <button
            type="button"
            className="store-btn store-btn-ios"
            onClick={() => handlePlatformClick('ios')}
          >
            <div className="store-btn-left">
              <div className="store-icon-box" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="#FFFFFF">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.63-.78 1.07-1.86.95-2.94-1 .04-2.17.67-2.85 1.46-.59.69-1.11 1.8-1 2.86 1.12.09 2.24-.57 2.9-1.38z" />
                </svg>
              </div>
              <div>
                <span className="store-btn-eyebrow">Download on the</span>
                <span className="store-btn-main">App Store</span>
                <span className="store-btn-meta">
                  {lang === 'en' ? 'iPhone · SwiftUI Native' : 'iPhone · 네이티브 출시 임박'}
                </span>
              </div>
            </div>
            <span className="store-pill store-pill-beta">TESTFLIGHT</span>
          </button>

          {/* 4. Google Play (Android) */}
          <button
            type="button"
            className="store-btn store-btn-android"
            onClick={() => handlePlatformClick('android')}
          >
            <div className="store-btn-left">
              <div className="store-icon-box" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M3.6 2.3C3.2 2.7 3 3.3 3 4.1v15.8c0 .8.2 1.4.6 1.8l.1.1 8.9-8.9v-.2L3.7 2.2l-.1.1z" fill="#4285F4" />
                  <path d="M15.6 15.8l-3-3v-.2l3-3 .1.1 3.5 2c1 .6 1 1.5 0 2.1l-3.5 2-.1 0z" fill="#FBBC05" />
                  <path d="M15.7 15.7L12.6 12.6 3.6 21.6c.3.4.9.4 1.6 0l10.5-5.9z" fill="#EA4335" />
                  <path d="M15.7 9.5L5.2 3.6c-.7-.4-1.3-.3-1.6 0l9 9 3.1-3.1z" fill="#34A853" />
                </svg>
              </div>
              <div>
                <span className="store-btn-eyebrow">GET IT ON</span>
                <span className="store-btn-main">Google Play</span>
                <span className="store-btn-meta">
                  {lang === 'en' ? 'Android · Kotlin Roadmap' : 'Android · 출시 예정'}
                </span>
              </div>
            </div>
            <span className="store-pill store-pill-soon">SOON</span>
          </button>
        </div>

        {/* Release Integrity & Quick OS Run Note */}
        <div className="release-meta-strip">
          <div>
            <strong>{releaseMeta.version}</strong> ({releaseMeta.releasedAt}) ·{' '}
            {lang === 'en' ? 'Zero Embedded Credentials · ' : '내장 API 키 0% 클린 빌드 · '}
            <a href={releaseMeta.checksumsUrl} target="_blank" rel="noopener noreferrer">
              SHA256SUMS.txt
            </a>{' '}
            ·{' '}
            <a href={releaseMeta.releasesUrl} target="_blank" rel="noopener noreferrer">
              {lang === 'en' ? 'GitHub Releases ↗' : '전체 릴리즈 보기 ↗'}
            </a>
          </div>
          <div style={{ marginTop: '3px', opacity: 0.85 }}>
            {lang === 'en'
              ? 'macOS: Apple Notarized (opens instantly). Windows: Unzip & run Trade Sniper.exe — if SmartScreen appears, click More info → Run anyway.'
              : 'macOS: Apple 정식 공증 완료(경고 없이 즉시 실행) · Windows: 압축 해제 후 Trade Sniper.exe 실행 (SmartScreen 팝업 시 [추가 정보 → 실행])'}
          </div>
        </div>

        {/* Ko-fi Support Link */}
        <div className="kofi-section">
          <a
            href="https://ko-fi.com/hdcho"
            target="_blank"
            rel="noopener noreferrer"
            className="kofi-btn"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.216 6.415l-.132-.666c-.119-.597-.382-1.154-.766-1.62-.383-.465-.873-.824-1.425-1.045C17.34 2.862 16.71 2.75 16.07 2.75H4.25c-.796 0-1.559.316-2.121.879C1.566 4.191 1.25 4.954 1.25 5.75v8.5c0 1.989.79 3.897 2.197 5.303C4.853 20.96 6.761 21.75 8.75 21.75h4.5c1.989 0 3.897-.79 5.303-2.197C19.96 18.147 20.75 16.239 20.75 14.25v-2.155c.677-.282 1.272-.731 1.722-1.303.45-.572.715-1.259.768-1.984.053-.725-.098-1.452-.438-2.098-.34-.646-.864-1.166-1.51-1.503l-.076-.792zm-1.466 3.99c-.068.309-.234.586-.471.785-.238.199-.538.31-.849.31h-.68v-3.5h.68c.311 0 .611.111.849.31.237.199.403.476.471.785.068.309.034.63-.098.918-.132.288-.358.523-.642.668l-.26.724zm-4-4.655v8.5c0 1.193-.474 2.338-1.318 3.182-.844.844-1.989 1.318-3.182 1.318h-4.5c-1.193 0-2.338-.474-3.182-1.318C2.724 16.588 2.25 15.443 2.25 14.25v-8.5c0-.53.211-1.039.586-1.414.375-.375.884-.586 1.414-.586h11.82c.39 0 .77.067 1.13.197.36.13.68.33.95.59.27.26.47.58.6.93.13.35.19.73.19 1.12v.213h-4.24z" />
            </svg>
            {cur.kofiBtn}
          </a>
        </div>

        <div style={{ marginTop: '1.1rem', fontSize: '0.84rem', color: '#444' }}>
          <span>{cur.supportLink} </span>
          <Link
            href="/support"
            style={{ color: '#000', fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: '3px' }}
          >
            {cur.supportBtn}
          </Link>
        </div>
      </div>

      {/* Retro Platform Release Notice Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-window" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span>{cur.modalHeader}</span>
              <button type="button" className="modal-close" onClick={() => setShowModal(false)}>
                X
              </button>
            </div>
            <div className="modal-body">
              <p style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.8rem' }}>
                {modalData.title}
              </p>
              <p style={{ marginBottom: '1rem', color: '#333', whiteSpace: 'pre-line' }}>
                {modalData.desc}
              </p>
              <div
                style={{
                  background: '#f0f0f0',
                  border: '1px solid #111',
                  padding: '10px',
                  fontSize: '0.82rem',
                  marginBottom: '1.2rem',
                }}
              >
                {modalData.specs.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </div>
              <button
                type="button"
                className="retro-btn"
                style={{ width: '100%', padding: '10px' }}
                onClick={() => setShowModal(false)}
              >
                {cur.modalConfirm}
              </button>
            </div>
          </div>
        </div>
      )}
    </RetroShell>
  );
}
