'use client';

import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Bell,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Info,
  Store as StoreIcon,
} from 'lucide-react';
import { DealCard } from '../components/DealCard';
import { QrCodeBox } from '../components/QrCodeBox';
import { StateFeedback } from '../components/StateFeedback';
import {
  formatINR,
  formatLastChecked,
  formatRealEndTime,
  getDealBySlug,
  getSafeStoreUrl,
  getTotalDropPercent,
  queryDeals,
} from '../utils/dealEngine';

interface DealDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function DealDetailPage({ slug, onNavigate }: DealDetailPageProps) {
  const deal = getDealBySlug(slug);
  const [copied, setCopied] = useState(false);
  const [alertStatus, setAlertStatus] = useState<string>('');

  if (!deal) {
    return (
      <div className="container" style={{ paddingTop: '32px' }}>
        <StateFeedback
          kind="error"
          title="Deal not found"
          description="This deal link may have moved or been removed. Browse all live deals instead."
          actionLabel="Browse Live Deals"
          onAction={() => onNavigate('/deals')}
        />
      </div>
    );
  }

  const dropPct = getTotalDropPercent(deal);
  const endInfo = formatRealEndTime(deal.endsAtISO);
  const checkedLabel = formatLastChecked(deal.lastCheckedISO);
  const safeStoreUrl = getSafeStoreUrl(deal.affiliateUrl);
  const isExpired = Boolean(deal.isExpired || endInfo.isEnded);

  const related = queryDeals({
    category: deal.category,
    limit: 4,
  }).items.filter((d) => d.id !== deal.id);

