'use client';

import { useState } from 'react';
import { SlidersHorizontal, Sparkles, TrendingUp, X } from 'lucide-react';
import { DealCard } from '../components/DealCard';
import { StateFeedback } from '../components/StateFeedback';
import type { SortOption } from '../types/deal';
import {
  getActiveStores,
  getCategories,
  getTotalDropPercent,
  queryDeals,
} from '../utils/dealEngine';

interface DealsPageProps {
  searchQuery: string;
  initialCategory?: string;
  initialSort?: SortOption;
  onNavigate: (path: string) => void;
  onClearSearch: () => void;
}

const PRICE_RANGES = [
  { id: 'all', label: 'Any Price', min: 0, max: Infinity },
  { id: 'under-2000', label: 'Under ₹2,000', min: 0, max: 2000 },
  { id: '2000-10000', label: '₹2,000 – ₹10,000', min: 2000, max: 10000 },
  { id: '10000-30000', label: '₹10,000 – ₹30,000', min: 10000, max: 30000 },
  { id: 'above-30000', label: '₹30,000 & Above', min: 30000, max: Infinity },
];

const DISCOUNT_FILTERS = [
  { value: 0, label: 'All Discounts' },
  { value: 20, label: '20% & above' },
  { value: 30, label: '30% & above' },
  { value: 40, label: '40% & above' },
];

