'use client';

import { ShieldCheck } from 'lucide-react';

export type ConsentChoice = 'accepted' | 'rejected' | null;

export function getStoredConsent(): ConsentChoice {
  try {
    const val = localStorage.getItem('dw-analytics-consent');
    if (val === 'accepted' || val === 'rejected') return val;
  } catch {
    // ignore
  }
  return null;
}

export function hasAnalyticsConsent(): boolean {
  return getStoredConsent() === 'accepted';
}

interface CookieConsentProps {
  visible: boolean;
  onAccept: () => void;
  onReject: () => void;
  onOpenPrivacy: () => void;
}

export function CookieConsent({ visible, onAccept, onReject, onOpenPrivacy }: CookieConsentProps) {
  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie and analytics consent"
      className="gloss-surface"
      style={{
        position: 'fixed',
        bottom: '16px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'min(720px, calc(100vw - 24px))',
        zIndex: 180,
        padding: '18px 20px',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '14px',
        borderColor: 'var(--border-strong)',
      }}
    >
      <div style={{ flex: '1 1 300px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, marginBottom: '4px' }}>
          <ShieldCheck size={18} style={{ color: 'var(--ink-accent)' }} aria-hidden="true" />
          <span>Your privacy choice</span>
        </div>
        <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
          We only start analytics if you accept. Choosing <strong>Reject all</strong> keeps analytics completely off.{' '}
          <a
            href="/privacy"
            onClick={(e) => {
              e.preventDefault();
              onOpenPrivacy();
            }}
          >
            Read Privacy Policy
          </a>
        </p>
      </div>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button type="button" className="btn-quiet" onClick={onReject}>
          Reject all
        </button>
        <button type="button" className="btn-primary" onClick={onAccept}>
          Accept all
        </button>
      </div>
    </aside>
  );
}