  async function copyCoupon() {
    if (!deal) return;
    try {
      await navigator.clipboard.writeText(deal.couponCode);
    } catch {
      // ignore
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  }

  async function handleAlertRequest() {
    if (!('Notification' in window)) {
      setAlertStatus('Browser notifications are not supported on this device.');
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      setAlertStatus('Price drop alerts enabled for this deal.');
    } else {
      setAlertStatus('Notification permission was not granted.');
    }
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : `https://dealwallet.com/deals/${deal.slug}`;

  return (
    <div className="container" style={{ paddingTop: '24px' }}>
      <button
        type="button"
        className="btn-quiet"
        onClick={() => onNavigate('/deals')}
        style={{ marginBottom: '18px' }}
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to deals
      </button>

      {isExpired && (
        <div
          role="alert"
          className="gloss-surface"
          style={{
            padding: '16px 20px',
            marginBottom: '20px',
            background: 'var(--status-danger-bg)',
            color: 'var(--status-danger-ink)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <AlertCircle size={22} aria-hidden="true" />
          <div>
            <strong>This deal has ended.</strong> See live {deal.category} deals below for active savings.
          </div>
        </div>
      )}

      <article
        className="gloss-surface"
        style={{
          padding: 'clamp(20px, 3.5vw, 36px)',
          marginBottom: '40px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '28px',
            alignItems: 'start',
          }}
        >
          {/* Product Image */}
          <div
            style={{
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              background: 'var(--bg-tint)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <img
              src={deal.imageUrl}
              alt={deal.imageAlt}
              width={800}
              height={540}
              style={{ width: '100%', aspectRatio: '3 / 2', objectFit: 'cover' }}
            />
          </div>

          {/* Deal Breakdown */}
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', marginBottom: '12px' }}>
              <a
                href={`/stores/${deal.storeSlug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/stores/${deal.storeSlug}`);
                }}
                className="btn-quiet"
                style={{ minHeight: '36px', padding: '4px 12px' }}
              >
                <StoreIcon size={15} aria-hidden="true" />
                {deal.storeName}
              </a>
              <span
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  padding: '5px 12px',
                  borderRadius: 'var(--radius-pill)',
                  background: isExpired ? 'var(--status-danger-bg)' : 'var(--status-success-bg)',
                  color: isExpired ? 'var(--status-danger-ink)' : 'var(--status-success-ink)',
                }}
              >
                {isExpired ? 'Expired' : `${dropPct}% Total Drop`}
              </span>
            </div>

            <h1 style={{ margin: '0 0 14px', fontSize: 'clamp(1.45rem, 2.8vw, 2.1rem)', lineHeight: 1.2 }}>
              {deal.title}
            </h1>

            {/* Price After Coupon Box */}
            <div
              style={{
                padding: '16px 18px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-tint)',
                border: '1px solid var(--border-subtle)',
                marginBottom: '18px',
              }}
            >
              <div style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', fontWeight: 600 }}>
                Final price after coupon
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap', marginTop: '4px' }}>
                <span style={{ fontSize: '2rem', fontWeight: 800 }}>
                  {formatINR(deal.priceAfterCoupon)}
                </span>
                <span style={{ fontSize: '1rem', color: 'var(--ink-secondary)', fontWeight: 600 }}>
                  Store price {formatINR(deal.dealPrice)}
                </span>
                <span style={{ fontSize: '0.96rem', color: 'var(--ink-muted)', textDecoration: 'line-through' }}>
                  MRP {formatINR(deal.originalPrice)}
                </span>
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--ink-accent)', fontWeight: 600, marginTop: '6px' }}>
                {deal.couponLabel}
              </div>
            </div>

            {/* 1-Tap Copy Coupon */}
            {!isExpired && (
              <div style={{ marginBottom: '18px' }}>
                <button
                  type="button"
                  className="btn-gold-chip"
                  onClick={copyCoupon}
                  style={{ width: '100%', justifyContent: 'space-between', padding: '12px 18px', fontSize: '1.05rem' }}
                >
                  <span>{deal.couponCode}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-sans)', fontSize: '0.92rem' }}>
                    {copied ? (
                      <>
                        <Check size={18} aria-hidden="true" />
                        Copied to clipboard!
                      </>
                    ) : (
                      <>
                        <Copy size={18} aria-hidden="true" />
                        Tap to copy code
                      </>
                    )}
                  </span>
                </button>
                <div className="sr-only" aria-live="polite">
                  {copied ? `Coupon code ${deal.couponCode} copied.` : ''}
                </div>
              </div>
            )}

            {/* Primary Store CTA + Commission Disclosure */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '10px' }}>
              <a
                href={safeStoreUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="btn-primary"
                style={{ flex: '1 1 220px', minHeight: '52px', fontSize: '1.05rem' }}
              >
                Go to {deal.storeName}
                <ExternalLink size={18} aria-hidden="true" />
              </a>

              <button type="button" className="btn-quiet" onClick={handleAlertRequest}>
                <Bell size={17} aria-hidden="true" />
                Alert me
              </button>
            </div>

            {alertStatus && (
              <p role="status" style={{ margin: '6px 0 10px', fontSize: '0.86rem', color: 'var(--ink-accent)' }}>
                {alertStatus}
              </p>
            )}

            <p
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                margin: '8px 0 16px',
                fontSize: '0.84rem',
                color: 'var(--ink-muted)',
              }}
            >
              <Info size={15} aria-hidden="true" />
              DealWallet may earn a commission when you buy via this link. DealWallet does not offer cashback.
            </p>

            {/* Checked & Real End Time */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '16px',
                fontSize: '0.88rem',
                color: 'var(--ink-secondary)',
                marginBottom: '20px',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={16} aria-hidden="true" />
                {checkedLabel}
              </span>
              <span>
                {endInfo.isEnded
                  ? `Ended ${endInfo.exactDateText}`
                  : `Ends ${endInfo.exactDateText} (${endInfo.remainingText})`}
              </span>
            </div>

            {/* Highlights + TV QR Code */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '20px',
                alignItems: 'start',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ flex: '1 1 240px' }}>
                <h2 style={{ margin: '0 0 8px', fontSize: '1.05rem' }}>Deal highlights</h2>
                <ul style={{ margin: 0, paddingLeft: '18px', display: 'grid', gap: '6px', color: 'var(--ink-secondary)' }}>
                  {deal.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <QrCodeBox url={shareUrl} label="Scan on phone" />
            </div>
          </div>
        </div>
      </article>

      {/* Related Live Deals */}
      {related.length > 0 && (
        <section aria-labelledby="related-heading">
          <h2 id="related-heading" style={{ margin: '0 0 16px', fontSize: '1.35rem' }}>
            More live {deal.category} deals
          </h2>
          <div className="deals-grid">
            {related.map((item) => (
              <DealCard key={item.id} deal={item} onNavigate={onNavigate} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
