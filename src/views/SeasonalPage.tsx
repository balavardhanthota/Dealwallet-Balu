'use client';

import { useState } from 'react';
import { Calendar, Flame } from 'lucide-react';
import { DealCard } from '../components/DealCard';
import {
  formatRealEndTime,
  getSeasonalBySlug,
  getSeasonalCollections,
  queryDeals,
} from '../utils/dealEngine';

interface SeasonalPageProps {
  initialSlug?: string;
  onNavigate: (path: string) => void;
}

export function SeasonalPage({ initialSlug, onNavigate }: SeasonalPageProps) {
  const seasons = getSeasonalCollections();
  const [activeSlug, setActiveSlug] = useState(
    initialSlug && getSeasonalBySlug(initialSlug) ? initialSlug : seasons[0]?.slug ?? ''
  );

  const activeSeason = seasons.find((s) => s.slug === activeSlug) ?? seasons[0];
  const deals = queryDeals({ seasonSlug: activeSeason?.slug, sort: 'recommended', limit: 24 }).items;
  const endInfo = activeSeason ? formatRealEndTime(activeSeason.endsAtISO) : null;

  return (
    <div className="container" style={{ paddingTop: '24px' }}>
      <section className="gloss-surface" style={{ padding: 'clamp(22px, 3.5vw, 36px)', marginBottom: '26px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--ink-accent)', fontWeight: 700, marginBottom: '8px' }}>
          <Flame size={20} aria-hidden="true" />
          <span>Seasonal Deal Events</span>
        </div>
        <h1 style={{ margin: '0 0 10px', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
          {activeSeason?.title ?? 'Seasonal Deals'}
        </h1>
        <p style={{ margin: '0 0 16px', color: 'var(--ink-secondary)', maxWidth: '62ch' }}>
          {activeSeason?.description}
        </p>

        {endInfo && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: 'var(--radius-pill)',
              background: 'var(--bg-tint-strong)',
              color: 'var(--ink-accent)',
              fontWeight: 700,
              fontSize: '0.88rem',
              marginBottom: '20px',
            }}
          >
            <Calendar size={16} aria-hidden="true" />
            {activeSeason.windowLabel} · Ends {endInfo.exactDateText} ({endInfo.remainingText})
          </div>
        )}

        {/* Season Selector Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }} role="tablist" aria-label="Seasonal collections">
          {seasons.map((s) => {
            const active = s.slug === activeSeason?.slug;
            return (
              <button
                key={s.slug}
                type="button"
                role="tab"
                aria-selected={active}
                className={active ? 'btn-primary' : 'btn-quiet'}
                onClick={() => setActiveSlug(s.slug)}
              >
                {s.title} ({s.dealCount})
              </button>
            );
          })}
        </div>
      </section>

      <div className="deals-grid">
        {deals.map((deal, idx) => (
          <DealCard key={deal.id} deal={deal} onNavigate={onNavigate} eagerImage={idx < 4} />
        ))}
      </div>
    </div>
  );
}
