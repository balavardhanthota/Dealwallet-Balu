'use client';

import { useState } from 'react';
import { Check, Clock, Copy, ExternalLink, Flame, Store as StoreIcon } from 'lucide-react';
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
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="#dbeafe"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#004ecc" font-family="sans-serif" font-size="22" font-weight="700">DealWallet</text></svg>'
  );

export function DealCard({ deal, onNavigate, eagerImage = false }: DealCardProps) {
  const [copied, setCopied] = useState(false);
  const [imgSrc, setImgSrc] = useState(deal.imageUrl);

  const dropPct = getTotalDropPercent(deal);
  const savedAmount = Math.max(0, deal.originalPrice - deal.priceAfterCoupon);
  const endInfo = formatRealEndTime(deal.endsAtISO);
  const checkedLabel = formatLastChecked(deal.lastCheckedISO);
  const safeStoreUrl = getSafeStoreUrl(deal.affiliateUrl);

  async function handleCopyCode(e: React.MouseEvent) {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(deal.couponCode);
    } catch {
      // ignore
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }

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
        {/* Product Photo */}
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
          }}
          aria-label={`View deal: ${deal.title}`}
        >
          <img
            src={imgSrc}
            alt={deal.imageAlt}
            width={600}
            height={380}
            loading={eagerImage ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setImgSrc(FALLBACK_SVG)}
            style={{
              width: '100%',
              aspectRatio: '16 / 10',
              objectFit: 'cover',
            }}
          />
        </a>

        <div style={{ padding: '14px 16px 10px' }}>
          {/* Store + Savings Badges */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '6px',
              marginBottom: '8px',
              flexWrap: 'wrap',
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
                gap: '5px',
                fontSize: '0.8rem',
                fontWeight: 700,
                color: 'var(--ink-accent)',
                padding: '3px 10px',
                borderRadius: 'var(--radius-pill)',
                background: 'var(--bg-tint)',
              }}
            >
              <StoreIcon size={13} aria-hidden="true" />
              {deal.storeName}
            </a>

            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '0.78rem',
                fontWeight: 800,
                padding: '3px 10px',
                borderRadius: 'var(--radius-pill)',
                background: deal.isExpired ? 'var(--status-danger-bg)' : 'var(--status-success-bg)',
                color: deal.isExpired ? 'var(--status-danger-ink)' : 'var(--status-success-ink)',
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
              fontSize: '0.76rem',
              color: 'var(--ink-muted)',
              fontWeight: 600,
              marginBottom: '4px',
            }}
          >
            <span>{deal.brand}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
              <Flame size={12} style={{ color: 'var(--ink-accent)' }} aria-hidden="true" />
              {(deal.clicks / 1000).toFixed(1)}k clicks
            </span>
          </div>

          {/* Title */}
          <h3
            style={{
              margin: '0 0 10px',
              fontSize: '1rem',
              lineHeight: 1.35,
              fontWeight: 700,
              minHeight: '2.7em',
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

          {/* Price After Coupon Box */}
          <div
            style={{
              padding: '10px 12px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-tint)',
              border: '1px solid var(--border-subtle)',
              marginBottom: '10px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
              <span style={{ color: 'var(--ink-secondary)', fontWeight: 600 }}>After coupon</span>
              <span style={{ color: 'var(--status-success-ink)', fontWeight: 700 }}>
                Save {formatINR(savedAmount)}
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '8px',
                flexWrap: 'wrap',
                marginTop: '2px',
              }}
            >
              <span style={{ fontSize: '1.36rem', fontWeight: 800, color: 'var(--ink-primary)' }}>
                {formatINR(deal.priceAfterCoupon)}
              </span>
              <span style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', fontWeight: 600 }}>
                Deal {formatINR(deal.dealPrice)}
              </span>
              <span
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--ink-muted)',
                  textDecoration: 'line-through',
                }}
              >
                {formatINR(deal.originalPrice)}
              </span>
            </div>
          </div>

          {/* 1-Tap Copy Coupon */}
          <button
            type="button"
            className="btn-gold-chip"
            onClick={handleCopyCode}
            style={{ width: '100%', justifyContent: 'space-between', minHeight: '42px' }}
            aria-label={`Copy coupon code ${deal.couponCode}`}
          >
            <span>{deal.couponCode}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontFamily: 'var(--font-sans)', fontSize: '0.8rem' }}>
              {copied ? (
                <>
                  <Check size={15} aria-hidden="true" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy size={15} aria-hidden="true" />
                  Copy
                </>
              )}
            </span>
          </button>
          <div className="sr-only" aria-live="polite">
            {copied ? `Coupon code ${deal.couponCode} copied to clipboard.` : ''}
          </div>
        </div>
      </div>

      {/* Footer: Checked timestamp + Primary CTA */}
      <div style={{ padding: '0 16px 16px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '6px',
            fontSize: '0.75rem',
            color: 'var(--ink-muted)',
            marginBottom: '10px',
            flexWrap: 'wrap',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={12} aria-hidden="true" />
            {checkedLabel}
          </span>
          <span>{endInfo.isEnded ? 'Offer ended' : `Ends ${endInfo.exactDateText}`}</span>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <a
            href={`/deals/${deal.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/deals/${deal.slug}`);
            }}
            className="btn-primary"
            style={{ flex: 1, minHeight: '44px' }}
          >
            Get Deal
          </a>
          <a
            href={safeStoreUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="btn-quiet"
            style={{ minHeight: '44px' }}
            aria-label={`Open ${deal.storeName} in new tab`}
            title={`Go to ${deal.storeName}`}
          >
            <ExternalLink size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
