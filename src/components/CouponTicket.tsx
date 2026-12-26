'use client';

import { useState } from 'react';
import { Check, Eye, Scissors, X } from 'lucide-react';

interface CouponTicketProps {
  code: string;
  compact?: boolean;
  label?: string;
}

function maskCode(code: string): string {
  if (code.length <= 2) return '••••';
  return `${'•'.repeat(Math.max(4, code.length - 2))}${code.slice(-2)}`;
}

/**
 * Masked DealWallet coupon ticket: hides the full code until clicked, then reveals & copies with a Close (×) button to re-mask.
 */
export function CouponTicket({ code, compact = false, label }: CouponTicketProps) {
  const [revealed, setRevealed] = useState(false);

  async function handleRevealAndCopy(e: React.MouseEvent) {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // ignore
    }
    setRevealed(true);
  }

  function handleClose(e: React.MouseEvent) {
    e.stopPropagation();
    setRevealed(false);
  }

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        width: '100%',
      }}
    >
      <button
        type="button"
        onClick={handleRevealAndCopy}
        className="btn-gold-chip"
        style={{
          flex: 1,
          justifyContent: 'space-between',
          minHeight: compact ? '38px' : '44px',
          padding: compact ? '4px 12px' : '8px 14px',
          fontSize: compact ? '0.84rem' : '0.94rem',
          borderRadius: '12px',
          boxShadow: revealed
            ? 'inset 0 1px 0 rgba(255,255,255,0.85), 0 4px 14px rgba(0, 87, 230, 0.18)'
            : 'inset 0 1px 0 rgba(255,255,255,0.75)',
        }}
        aria-label={label ?? (revealed ? `Coupon code ${code} copied` : 'Reveal and copy coupon code')}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <Scissors size={compact ? 13 : 15} aria-hidden="true" style={{ opacity: 0.7 }} />
          <span>{revealed ? code : maskCode(code)}</span>
        </span>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            fontFamily: 'var(--font-sans)',
            fontSize: compact ? '0.76rem' : '0.84rem',
            fontWeight: 800,
          }}
        >
          {revealed ? (
            <>
              <Check size={14} aria-hidden="true" />
              Copied!
            </>
          ) : (
            <>
              <Eye size={14} aria-hidden="true" />
              Show Code
            </>
          )}
        </span>
      </button>

      {revealed && (
        <button
          type="button"
          onClick={handleClose}
          className="btn-quiet"
          aria-label="Hide coupon code"
          title="Close & hide code"
          style={{
            minHeight: compact ? '38px' : '44px',
            minWidth: compact ? '38px' : '44px',
            padding: 0,
            borderRadius: '12px',
            flexShrink: 0,
          }}
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}

      <div className="sr-only" aria-live="polite">
        {revealed ? `Coupon code ${code} revealed and copied to clipboard.` : ''}
      </div>
    </div>
  );
}
