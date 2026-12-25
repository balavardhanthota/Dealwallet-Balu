'use client';

import { AlertTriangle, RefreshCw, SearchX, WifiOff } from 'lucide-react';

interface StateFeedbackProps {
  kind: 'empty' | 'loading' | 'error' | 'offline';
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function StateFeedback({
  kind,
  title,
  description,
  actionLabel,
  onAction,
}: StateFeedbackProps) {
  if (kind === 'loading') {
    return (
      <div className="deals-grid" aria-busy="true" aria-label="Loading deals">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="gloss-surface"
            style={{ height: '380px', opacity: 0.65, padding: '18px' }}
          >
            <div style={{ height: '180px', borderRadius: '12px', background: 'var(--bg-tint-strong)' }} />
            <div style={{ height: '18px', width: '40%', marginTop: '16px', borderRadius: '6px', background: 'var(--bg-tint-strong)' }} />
            <div style={{ height: '24px', width: '85%', marginTop: '10px', borderRadius: '6px', background: 'var(--bg-tint-strong)' }} />
          </div>
        ))}
      </div>
    );
  }

  const Icon = kind === 'offline' ? WifiOff : kind === 'error' ? AlertTriangle : SearchX;

  return (
    <section
      className="gloss-surface"
      style={{
        padding: '40px 24px',
        textAlign: 'center',
        maxWidth: '560px',
        margin: '24px auto',
      }}
      role={kind === 'error' ? 'alert' : 'status'}
    >
      <div
        style={{
          width: '56px',
          height: '56px',
          margin: '0 auto 14px',
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          background: 'var(--bg-tint-strong)',
          color: 'var(--ink-accent)',
        }}
      >
        <Icon size={28} aria-hidden="true" />
      </div>
      <h2 style={{ margin: '0 0 8px', fontSize: '1.35rem' }}>{title}</h2>
      <p style={{ margin: '0 0 20px', color: 'var(--ink-secondary)' }}>{description}</p>
      {actionLabel && onAction && (
        <button type="button" className="btn-primary" onClick={onAction}>
          <RefreshCw size={16} aria-hidden="true" />
          {actionLabel}
        </button>
      )}
    </section>
  );
}
