'use client';

import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Laptop,
  Pause,
  Play,
  ShoppingBag,
  Snowflake,
  Sparkles,
  Store as StoreIcon,
  Tag,
  TrendingUp,
} from 'lucide-react';
import { CouponTicket } from '../components/CouponTicket';
import { DealCard } from '../components/DealCard';
import { StoreLogo } from '../components/StoreLogo';
import {
  formatINR,
  getActiveStores,
  getCategories,
  getSeasonalCollections,
  getTotalDropPercent,
  queryDeals,
} from '../utils/dealEngine';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onQuickSearch: (q: string) => void;
}

const SNOWFLAKES = [
  { left: '4%', size: '5px', dur: '5.8s', delay: '0s' },
  { left: '11%', size: '8px', dur: '7.4s', delay: '1.1s' },
  { left: '19%', size: '6px', dur: '6.3s', delay: '2.2s' },
  { left: '27%', size: '9px', dur: '8.1s', delay: '0.5s' },
  { left: '36%', size: '5px', dur: '6.0s', delay: '1.8s' },
  { left: '45%', size: '8px', dur: '7.7s', delay: '0.3s' },
  { left: '54%', size: '6px', dur: '6.5s', delay: '2.7s' },
  { left: '63%', size: '9px', dur: '8.4s', delay: '1.0s' },
  { left: '72%', size: '5px', dur: '5.9s', delay: '2.0s' },
  { left: '81%', size: '8px', dur: '7.2s', delay: '0.7s' },
  { left: '89%', size: '6px', dur: '6.6s', delay: '1.6s' },
  { left: '95%', size: '7px', dur: '7.9s', delay: '2.5s' },
];

const FALLING_GIFTS = [
  { left: '9%', dur: '8.2s', delay: '0.4s', box: '#e03131', ribbon: '#ffd43b' },
  { left: '26%', dur: '9.4s', delay: '2.1s', box: '#ffd43b', ribbon: '#c92a2a' },
  { left: '49%', dur: '8.8s', delay: '1.2s', box: '#2f9e44', ribbon: '#ffd43b' },
  { left: '71%', dur: '9.1s', delay: '3.0s', box: '#e03131', ribbon: '#ffffff' },
  { left: '88%', dur: '8.5s', delay: '0.9s', box: '#ffd43b', ribbon: '#0057e6' },
];

const RAINDROPS = Array.from({ length: 18 }, (_, i) => ({
  left: `${4 + i * 5.3}%`,
  dur: `${0.95 + (i % 4) * 0.18}s`,
  delay: `${(i % 5) * 0.24}s`,
}));

