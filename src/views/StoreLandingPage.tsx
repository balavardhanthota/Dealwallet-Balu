'use client';

import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Search,
  Sparkles,
  Tag,
  TrendingUp,
} from 'lucide-react';
import { DealCard } from '../components/DealCard';
import { StateFeedback } from '../components/StateFeedback';
import { StoreLogo } from '../components/StoreLogo';
import type { SortOption } from '../types/deal';
import { getSafeStoreUrl, getStoreBySlug, queryDeals } from '../utils/dealEngine';

interface StoreLandingPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function StoreLandingPage({ slug, onNavigate }: StoreLandingPageProps) {
  const store = getStoreBySlug(slug);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [storeSearch, setStoreSearch] = useState('');

  if (!store) {
    return (
      <div className="container" style={{ paddingTop: '32px' }}>
        <StateFeedback
          kind="error"
          title="Store not found"
          description="We could not find that store. Browse all active partner stores instead."
          actionLabel="View All Stores"
          onAction={() => onNavigate('/stores')}
        />
      </div>
    );
  }

  const baseStoreDeals = queryDeals({ storeSlug: store.slug, limit: 24 }).items;
  const storeCategories = ['All', ...Array.from(new Set(baseStoreDeals.map((d) => d.category)))];

  const filteredDeals = queryDeals({
    storeSlug: store.slug,
    category: categoryFilter,
    search: storeSearch,
    sort: sortBy,
    limit: 24,
  }).items;

  const exclusiveDeals = baseStoreDeals.filter((d) => d.isStoreExclusive);
  const storeCoupons = store.extraCoupons?.length
    ? store.extraCoupons
    : [{ code: store.featuredCoupon, summary: store.featuredCouponSummary }];
  const storeHomeUrl = getSafeStoreUrl(`https://www.${store.domain}`);

