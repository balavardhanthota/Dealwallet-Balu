'use client';

import { useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  Search,
  Sparkles,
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

  const baseStoreDeals = queryDeals({ storeSlug: store.slug, sort: 'recommended', limit: 24 }).items;
  const storeCategories = ['All', ...Array.from(new Set(baseStoreDeals.map((d) => d.category)))];

  const filteredDeals = queryDeals({
    storeSlug: store.slug,
    category: categoryFilter,
    search: storeSearch,
    sort: sortBy,
    limit: 24,
  }).items;

  const uniquePicks = baseStoreDeals.filter((d) => d.isStoreExclusive);
  const recommendedAtStore = baseStoreDeals.slice(0, 4);
  const storeHomeUrl = getSafeStoreUrl(`https://www.${store.domain}`);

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

      {/* Store Hero Landing (Focused on Deals, No Storewide Coupons) */}
      <section
        className="gloss-surface"
        style={{
          padding: 'clamp(22px, 3.5vw, 38px)',
          marginBottom: '28px',
          background:
            'linear-gradient(135deg, light-dark(rgba(255,255,255,0.95), rgba(14,30,62,0.9)) 0%, light-dark(rgba(219,234,254,0.85), rgba(0,67,184,0.35)) 100%)',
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
          <div style={{ flex: '1 1 340px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
              <StoreLogo name={store.name} domain={store.domain} fallbackText={store.logoText} size={64} />
              <div>
                <h1 style={{ margin: 0, fontSize: 'clamp(1.6rem, 3vw, 2.25rem)' }}>
                  {store.name} Deals
                </h1>
                <div style={{ fontSize: '0.92rem', color: 'var(--ink-accent)', fontWeight: 700 }}>
                  {baseStoreDeals.length} active deals · Average {store.avgSavingsPercent}% savings
                </div>
              </div>
            </div>
            <p style={{ margin: '0 0 16px', color: 'var(--ink-secondary)', maxWidth: '60ch' }}>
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
                DealWallet may earn a commission. DealWallet does not offer cashback.
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
              minWidth: 'min(300px, 100%)',
            }}
          >
            <div className="gloss-card" style={{ padding: '16px', background: 'var(--bg-elevated-strong)' }}>
              <div style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--ink-accent)' }}>
                {baseStoreDeals.length}
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', fontWeight: 600 }}>
                Live Checked Deals
              </div>
            </div>
            <div className="gloss-card" style={{ padding: '16px', background: 'var(--bg-elevated-strong)' }}>
              <div style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--ink-accent)' }}>
                {store.avgSavingsPercent}%
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', fontWeight: 600 }}>
                Average Drop
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unique Store Picks */}
      {uniquePicks.length > 0 && (
        <section aria-labelledby="store-picks-heading" style={{ marginBottom: '34px' }}>
          <h2 id="store-picks-heading" style={{ margin: '0 0 14px', fontSize: '1.35rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={20} style={{ color: 'var(--ink-accent)' }} aria-hidden="true" />
            Unique Picks on {store.name}
          </h2>
          <div className="deals-grid">
            {uniquePicks.map((deal) => (
              <DealCard key={deal.id} deal={deal} onNavigate={onNavigate} eagerImage />
            ))}
          </div>
        </section>
      )}

      {/* Recommended for You at Store */}
      {recommendedAtStore.length > 0 && (
        <section aria-labelledby="store-recommended-heading" style={{ marginBottom: '34px' }}>
          <h2 id="store-recommended-heading" style={{ margin: '0 0 14px', fontSize: '1.35rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TrendingUp size={20} style={{ color: 'var(--ink-accent)' }} aria-hidden="true" />
            Recommended at {store.name}
          </h2>
          <div className="deals-grid">
            {recommendedAtStore.map((deal) => (
              <DealCard key={`rec-${deal.id}`} deal={deal} onNavigate={onNavigate} />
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