function formatClockCountdown(targetIso: string, nowMs: number): string {
  const diff = Math.max(0, new Date(targetIso).getTime() - nowMs);
  const totalSec = Math.floor(diff / 1000);
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

export function HomePage({ onNavigate, onQuickSearch }: HomePageProps) {
  const recommended = queryDeals({ sort: 'recommended', limit: 8 }).items;
  const mostClicked = queryDeals({ sort: 'most-clicked', limit: 4 }).items;
  const flashDeals = queryDeals({ sort: 'ending-soon', limit: 4 }).items;
  const topDrops = queryDeals({ sort: 'biggest-drop', limit: 4 }).items;
  const stores = getActiveStores();
  const seasons = getSeasonalCollections();
  const categories = getCategories().filter((c) => c !== 'All');

  const [activeSeasonSlug, setActiveSeasonSlug] = useState(seasons[0]?.slug ?? 'winter-tech-fest');
  const activeSeason = seasons.find((s) => s.slug === activeSeasonSlug) ?? seasons[0];
  const seasonalDeals = queryDeals({
    seasonSlug: activeSeason?.slug,
    sort: 'recommended',
    limit: 4,
  }).items;

  const spotlightDeals = recommended.slice(0, 3);
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.parse('2026-12-24T12:00:00+05:30'));

  useEffect(() => {
    setNowMs(Date.now());
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduceMotion || spotlightDeals.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % spotlightDeals.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused, spotlightDeals.length]);

  const activeBannerDeal = spotlightDeals[slideIdx] ?? spotlightDeals[0];
  const earliestFlashEnd = flashDeals[0]?.endsAtISO ?? '2026-12-27T23:59:00+05:30';

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // ignore
    }
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(null), 2200);
  }

  return (
    <div className="container" style={{ paddingTop: '18px' }}>
      {/* 1. Yellow + Azure Glossy Spotlight Deal Banner Carousel */}
      {activeBannerDeal && (
        <section
          aria-roledescription="carousel"
          aria-label="Featured live deals"
          className="gloss-surface"
          style={{
            padding: 'clamp(18px, 3vw, 32px)',
            marginBottom: '22px',
            background:
              'linear-gradient(125deg, light-dark(#fffbeb, #1c1607) 0%, light-dark(#fef3c7, #0d1d3d) 42%, light-dark(#dbeafe, #003899) 100%)',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '12px' }}>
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
                  }}
                >
                  <Sparkles size={14} aria-hidden="true" />
                  Live Spotlight · {getTotalDropPercent(activeBannerDeal)}% OFF
                </span>
                <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--ink-accent)' }}>
                  {activeBannerDeal.storeName} · No account needed
                </span>
              </div>

              <h1
                style={{
                  margin: '0 0 10px',
                  fontSize: 'clamp(1.5rem, 3vw, 2.35rem)',
                  lineHeight: 1.15,
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                }}
              >
                {activeBannerDeal.title}
              </h1>

              <p style={{ margin: '0 0 16px', color: 'var(--ink-secondary)', fontSize: '0.98rem', maxWidth: '52ch' }}>
                {activeBannerDeal.couponCode ? 'Final price after coupon ' : activeBannerDeal.cardOffer ? 'Final price with card offer ' : 'Live deal price '}
                <strong style={{ color: 'var(--ink-primary)', fontSize: '1.38rem' }}>
                  {formatINR(activeBannerDeal.priceAfterCoupon)}
                </strong>{' '}
                <span style={{ textDecoration: 'line-through', color: 'var(--ink-muted)' }}>
                  {formatINR(activeBannerDeal.originalPrice)}
                </span>{' '}
                {activeBannerDeal.couponLabel ? `· ${activeBannerDeal.couponLabel}` : activeBannerDeal.cardOffer ? `· ${activeBannerDeal.cardOffer}` : ''}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', marginBottom: '16px' }}>
                <a
                  href={`/deals/${activeBannerDeal.slug}`}
                  className="btn-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/deals/${activeBannerDeal.slug}`);
                  }}
                >
                  Grab This Deal
                  <ArrowRight size={18} aria-hidden="true" />
                </a>

                {activeBannerDeal.couponCode && (
                  <div style={{ minWidth: '210px' }}>
                    <CouponTicket code={activeBannerDeal.couponCode} />
                  </div>
                )}

                <a
                  href="/coupons"
                  className="btn-quiet"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/coupons');
                  }}
                >
                  All Coupons
                </a>
              </div>

              {/* Carousel Controls */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  className="btn-quiet"
                  style={{ minHeight: '38px', minWidth: '38px', padding: '6px' }}
                  onClick={() => setSlideIdx((i) => (i - 1 + spotlightDeals.length) % spotlightDeals.length)}
                  aria-label="Previous featured deal"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn-quiet"
                  style={{ minHeight: '38px', minWidth: '38px', padding: '6px' }}
                  onClick={() => setSlideIdx((i) => (i + 1) % spotlightDeals.length)}
                  aria-label="Next featured deal"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn-quiet"
                  style={{ minHeight: '38px', padding: '6px 12px', fontSize: '0.82rem' }}
                  onClick={() => setPaused((p) => !p)}
                >
                  {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
                  {paused ? 'Play' : 'Pause'}
                </button>
                <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', marginLeft: '4px' }}>
                  {slideIdx + 1} / {spotlightDeals.length}
                </span>
              </div>
            </div>

            <a
              href={`/deals/${activeBannerDeal.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/deals/${activeBannerDeal.slug}`);
              }}
              style={{
                display: 'block',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                border: '1px solid var(--border-subtle)',
                boxShadow: 'var(--gloss-shadow)',
              }}
            >
              <img
                src={activeBannerDeal.imageUrl}
                alt={activeBannerDeal.imageAlt}
                width={760}
                height={420}
                style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover' }}
              />
            </a>
          </div>
        </section>
      )}

      {/* 2. Realistic Rainy FLASH DEALS Section (storm backdrop + animated rain + live countdown) */}
      <section
        aria-labelledby="flash-deals-heading"
        className="dw-rain-stage"
        style={{
          padding: 'clamp(22px, 3.5vw, 34px) clamp(16px, 2.5vw, 28px)',
          marginBottom: '28px',
        }}
      >
        {/* Animated Diagonal Rain Streaks (GPU-only, disabled on reduced motion) */}
        {RAINDROPS.map((drop, i) => (
          <span
            key={i}
            className="dw-raindrop"
            aria-hidden="true"
            style={
              {
                left: drop.left,
                '--rain-dur': drop.dur,
                '--rain-delay': drop.delay,
              } as React.CSSProperties
            }
          />
        ))}

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: '22px' }}>
            <h2
              id="flash-deals-heading"
              style={{
                margin: '0 0 10px',
                fontSize: 'clamp(1.6rem, 3vw, 2.3rem)',
                fontWeight: 900,
                letterSpacing: '0.04em',
                color: '#ffffff',
                textShadow: '0 2px 12px rgba(0, 0, 0, 0.35)',
              }}
            >
              FLASH DEALS
            </h2>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 16px',
                borderRadius: 'var(--radius-sm)',
                background: '#c91d1d',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: '0.92rem',
                boxShadow: '0 6px 18px rgba(0, 0, 0, 0.25)',
              }}
            >
              <Clock size={16} aria-hidden="true" />
              <span>Ends in {formatClockCountdown(earliestFlashEnd, nowMs)}</span>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '16px',
              marginBottom: '22px',
            }}
          >
            {flashDeals.map((deal) => {
              const dropPct = getTotalDropPercent(deal);
              return (
                <article
                  key={deal.id}
                  style={{
                    borderRadius: '18px',
                    background: 'linear-gradient(180deg, #e7f4ff 0%, #ffffff 100%)',
                    color: '#09162e',
                    padding: '14px',
                    boxShadow: '0 14px 30px rgba(0, 18, 46, 0.28)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '10px',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '10px' }}>
                      <span
                        style={{
                          padding: '4px 10px',
                          borderRadius: '8px',
                          background: '#ffffff',
                          border: '1px solid rgba(0, 87, 230, 0.16)',
                          fontWeight: 800,
                          fontSize: '0.8rem',
                          color: '#004ecc',
                        }}
                      >
                        {deal.storeName}
                      </span>
                      <span
                        style={{
                          padding: '4px 10px',
                          borderRadius: '8px',
                          background: '#c91d1d',
                          color: '#ffffff',
                          fontWeight: 800,
                          fontSize: '0.78rem',
                        }}
                      >
                        {dropPct}% off
                      </span>
                    </div>

                    <a
                      href={`/deals/${deal.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/deals/${deal.slug}`);
                      }}
                      style={{ display: 'block', borderRadius: '10px', overflow: 'hidden', marginBottom: '8px', height: '145px' }}
                    >
                      <img
                        src={deal.imageUrl}
                        alt={deal.imageAlt}
                        width={400}
                        height={145}
                        style={{ width: '100%', height: '145px', objectFit: 'cover' }}
                      />
                    </a>

                    <h3
                      style={{
                        margin: '0 0 6px',
                        fontSize: '0.94rem',
                        fontWeight: 700,
                        lineHeight: 1.3,
                        height: '2.6em',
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
                        style={{ color: '#09162e' }}
                      >
                        {deal.title}
                      </a>
                    </h3>

                    <div style={{ fontSize: '0.78rem', color: '#32486d', fontWeight: 600 }}>
                      {deal.couponCode ? (
                        <>Coupon: <strong style={{ fontFamily: 'var(--font-mono)' }}>{'••••' + deal.couponCode.slice(-2)}</strong></>
                      ) : deal.cardOffer ? (
                        <span>{deal.cardOffer}</span>
                      ) : (
                        <span>Direct Price Drop</span>
                      )}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', paddingTop: '8px', borderTop: '1px solid rgba(0, 87, 230, 0.12)' }}>
                    <div>
                      <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#09162e' }}>
                        {formatINR(deal.priceAfterCoupon)}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#5c6f91', textDecoration: 'line-through' }}>
                        {formatINR(deal.originalPrice)}
                      </div>
                    </div>

                    <a
                      href={`/deals/${deal.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/deals/${deal.slug}`);
                      }}
                      className="btn-primary"
                      style={{ minHeight: '40px', padding: '8px 16px', fontSize: '0.86rem' }}
                    >
                      Grab Deal
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div style={{ textAlign: 'center' }}>
            <a
              href="/deals?sort=ending-soon"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/deals?sort=ending-soon');
              }}
              className="btn-yellow"
            >
              View All Flash Deals
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. Merry Christmas & Winter Snow Section (right after Rainy Flash Deals, with Santa & Falling Gifts) */}
      <section
        aria-labelledby="seasonal-heading"
        className="dw-snow-stage"
        style={{
          padding: 'clamp(22px, 3.5vw, 34px) clamp(16px, 2.5vw, 28px)',
          marginBottom: '28px',
        }}
      >
        {/* Falling Snowflakes */}
        {SNOWFLAKES.map((flake, i) => (
          <span
            key={`flake-${i}`}
            className="dw-snowflake"
            aria-hidden="true"
            style={
              {
                left: flake.left,
                '--flake-size': flake.size,
                '--fall-dur': flake.dur,
                '--fall-delay': flake.delay,
              } as React.CSSProperties
            }
          />
        ))}

        {/* Falling Gift Boxes from Sky */}
        {FALLING_GIFTS.map((gift, i) => (
          <svg
            key={`gift-${i}`}
            className="dw-falling-gift"
            aria-hidden="true"
            width="28"
            height="28"
            viewBox="0 0 32 32"
            style={
              {
                left: gift.left,
                '--gift-dur': gift.dur,
                '--gift-delay': gift.delay,
              } as React.CSSProperties
            }
          >
            <rect x="4" y="11" width="24" height="17" rx="3" fill={gift.box} />
            <rect x="2" y="8" width="28" height="5" rx="2" fill={gift.box} />
            <rect x="14" y="8" width="4" height="20" fill={gift.ribbon} />
            <rect x="4" y="16" width="24" height="3.5" fill={gift.ribbon} />
            <path d="M16 8 C12 3, 7 5, 11 8 Z" fill={gift.ribbon} />
            <path d="M16 8 C20 3, 25 5, 21 8 Z" fill={gift.ribbon} />
          </svg>
        ))}

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px',
              marginBottom: '18px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              {/* Custom Santa Claus Vector */}
              <svg
                width="68"
                height="68"
                viewBox="0 0 80 80"
                role="img"
                aria-label="Santa Claus"
                style={{ flexShrink: 0, filter: 'drop-shadow(0 6px 14px rgba(0, 0, 0, 0.3))' }}
              >
                <circle cx="40" cy="40" r="36" fill="rgba(255,255,255,0.14)" />
                {/* Santa Hat */}
                <path d="M18 34 C22 14, 54 12, 62 34 Z" fill="#e03131" />
                <circle cx="61" cy="24" r="5.5" fill="#ffffff" />
                <rect x="16" y="30" width="48" height="8" rx="4" fill="#ffffff" />
                {/* Face */}
                <circle cx="40" cy="46" r="15" fill="#ffd8b8" />
                {/* Eyes */}
                <circle cx="35" cy="43" r="2" fill="#1b2538" />
                <circle cx="45" cy="43" r="2" fill="#1b2538" />
                {/* Rosy Nose */}
                <circle cx="40" cy="47" r="3" fill="#ff7676" />
                {/* Beard */}
                <path d="M23 48 C23 68, 57 68, 57 48 C50 53, 30 53, 23 48 Z" fill="#ffffff" />
                {/* Mustache */}
                <path d="M28 50 Q34 46 40 50 Q46 46 52 50 Q46 54 40 51 Q34 54 28 50 Z" fill="#f1f5f9" />
              </svg>

              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '4px 12px', borderRadius: 'var(--radius-pill)', background: '#ffd43b', color: '#241700', fontWeight: 800, fontSize: '0.8rem', marginBottom: '6px' }}>
                  <Snowflake size={15} aria-hidden="true" />
                  <span>MERRY CHRISTMAS · {activeSeason?.windowLabel}</span>
                </div>
                <h2 id="seasonal-heading" style={{ margin: 0, fontSize: 'clamp(1.4rem, 2.8vw, 2rem)', color: '#ffffff' }}>
                  {activeSeason?.title} — Holiday Gift Drops
                </h2>
                <p style={{ margin: '4px 0 0', fontSize: '0.94rem', color: 'rgba(235, 245, 255, 0.9)' }}>
                  {activeSeason?.subtitle}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }} role="tablist" aria-label="Seasonal events">
              {seasons.map((season) => {
                const selected = season.slug === activeSeason?.slug;
                return (
                  <button
                    key={season.slug}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={selected ? 'btn-yellow' : 'btn-quiet'}
                    style={
                      selected
                        ? { minHeight: '40px', padding: '6px 14px', fontSize: '0.86rem' }
                        : { minHeight: '40px', padding: '6px 14px', fontSize: '0.86rem', background: 'rgba(255,255,255,0.14)', color: '#ffffff', borderColor: 'rgba(255,255,255,0.28)' }
                    }
                    onClick={() => setActiveSeasonSlug(season.slug)}
                  >
                    {season.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="deals-grid">
            {seasonalDeals.map((deal) => (
              <DealCard key={deal.id} deal={deal} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Top Partner Stores Bar (Yellow savings badges) */}
      <section aria-labelledby="top-stores-heading" style={{ marginBottom: '26px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
          <h2 id="top-stores-heading" style={{ margin: 0, fontSize: '1.28rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <StoreIcon size={20} style={{ color: 'var(--ink-accent)' }} aria-hidden="true" />
            Top Stores · Instant Coupon Codes
          </h2>
          <a
            href="/stores"
            className="btn-quiet"
            style={{ minHeight: '38px', padding: '4px 14px', fontSize: '0.86rem' }}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/stores');
            }}
          >
            All {stores.length} Stores →
          </a>
        </div>

        <div className="stores-strip-grid">
          {stores.map((store) => (
            <a
              key={store.slug}
              href={`/stores/${store.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/stores/${store.slug}`);
              }}
              className="gloss-card"
              style={{
                padding: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                textDecoration: 'none',
                color: 'var(--ink-primary)',
              }}
            >
              <StoreLogo name={store.name} domain={store.domain} fallbackText={store.logoText} size={40} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 800, fontSize: '0.92rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {store.name}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--ink-accent)', fontWeight: 700, whiteSpace: 'nowrap' }}>
                  Up to {store.avgSavingsPercent}% · {store.dealCount} deals
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 4. Category & Quick Search Bar */}
      <section aria-label="Categories and popular searches" style={{ marginBottom: '28px' }}>
        <div
          className="gloss-surface"
          style={{
            padding: '12px 16px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.86rem', fontWeight: 700, color: 'var(--ink-muted)', marginRight: '4px' }}>
            <ShoppingBag size={15} aria-hidden="true" />
            Categories:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className="btn-quiet"
              style={{ minHeight: '38px', padding: '5px 14px', fontSize: '0.86rem' }}
              onClick={() => onNavigate(`/deals?category=${encodeURIComponent(cat)}`)}
            >
              {cat}
            </button>
          ))}
          <span style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            <Laptop size={15} style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
            {['Headphones', 'iPad', 'Jeans'].map((term) => (
              <button
                key={term}
                type="button"
                className="btn-quiet"
                style={{ minHeight: '36px', padding: '4px 12px', fontSize: '0.82rem' }}
                onClick={() => onQuickSearch(term)}
              >
                {term}
              </button>
            ))}
          </span>
        </div>
      </section>

      {/* 6. Most Clicked Today */}
      <section aria-labelledby="most-clicked-heading" style={{ marginBottom: '36px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '14px',
            flexWrap: 'wrap',
          }}
        >
          <h2 id="most-clicked-heading" style={{ margin: 0, fontSize: '1.38rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TrendingUp size={21} style={{ color: 'var(--ink-accent)' }} aria-hidden="true" />
            Most Clicked Today
          </h2>
          <a
            href="/deals?sort=most-clicked"
            className="btn-quiet"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/deals?sort=most-clicked');
            }}
          >
            View all trending →
          </a>
        </div>
        <div className="deals-grid">
          {mostClicked.map((deal, idx) => (
            <DealCard key={deal.id} deal={deal} onNavigate={onNavigate} eagerImage={idx < 4} />
          ))}
        </div>
      </section>

      {/* 7. Recommended for You */}
      <section aria-labelledby="recommended-heading" style={{ marginBottom: '36px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '14px',
            flexWrap: 'wrap',
          }}
        >
          <h2 id="recommended-heading" style={{ margin: 0, fontSize: '1.38rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={21} style={{ color: 'var(--ink-accent)' }} aria-hidden="true" />
            Recommended for You
          </h2>
          <a
            href="/deals?sort=recommended"
            className="btn-quiet"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/deals?sort=recommended');
            }}
          >
            See all recommended →
          </a>
        </div>
        <div className="deals-grid">
          {recommended.map((deal) => (
            <DealCard key={deal.id} deal={deal} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      {/* 8. Biggest Price Drops */}
      <section aria-labelledby="drops-heading">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '14px',
            flexWrap: 'wrap',
          }}
        >
          <h2 id="drops-heading" style={{ margin: 0, fontSize: '1.38rem' }}>
            Biggest Price Drops After Coupon
          </h2>
          <a
            href="/deals?sort=biggest-drop"
            className="btn-quiet"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/deals?sort=biggest-drop');
            }}
          >
            See all biggest drops →
          </a>
        </div>
        <div className="deals-grid">
          {topDrops.map((deal) => (
            <DealCard key={deal.id} deal={deal} onNavigate={onNavigate} />
          ))}
        </div>
      </section>
    </div>
  );
}