export function DealsPage({
  searchQuery,
  initialCategory = 'All',
  initialSort = 'recommended',
  onNavigate,
  onClearSearch,
}: DealsPageProps) {
  const [category, setCategory] = useState(initialCategory);
  const [storeSlug, setStoreSlug] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [priceRangeId, setPriceRangeId] = useState('all');
  const [minDiscount, setMinDiscount] = useState(0);
  const [sort, setSort] = useState<SortOption>(initialSort);
  const [limit, setLimit] = useState(24);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categories = getCategories();
  const stores = getActiveStores();
  const baseResult = queryDeals({
    search: searchQuery,
    category,
    storeSlug: storeSlug || undefined,
    sort,
    limit: 24,
  });

  const allBrands = Array.from(new Set(queryDeals({ limit: 24 }).items.map((d) => d.brand)));
  const activePriceRange = PRICE_RANGES.find((r) => r.id === priceRangeId) ?? PRICE_RANGES[0];

  const filteredItems = baseResult.items.filter((deal) => {
    if (selectedBrand && deal.brand !== selectedBrand) return false;
    if (deal.priceAfterCoupon < activePriceRange.min || deal.priceAfterCoupon > activePriceRange.max) {
      return false;
    }
    if (minDiscount > 0 && getTotalDropPercent(deal) < minDiscount) return false;
    return true;
  });

  const visibleItems = filteredItems.slice(0, limit);

  function resetAll() {
    setCategory('All');
    setStoreSlug('');
    setSelectedBrand('');
    setPriceRangeId('all');
    setMinDiscount(0);
    setSort('recommended');
    onClearSearch();
  }

  const sidebarContent = (
    <div style={{ display: 'grid', gap: '20px' }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
          <h2 style={{ margin: 0, fontSize: '1.05rem' }}>Filters</h2>
          <button
            type="button"
            onClick={resetAll}
            style={{ background: 'none', border: 0, color: 'var(--ink-accent)', fontWeight: 700, cursor: 'pointer', fontSize: '0.84rem' }}
          >
            Reset all
          </button>
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 style={{ margin: '0 0 8px', fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>Price After Coupon</h3>
        <div style={{ display: 'grid', gap: '6px' }}>
          {PRICE_RANGES.map((range) => (
            <label
              key={range.id}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', cursor: 'pointer', minHeight: '32px' }}
            >
              <input
                type="radio"
                name="price-range"
                checked={priceRangeId === range.id}
                onChange={() => setPriceRangeId(range.id)}
                style={{ accentColor: 'var(--azure-600)' }}
              />
              <span>{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Discount % */}
      <div>
        <h3 style={{ margin: '0 0 8px', fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>Discount</h3>
        <div style={{ display: 'grid', gap: '6px' }}>
          {DISCOUNT_FILTERS.map((df) => (
            <label
              key={df.value}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', cursor: 'pointer', minHeight: '32px' }}
            >
              <input
                type="radio"
                name="discount-filter"
                checked={minDiscount === df.value}
                onChange={() => setMinDiscount(df.value)}
                style={{ accentColor: 'var(--azure-600)' }}
              />
              <span>{df.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Store Filter */}
      <div>
        <h3 style={{ margin: '0 0 8px', fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>Store</h3>
        <div style={{ display: 'grid', gap: '6px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', cursor: 'pointer', minHeight: '32px' }}>
            <input
              type="radio"
              name="store-filter"
              checked={storeSlug === ''}
              onChange={() => setStoreSlug('')}
              style={{ accentColor: 'var(--azure-600)' }}
            />
            <span>All Stores</span>
          </label>
          {stores.map((s) => (
            <label
              key={s.slug}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', cursor: 'pointer', minHeight: '32px' }}
            >
              <input
                type="radio"
                name="store-filter"
                checked={storeSlug === s.slug}
                onChange={() => setStoreSlug(s.slug)}
                style={{ accentColor: 'var(--azure-600)' }}
              />
              <span>{s.name} ({s.dealCount})</span>
            </label>
          ))}
        </div>
      </div>

      {/* Brand Filter */}
      <div>
        <h3 style={{ margin: '0 0 8px', fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>Brand</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          <button
            type="button"
            className={selectedBrand === '' ? 'btn-primary' : 'btn-quiet'}
            style={{ minHeight: '34px', padding: '4px 10px', fontSize: '0.8rem' }}
            onClick={() => setSelectedBrand('')}
          >
            All
          </button>
          {allBrands.map((brand) => (
            <button
              key={brand}
              type="button"
              className={selectedBrand === brand ? 'btn-primary' : 'btn-quiet'}
              style={{ minHeight: '34px', padding: '4px 10px', fontSize: '0.8rem' }}
              onClick={() => setSelectedBrand(brand)}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="container" style={{ paddingTop: '24px' }}>
      {/* Top Bar */}
      <div className="gloss-surface" style={{ padding: '18px 22px', marginBottom: '20px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '14px',
          }}
        >
          <div>
            <h1 style={{ margin: 0, fontSize: 'clamp(1.4rem, 2.5vw, 1.95rem)' }}>
              {searchQuery ? `Deals matching “${searchQuery}”` : 'Compare Prices & Live Deals'}
            </h1>
            <p style={{ margin: '4px 0 0', color: 'var(--ink-secondary)', fontSize: '0.92rem' }}>
              Showing {visibleItems.length} of {filteredItems.length} verified deals with instant coupon savings
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-quiet dw-mobile-filter-btn"
              onClick={() => setMobileFiltersOpen((v) => !v)}
            >
              <SlidersHorizontal size={16} aria-hidden="true" />
              Filters
            </button>

            <button
              type="button"
              className={sort === 'recommended' ? 'btn-primary' : 'btn-quiet'}
              onClick={() => setSort('recommended')}
            >
              <Sparkles size={15} aria-hidden="true" />
              Recommended
            </button>
            <button
              type="button"
              className={sort === 'most-clicked' ? 'btn-primary' : 'btn-quiet'}
              onClick={() => setSort('most-clicked')}
            >
              <TrendingUp size={15} aria-hidden="true" />
              Most Clicked
            </button>

            <label htmlFor="dw-sort-select" className="sr-only">
              Sort deals
            </label>
            <select
              id="dw-sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="btn-quiet"
              style={{ background: 'var(--bg-elevated-strong)' }}
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="most-clicked">Sort: Most Clicked</option>
              <option value="lowest-price">Sort: Lowest Final Price</option>
              <option value="biggest-drop">Sort: Biggest Drop %</option>
              <option value="ending-soon">Sort: Ending Soon</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={category === cat ? 'btn-primary' : 'btn-quiet'}
              style={{ minHeight: '38px', padding: '5px 14px', fontSize: '0.86rem' }}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Collapsible Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="gloss-surface" style={{ padding: '18px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '8px' }}>
            <button type="button" className="btn-quiet" onClick={() => setMobileFiltersOpen(false)}>
              <X size={16} aria-hidden="true" />
              Done
            </button>
          </div>
          {sidebarContent}
        </div>
      )}

      {/* Xerve-Style Sidebar + Main Grid Layout */}
      <div className="dw-deals-layout">
        <aside className="gloss-surface dw-deals-sidebar" aria-label="Deal filters">
          {sidebarContent}
        </aside>

        <div>
          {visibleItems.length === 0 ? (
            <StateFeedback
              kind="empty"
              title="No matching deals found"
              description="Try clearing your price range, brand, or search filter."
              actionLabel="Reset all filters"
              onAction={resetAll}
            />
          ) : (
            <>
              <div className="deals-grid">
                {visibleItems.map((deal, idx) => (
                  <DealCard key={deal.id} deal={deal} onNavigate={onNavigate} eagerImage={idx < 4} />
                ))}
              </div>

              {visibleItems.length < filteredItems.length && (
                <div style={{ textAlign: 'center', marginTop: '28px' }}>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setLimit((prev) => Math.min(24, prev + 12))}
                  >
                    Load more deals
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <style>{`
        .dw-deals-layout {
          display: grid;
          grid-template-columns: 260px minmax(0, 1fr);
          gap: 20px;
          align-items: start;
        }
        .dw-deals-sidebar {
          padding: 18px;
          position: sticky;
          top: 84px;
        }
        .dw-mobile-filter-btn {
          display: none;
        }
        @media (max-width: 960px) {
          .dw-deals-layout {
            grid-template-columns: 1fr;
          }
          .dw-deals-sidebar {
            display: none;
          }
          .dw-mobile-filter-btn {
            display: inline-flex;
          }
        }
      `}</style>
    </div>
  );
}
