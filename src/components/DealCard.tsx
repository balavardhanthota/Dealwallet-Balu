'use client';

import { useEffect, useState } from 'react';
import { Clock, CreditCard, ExternalLink, Flame, Sparkles, Store as StoreIcon } from 'lucide-react';
import { CouponTicket } from './CouponTicket';
import type { Deal } from '../types/deal';
import {
  formatINR,
  formatLastChecked,
  formatRealEndTime,
  getSafeStoreUrl,
  getTotalDropPercent,
} from '../utils/dealEngine';

interface DealCardProps {
  deal: Deal;
  onNavigate: (path: string) => void;
  eagerImage?: boolean;
}

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360"><rect width="600" height="360" fill="#fef3c7"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#8a5a00" font-family="sans-serif" font-size="22" font-weight="700">DealWallet</text></svg>'
  );

const SSR_REF_MS = Date.parse('2026-12-24T12:00:00+05:30');

export function DealCard({ deal, onNavigate, eagerImage = false }: DealCardProps) {
  const [imgSrc, setImgSrc] = useState(deal.imageUrl);
  const [mounted, setMounted] = useState(false);
  const [nowMs, setNowMs] = useState(SSR_REF_MS);

  useEffect(() => {
    setMounted(true);
    setNowMs(Date.now());
  }, []);

  const dropPct = getTotalDropPercent(deal);
  const savedAmount = Math.max(0, deal.originalPrice - deal.priceAfterCoupon);
  const endInfo = formatRealEndTime(deal.endsAtISO, nowMs);
  const checkedLabel = mounted ? formatLastChecked(deal.lastCheckedISO, nowMs) : 'Price checked';
  const safeStoreUrl = getSafeStoreUrl(deal.affiliateUrl);

  return (
    <article
      className="gloss-card reveal-on-scroll"
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div>
        {/* Compact Product Photo (165px tall so 2+ rows fit cleanly) */}
        <a
          href={`/deals/${deal.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`/deals/${deal.slug}`);
          }}
          style={{
            display: 'block',
            background: 'var(--bg-tint)',
            borderBottom: '1px solid var(--border-subtle)',
            height: '165px',
            overflow: 'hidden',
          }}
          aria-label={`View deal: ${deal.title}`}
        >
          <img
            src={imgSrc}
            alt={deal.imageAlt}
            width={400}
            height={165}
            loading={eagerImage ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setImgSrc(FALLBACK_SVG)}
            style={{
              width: '100%',
              height: '165px',
              objectFit: 'cover',
            }}
          />
        </a>

        <div style={{ padding: '12px 14px 8px' }}>
          {/* Store + Savings Badges (nowrap so they stay on 1 crisp row) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '6px',
              marginBottom: '6px',
            }}
          >
            <a
              href={`/stores/${deal.storeSlug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/stores/${deal.storeSlug}`);
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '0.76rem',
                fontWeight: 700,
                color: 'var(--ink-accent)',
                padding: '2px 8px',
                borderRadius: 'var(--radius-pill)',
                background: 'var(--bg-tint)',
                whiteSpace: 'nowrap',
              }}
            >
              <StoreIcon size={12} aria-hidden="true" />
              {deal.storeName}
            </a>

            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                fontSize: '0.74rem',
                fontWeight: 800,
                padding: '2px 8px',
                borderRadius: 'var(--radius-pill)',
                background: deal.isExpired ? 'var(--status-danger-bg)' : 'var(--status-success-bg)',
                color: deal.isExpired ? 'var(--status-danger-ink)' : 'var(--status-success-ink)',
                whiteSpace: 'nowrap',
              }}
            >
              {deal.isExpired ? 'Expired' : `${dropPct}% OFF`}
            </span>
          </div>

          {/* Brand & Clicks */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.74rem',
              color: 'var(--ink-muted)',
              fontWeight: 600,
              marginBottom: '3px',
            }}
          >
            <span>{deal.brand}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
              <Flame size={11} style={{ color: 'var(--ink-accent)' }} aria-hidden="true" />
              {(deal.clicks / 1000).toFixed(1)}k
            </span>
          </div>

          {/* Title (fixed 2-line height for uniform row alignment) */}
          <h3
            style={{
              margin: '0 0 8px',
              fontSize: '0.94rem',
              lineHeight: 1.32,
              fontWeight: 700,
              height: '2.64em',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            <a
              href={`/deals/${deal.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/deals/${deal.slug}`);
              }}
              style={{ color: 'var(--ink-primary)' }}
            >
              {deal.title}
            </a>
          </h3>

          {/* Price Box */}
          <div
            style={{
              padding: '8px 10px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-tint)',
              border: '1px solid var(--border-subtle)',
              marginBottom: '8px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.72rem' }}>
              <span style={{ color: 'var(--ink-secondary)', fontWeight: 600 }}>
                {deal.couponCode ? 'After coupon' : deal.cardOffer ? 'With card offer' : 'Live deal price'}
              </span>
              <span style={{ color: 'var(--status-success-ink)', fontWeight: 700 }}>
                Save {formatINR(savedAmount)}
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '6px',
                flexWrap: 'wrap',
                marginTop: '1px',
              }}
            >
              <span style={{ fontSize: '1.22rem', fontWeight: 800, color: 'var(--ink-primary)' }}>
                {formatINR(deal.priceAfterCoupon)}
              </span>
              <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', textDecoration: 'line-through' }}>
                {formatINR(deal.originalPrice)}
              </span>
            </div>
          </div>

          {/* Coupon Ticket (masked) OR Card Offer Badge OR Direct Drop */}
          {deal.couponCode ? (
            <CouponTicket code={deal.couponCode} compact />
          ) : deal.cardOffer ? (
            <a
              href="/credit-cards"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/credit-cards');
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                minHeight: '38px',
                padding: '6px 10px',
                borderRadius: '12px',
                background: 'var(--bg-tint-strong)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--ink-accent)',
                fontSize: '0.76rem',
                fontWeight: 700,
                textDecoration: 'none',
                lineHeight: 1.25,
              }}
            >
              <CreditCard size={15} style={{ flexShrink: 0 }} aria-hidden="true" />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {deal.cardOffer}
              </span>
            </a>
          ) : (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                minHeight: '38px',
                padding: '6px 10px',
                borderRadius: '12px',
                background: 'var(--status-success-bg)',
                color: 'var(--status-success-ink)',
                fontSize: '0.78rem',
                fontWeight: 700,
              }}
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>Direct Price Drop · Instant Checkout</span>
            </div>
          )}
        </div>
      </div>

      {/* Compact Footer */}
      <div style={{ padding: '0 14px 12px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '4px',
            fontSize: '0.72rem',
            color: 'var(--ink-muted)',
            marginBottom: '8px',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
            <Clock size={11} aria-hidden="true" />
            {checkedLabel}
          </span>
          <span>{!mounted ? 'Active offer' : endInfo.isEnded ? 'Ended' : `Ends ${endInfo.exactDateText.split(',')[0]}`}</span>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          <a
            href={`/deals/${deal.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/deals/${deal.slug}`);
            }}
            className="btn-primary"
            style={{ flex: 1, minHeight: '40px', padding: '6px 12px', fontSize: '0.88rem' }}
          >
            Get Deal
          </a>
          <a
            href={safeStoreUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="btn-quiet"
            style={{ minHeight: '40px', minWidth: '40px', padding: '6px 10px' }}
            aria-label={`Open ${deal.storeName} in new tab`}
            title={`Go to ${deal.storeName}`}
          >
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
