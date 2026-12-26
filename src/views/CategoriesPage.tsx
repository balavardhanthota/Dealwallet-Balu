'use client';

import { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import categoriesData from '../data/categories.json';
import { DealCard } from '../components/DealCard';
import type { CategoryItem } from '../types/deal';
import { queryDeals } from '../utils/dealEngine';

interface CategoriesPageProps {
  onNavigate: (path: string) => void;
}

const ALL_CATEGORIES = categoriesData as CategoryItem[];

export function CategoriesPage({ onNavigate }: CategoriesPageProps) {
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORIES[0]?.name ?? 'Electronics');
  const categoryDeals = queryDeals({ category: activeCategory, limit: 8 }).items;

  return (
    <div className="container" style={{ paddingTop: '24px' }}>
      <section className="gloss-surface" style={{ padding: 'clamp(20px, 3vw, 32px)', marginBottom: '26px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--ink-accent)', fontWeight: 800, fontSize: '0.85rem', marginBottom: '8px' }}>
          <Layers size={16} aria-hidden="true" />
          <span>Structured Category Discovery</span>
        </div>
        <h1 style={{ margin: '0 0 6px', fontSize: 'clamp(1.5rem, 2.8vw, 2.15rem)' }}>
          Browse Deals &amp; Products by Category
        </h1>
        <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>
          Explore main categories, subcategories, and live deals checked across Indian stores.
        </p>
      </section>

      <div className="stores-grid" style={{ marginBottom: '34px' }}>
        {ALL_CATEGORIES.map((cat) => {
          const count = queryDeals({ category: cat.name, limit: 24 }).total;
          const isSelected = activeCategory === cat.name;
          return (
            <article
              key={cat.slug}
              className="gloss-card"
              style={{
                padding: '20px',
                borderColor: isSelected ? 'var(--border-strong)' : undefined,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <h2 style={{ margin: 0, fontSize: '1.2rem' }}>{cat.name}</h2>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, padding: '3px 10px', borderRadius: 'var(--radius-pill)', background: 'var(--bg-tint-strong)', color: 'var(--ink-accent)' }}>
                    {count} deals
                  </span>
                </div>
                <p style={{ margin: '0 0 12px', fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>{cat.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {cat.subcategories.map((sub) => (
                    <button
                      key={sub}
                      type="button"
                      className="btn-quiet"
                      style={{ minHeight: '32px', padding: '2px 10px', fontSize: '0.78rem' }}
                      onClick={() => onNavigate(`/deals?category=${encodeURIComponent(cat.name)}`)}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  className={isSelected ? 'btn-primary' : 'btn-quiet'}
                  style={{ flex: 1 }}
                  onClick={() => setActiveCategory(cat.name)}
                >
                  Preview {cat.name}
                </button>
                <a
                  href={`/deals?category=${encodeURIComponent(cat.name)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/deals?category=${encodeURIComponent(cat.name)}`);
                  }}
                  className="btn-quiet"
                  aria-label={`All ${cat.name} deals`}
                >
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <section aria-labelledby="cat-preview-heading">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
          <h2 id="cat-preview-heading" style={{ margin: 0, fontSize: '1.35rem' }}>
            Live {activeCategory} Deals
          </h2>
          <a
            href={`/deals?category=${encodeURIComponent(activeCategory)}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/deals?category=${encodeURIComponent(activeCategory)}`);
            }}
            className="btn-quiet"
          >
            Filter all {activeCategory} deals →
          </a>
        </div>
        <div className="deals-grid">
          {categoryDeals.map((deal) => (
            <DealCard key={deal.id} deal={deal} onNavigate={onNavigate} />
          ))}
        </div>
      </section>
    </div>
  );
}
