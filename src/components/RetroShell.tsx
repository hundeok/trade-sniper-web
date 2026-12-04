'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLang } from '@/lib/i18n';

interface RetroShellProps {
  titleText?: string;
  badgeText?: string;
  children: React.ReactNode;
  onTitleControlClick?: () => void;
}

export default function RetroShell({
  titleText = 'TRADE_SNIPER.app',
  badgeText = 'v2.0 LIVE',
  children,
  onTitleControlClick,
}: RetroShellProps) {
  const { lang, toggleLang } = useLang();
  const pathname = usePathname();

  const navItems = [
    { href: '/', en: 'HOME', ko: '홈' },
    { href: '/support', en: 'GUIDE & SUPPORT', ko: '가이드 · 고객지원' },
    { href: '/privacy', en: 'PRIVACY', ko: '개인정보처리방침' },
    { href: '/terms', en: 'TERMS', ko: '이용약관' },
  ];

  return (
    <main style={{ minHeight: '100vh', padding: '1.5rem 1rem', position: 'relative' }}>
      {/* ============================================================ */}
      {/* Floating Retro Mascots (Left & Right) */}
      {/* ============================================================ */}

      {/* Mascot Left 1: Pixel Sniper Crosshair with neon orange target center */}
      <div className="mascot-left-1" aria-hidden="true">
        <svg width="78" height="78" viewBox="0 0 16 16">
          <path
            d="M7 0h2v3H7V0zm0 13h2v3H7v-3zM0 7h3v2H0V7zm13 0h3v2h-3V7zM5 3h6v2H5V3zm-2 2h2v6H3V5zm10 0h-2v6h2V5zm-8 6h6v2H5v-2z"
            fill="var(--border-color)"
          />
          <path d="M7 7h2v2H7V7z" fill="var(--neon-orange)" />
        </svg>
      </div>

      {/* Mascot Left 2: Pixel Bullish Candlestick in neon green */}
      <div className="mascot-left-2" aria-hidden="true">
        <svg width="68" height="68" viewBox="0 0 16 16" fill="var(--neon-green)">
          <path d="M7 0h2v3H7V0zm-3 3h8v9H4V3zm3 9h2v4H7v-4zm-4-4h2v2H3V8zm10-2h2v2h-2V6z" />
        </svg>
      </div>

      {/* Mascot Right 1: Pixel Rocket (To The Moon) with neon orange flames */}
      <div className="mascot-right-1" aria-hidden="true">
        <svg width="76" height="76" viewBox="0 0 16 16">
          <path
            d="M7 1h2v2H7V1zm-1 2h4v2H6V3zm-1 2h6v4H5V5zm-2 4h10v2H3V9zm-1 2h2v3H2v-3zm10 0h2v3h-2v-3z"
            fill="var(--border-color)"
          />
          <path d="M7 11h2v2H7v-2zm-1 2h4v2H6v-2z" fill="var(--neon-orange)" />
        </svg>
      </div>

      {/* Mascot Right 2: Pixel Diamond Hands in neon green */}
      <div className="mascot-right-2" aria-hidden="true">
        <svg width="72" height="72" viewBox="0 0 16 16" fill="var(--neon-green)">
          <path d="M4 2h8v2H4V2zm-2 2h12v2H2V4zm-1 2h14v2H1V6zm2 2h10v2H3V8zm2 2h6v2H5v-2zm2 2h2v2H7v-2z" />
        </svg>
      </div>

      {/* ============================================================ */}
      {/* Main Mac Window Container */}
      {/* ============================================================ */}
      <div className="mac-window">
        {/* Title Bar */}
        <div className="mac-titlebar">
          <div className="mac-controls">
            <div
              className="mac-btn-box"
              onClick={onTitleControlClick}
              title="TRADE SNIPER"
            />
            <div className="mac-btn-box" />
          </div>

          <Link href="/" className="mac-titlebar-title" style={{ textDecoration: 'none', color: 'inherit' }}>
            {titleText} <span className="retro-badge-neon">{badgeText}</span>
          </Link>

          <div className="mac-controls">
            {/* Retro EN / KO Language Toggle */}
            <button
              className="lang-toggle-btn"
              onClick={toggleLang}
              title="Toggle Language (EN / KO)"
              type="button"
            >
              <span className={lang === 'en' ? 'lang-active' : 'lang-inactive'}>EN</span>
              <span className="lang-slash">/</span>
              <span className={lang === 'ko' ? 'lang-active' : 'lang-inactive'}>KO</span>
            </button>
            <div className="mac-btn-box" />
          </div>
        </div>

        {/* Classic Mac Menu Bar (Navigation) */}
        <nav className="mac-menubar" aria-label="Main Navigation">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`mac-menu-link ${isActive ? 'mac-menu-link-active' : ''}`}
              >
                {lang === 'en' ? item.en : item.ko}
              </Link>
            );
          })}
        </nav>

        {/* Content */}
        <div className="mac-content">
          {children}

          {/* Shared Footer */}
          <footer className="mac-footer">
            <div className="footer-links">
              <Link href="/">{lang === 'en' ? 'Home' : '홈'}</Link>
              <span>·</span>
              <Link href="/support">{lang === 'en' ? 'Guide & Support' : '가이드 · 고객지원'}</Link>
              <span>·</span>
              <Link href="/privacy">{lang === 'en' ? 'Privacy Policy' : '개인정보처리방침'}</Link>
              <span>·</span>
              <Link href="/terms">{lang === 'en' ? 'Terms of Service' : '이용약관'}</Link>
              <span>·</span>
              <a href="mailto:hundeok@naver.com">hundeok@naver.com</a>
            </div>
            <p>TRADE SNIPER © 2026 HUNDEOK CHO. ALL RIGHTS RESERVED.</p>
            <p style={{ marginTop: '4px', opacity: 0.72 }}>
              {lang === 'en'
                ? 'NON-CUSTODIAL EXECUTION UTILITY. ZERO BACKEND SERVER. TRADE RESPONSIBLY.'
                : '비수탁(Non-custodial) 개인용 API 실행 유틸리티 · 외부 서버 없음 · 책임감 있게 매매하세요.'}
            </p>
          </footer>
        </div>
      </div>
    </main>
  );
}