  async function copyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // ignore
    }
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(null), 2200);
  }

  return (
    <div className="container" style={{ paddingTop: '24px' }}>
      <button
        type="button"
        className="btn-quiet"
        onClick={() => onNavigate('/stores')}
        style={{ marginBottom: '16px' }}
      >
        <ArrowLeft size={16} aria-hidden="true" />
        All stores
      </button>

      {/* Store Hero Landing with Real Store Logo */}
      <section
        className="gloss-surface"
        style={{
          padding: 'clamp(22px, 3.5vw, 38px)',
          marginBottom: '28px',
          background:
            'linear-gradient(135deg, light-dark(#fffbeb, #1c1607) 0%, light-dark(#fef3c7, #17140b) 100%)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
          }}
        >
          <div style={{ flex: '1 1 320px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
              <StoreLogo name={store.name} domain={store.domain} fallbackText={store.logoText} size={64} />
              <div>
                <h1 style={{ margin: 0, fontSize: 'clamp(1.6rem, 3vw, 2.25rem)' }}>
                  {store.name} Deals &amp; Coupons
                </h1>
                <div style={{ fontSize: '0.92rem', color: 'var(--ink-accent)', fontWeight: 700 }}>
                  {baseStoreDeals.length} active deals · {storeCoupons.length} verified coupons · Avg {store.avgSavingsPercent}% off
                </div>
              </div>
            </div>
            <p style={{ margin: '0 0 16px', color: 'var(--ink-secondary)', maxWidth: '58ch' }}>
              {store.tagline}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <a
                href={storeHomeUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="btn-primary"
              >
                Visit {store.name}
                <ExternalLink size={17} aria-hidden="true" />
              </a>
              <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                DealWallet may earn a commission. No cashback offered.
              </span>
            </div>
          </div>

          {/* Store Featured Coupon Card */}
          <div
            className="gloss-card"
            style={{
              padding: '20px',
              minWidth: 'min(320px, 100%)',
              background: 'var(--bg-elevated-strong)',
            }}
          >
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--ink-accent)', marginBottom: '4px' }}>
              Top Storewide Coupon
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '12px' }}>
              {store.featuredCouponSummary}
            </div>
            <button
              type="button"
              className="btn-gold-chip"
              onClick={() => copyCode(store.featuredCoupon)}
              style={{ width: '100%', justifyContent: 'space-between' }}
            >
              <span>{store.featuredCoupon}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontFamily: 'var(--font-sans)', fontSize: '0.85rem' }}>
                {copiedCode === store.featuredCoupon ? (
                  <>
                    <Check size={16} aria-hidden="true" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy size={16} aria-hidden="true" />
                    Copy code
                  </>
                )}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Store Coupons Strip */}
      <section aria-labelledby="store-coupons-heading" style={{ marginBottom: '32px' }}>
        <h2 id="store-coupons-heading" style={{ margin: '0 0 14px', fontSize: '1.35rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Tag size={20} style={{ color: 'var(--ink-accent)' }} aria-hidden="true" />
          Verified {store.name} Coupon Codes
        </h2>
        <div className="stores-grid">
          {storeCoupons.map((c) => (
            <article
              key={c.code}
              className="gloss-card"
              style={{ padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--ink-accent)' }}>
                    {store.name} Code
                  </span>
                  {c.minOrder && (
                    <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                      Min order {c.minOrder}
                    </span>
                  )}
                </div>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>{c.summary}</p>
              </div>
              <button
                type="button"
                className="btn-gold-chip"
                style={{ width: '100%', justifyContent: 'space-between' }}
                onClick={() => copyCode(c.code)}
              >
                <span>{c.code}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontFamily: 'var(--font-sans)', fontSize: '0.8rem' }}>
                  {copiedCode === c.code ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                  {copiedCode === c.code ? 'Copied!' : 'Copy'}
                </span>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Unique Store Picks */}
      {exclusiveDeals.length > 0 && (
        <section aria-labelledby="store-picks-heading" style={{ marginBottom: '34px' }}>
          <h2 id="store-picks-heading" style={{ margin: '0 0 14px', fontSize: '1.35rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={20} style={{ color: 'var(--ink-accent)' }} aria-hidden="true" />
            Unique Picks on {store.name}
          </h2>
          <div className="deals-grid">
            {exclusiveDeals.map((deal) => (
              <DealCard key={deal.id} deal={deal} onNavigate={onNavigate} eagerImage />
            ))}
          </div>
        </section>
      )}

      {/* Full Store Deals with Search, Category Filter & All Sorts */}
      <section aria-labelledby="store-all-heading">
        <div
          className="gloss-surface"
          style={{
            padding: '18px 20px',
            marginBottom: '20px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              marginBottom: '12px',
            }}
          >
            <h2 id="store-all-heading" style={{ margin: 0, fontSize: '1.35rem' }}>
              All {store.name} Deals ({filteredDeals.length})
            </h2>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '0 12px',
                  borderRadius: 'var(--radius-pill)',
                  background: 'var(--bg-elevated-strong)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <Search size={16} style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
                <label htmlFor="store-deal-search" className="sr-only">
                  Search {store.name} deals
                </label>
                <input
                  id="store-deal-search"
                  type="search"
                  value={storeSearch}
                  onChange={(e) => setStoreSearch(e.target.value)}
                  placeholder={`Search in ${store.name}...`}
                  style={{ border: 0, outline: 'none', background: 'transparent', minHeight: '40px', width: '170px' }}
                />
              </div>

              <button
                type="button"
                className={sortBy === 'recommended' ? 'btn-primary' : 'btn-quiet'}
                onClick={() => setSortBy('recommended')}
              >
                <Sparkles size={16} aria-hidden="true" />
                Recommended
              </button>
              <button
                type="button"
                className={sortBy === 'most-clicked' ? 'btn-primary' : 'btn-quiet'}
                onClick={() => setSortBy('most-clicked')}
              >
                <TrendingUp size={16} aria-hidden="true" />
                Most Clicked
              </button>

              <label htmlFor="store-sort-select" className="sr-only">
                Sort {store.name} deals
              </label>
              <select
                id="store-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="btn-quiet"
                style={{ background: 'var(--bg-elevated-strong)' }}
              >
                <option value="recommended">Recommended</option>
                <option value="most-clicked">Most Clicked</option>
                <option value="lowest-price">Lowest Price</option>
                <option value="biggest-drop">Biggest Drop %</option>
                <option value="ending-soon">Ending Soon</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {storeCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={categoryFilter === cat ? 'btn-primary' : 'btn-quiet'}
                style={{ minHeight: '38px', padding: '5px 14px', fontSize: '0.86rem' }}
                onClick={() => setCategoryFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredDeals.length === 0 ? (
          <StateFeedback
            kind="empty"
            title={`No ${store.name} deals match your filter`}
            description="Reset the store search or category filter to see all live deals."
            actionLabel="Reset filters"
            onAction={() => {
              setCategoryFilter('All');
              setStoreSearch('');
              setSortBy('recommended');
            }}
          />
        ) : (
          <div className="deals-grid">
            {filteredDeals.map((deal) => (
              <DealCard key={deal.id} deal={deal} onNavigate={onNavigate} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
