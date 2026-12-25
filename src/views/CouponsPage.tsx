'use client';

import { useState } from 'react';
import { Check, Clock, Copy, ExternalLink, Sparkles, Tag } from 'lucide-react';
import {
  formatINR,
  formatLastChecked,
  formatRealEndTime,
  getActiveStores,
  getCategories,
  getSafeStoreUrl,
  queryDeals,
} from '../utils/dealEngine';

interface CouponsPageProps {
  onNavigate: (path: string) => void;
}

export function CouponsPage({ onNavigate }: CouponsPageProps) {
  const [storeFilter, setStoreFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const stores = getActiveStores();
  const categories = getCategories();
  const deals = queryDeals({
    storeSlug: storeFilter || undefined,
    category: categoryFilter,
    sort: 'most-clicked',
    limit: 24,
  }).items;

  async function copyCode(id: string, code: string) {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // ignore
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 2200);
  }

  return (
    <div className="container" style={{ paddingTop: '24px' }}>
      {/* Yellow + Azure Glossy Coupons Header */}
      <section
        className="gloss-surface"
        style={{
          padding: 'clamp(20px, 3vw, 32px)',
          marginBottom: '24px',
          background:
            'linear-gradient(130deg, light-dark(#fffbeb, #1a1608) 0%, light-dark(#fef3c7, #0d1d3d) 45%, light-dark(#dbeafe, #003899) 100%)',
          borderColor: 'var(--border-strong)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
          <div>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '5px 12px',
                borderRadius: 'var(--radius-pill)',
                background: '#ffd43b',
                color: '#241700',
                fontWeight: 800,
                fontSize: '0.82rem',
                marginBottom: '10px',
              }}
            >
              <Tag size={14} aria-hidden="true" />
              Verified Promo Codes · 1-Tap Copy
            </span>
            <h1 style={{ margin: '0 0 6px', fontSize: 'clamp(1.55rem, 2.8vw, 2.2rem)' }}>
              Active Coupon Codes &amp; Storewide Offers
            </h1>
            <p style={{ margin: 0, color: 'var(--ink-secondary)', maxWidth: '60ch' }}>
              Copy any code in one tap and apply it at checkout. Every coupon below is paired with live price-checked deals.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <label htmlFor="coupon-store-select" className="sr-only">
              Filter coupons by store
            </label>
            <select
              id="coupon-store-select"
              value={storeFilter}
              onChange={(e) => setStoreFilter(e.target.value)}
              className="btn-quiet"
              style={{ background: 'var(--bg-elevated-strong)' }}
            >
              <option value="">All Stores</option>
              {stores.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
            </select>

            <label htmlFor="coupon-cat-select" className="sr-only">
              Filter coupons by category
            </label>
            <select
              id="coupon-cat-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="btn-quiet"
              style={{ background: 'var(--bg-elevated-strong)' }}
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? 'All Categories' : c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Storewide Featured Coupons */}
      <section aria-labelledby="storewide-coupons-heading" style={{ marginBottom: '32px' }}>
        <h2 id="storewide-coupons-heading" style={{ margin: '0 0 14px', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={19} style={{ color: 'var(--ink-accent)' }} aria-hidden="true" />
          Top Storewide Codes
        </h2>
        <div className="stores-grid">
          {stores.map((store) => (
            <article
              key={store.slug}
              className="gloss-card"
              style={{
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <a
                    href={`/stores/${store.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/stores/${store.slug}`);
                    }}
                    style={{ fontWeight: 800, fontSize: '1.08rem', color: 'var(--ink-primary)' }}
                  >
                    {store.name}
                  </a>
                  <span
                    style={{
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      padding: '3px 10px',
                      borderRadius: 'var(--radius-pill)',
                      background: '#ffd43b',
                      color: '#241700',
                    }}
                  >
                    Up to {store.avgSavingsPercent}% off
                  </span>
                </div>
                <p style={{ margin: '0 0 12px', fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                  {store.featuredCouponSummary}
                </p>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  className="btn-gold-chip"
                  style={{ flex: 1, justifyContent: 'space-between' }}
                  onClick={() => copyCode(`store-${store.slug}`, store.featuredCoupon)}
                >
                  <span>{store.featuredCoupon}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontFamily: 'var(--font-sans)', fontSize: '0.8rem' }}>
                    {copiedId === `store-${store.slug}` ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                    {copiedId === `store-${store.slug}` ? 'Copied!' : 'Copy'}
                  </span>
                </button>
                <a
                  href={getSafeStoreUrl(`https://www.${store.domain}`)}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="btn-primary"
                  aria-label={`Open ${store.name}`}
                >
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Product-Level Verified Coupons */}
      <section aria-labelledby="deal-coupons-heading">
        <h2 id="deal-coupons-heading" style={{ margin: '0 0 14px', fontSize: '1.3rem' }}>
          Product Coupons ({deals.length} active)
        </h2>
        <div style={{ display: 'grid', gap: '14px' }}>
          {deals.map((deal) => {
            const endInfo = formatRealEndTime(deal.endsAtISO);
            const saved = Math.max(0, deal.originalPrice - deal.priceAfterCoupon);
            return (
              <article
                key={deal.id}
                className="gloss-card"
                style={{
                  padding: '16px 20px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: '1 1 320px' }}>
                  <img
                    src={deal.imageUrl}
                    alt={deal.imageAlt}
                    width={96}
                    height={72}
                    loading="lazy"
                    style={{ width: '96px', height: '72px', borderRadius: '12px', objectFit: 'cover', flexShrink: 0 }}
                  />
                  <div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 800, fontSize: '0.84rem', color: 'var(--ink-accent)' }}>
                        {deal.storeName}
                      </span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--status-success-ink)', fontWeight: 700 }}>
                        Save {formatINR(saved)}
                      </span>
                    </div>
                    <h3 style={{ margin: '0 0 4px', fontSize: '1.02rem' }}>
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
                    <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                      {deal.couponLabel} · Final price <strong>{formatINR(deal.priceAfterCoupon)}</strong>
                    </div>
                    <div style={{ display: 'flex', gap: '12px', fontSize: '0.76rem', color: 'var(--ink-muted)', marginTop: '4px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={12} aria-hidden="true" />
                        {formatLastChecked(deal.lastCheckedISO)}
                      </span>
                      <span>Ends {endInfo.exactDateText}</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn-gold-chip"
                    onClick={() => copyCode(deal.id, deal.couponCode)}
                  >
                    <span>{deal.couponCode}</span>
                    {copiedId === deal.id ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                  </button>
                  <a
                    href={getSafeStoreUrl(deal.affiliateUrl)}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="btn-primary"
                  >
                    Go to Store
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
