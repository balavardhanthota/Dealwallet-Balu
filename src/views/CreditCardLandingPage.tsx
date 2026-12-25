'use client';

import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
  ShieldCheck,
  Sparkles,
  Store as StoreIcon,
} from 'lucide-react';
import cardsData from '../data/creditCards.json';
import { DealCard } from '../components/DealCard';
import { StateFeedback } from '../components/StateFeedback';
import { StoreLogo } from '../components/StoreLogo';
import type { CreditCardOffer } from '../types/deal';
import { formatINR, formatLastChecked, getStoreBySlug, queryDeals } from '../utils/dealEngine';

interface CreditCardLandingPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

const ALL_CARDS = cardsData as CreditCardOffer[];

export function CreditCardLandingPage({ slug, onNavigate }: CreditCardLandingPageProps) {
  const card = ALL_CARDS.find((c) => c.slug === slug);

  if (!card) {
    return (
      <div className="container" style={{ paddingTop: '32px' }}>
        <StateFeedback
          kind="error"
          title="Credit card not found"
          description="We could not find that credit card. Browse all shopping credit cards instead."
          actionLabel="View All Credit Cards"
          onAction={() => onNavigate('/credit-cards')}
        />
      </div>
    );
  }

  const partnerDeals = queryDeals({ limit: 24 })
    .items.filter((d) => card.partnerStores.includes(d.storeSlug))
    .slice(0, 4);

  const relatedCards = ALL_CARDS.filter((c) => c.id !== card.id).slice(0, 3);

  return (
    <div className="container" style={{ paddingTop: '24px' }}>
      <button
        type="button"
        className="btn-quiet"
        onClick={() => onNavigate('/credit-cards')}
        style={{ marginBottom: '16px' }}
      >
        <ArrowLeft size={16} aria-hidden="true" />
        All credit cards
      </button>

      {/* Credit Card Hero Landing */}
      <article
        className="gloss-surface"
        style={{
          padding: 'clamp(22px, 3.5vw, 38px)',
          marginBottom: '32px',
          background:
            'linear-gradient(135deg, light-dark(#fffbeb, #1c1607) 0%, light-dark(#fef3c7, #17140b) 100%)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '28px',
            alignItems: 'center',
          }}
        >
          {/* Visual Card Mockup */}
          <div
            style={{
              borderRadius: '22px',
              padding: '26px',
              background: card.cardGradient,
              color: '#ffffff',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
              minHeight: '210px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 800, fontSize: '1.1rem' }}>{card.bank}</span>
              <span
                style={{
                  padding: '4px 12px',
                  borderRadius: 'var(--radius-pill)',
                  background: card.isLifetimeFree ? '#ffd43b' : 'rgba(255,255,255,0.2)',
                  color: card.isLifetimeFree ? '#1f1400' : '#ffffff',
                  fontWeight: 800,
                  fontSize: '0.8rem',
                }}
              >
                {card.isLifetimeFree ? 'Lifetime Free' : card.network}
              </span>
            </div>

            <div style={{ marginBlock: '18px' }}>
              <div
                style={{
                  width: '46px',
                  height: '34px',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #ffe066, #d49b00)',
                }}
                aria-hidden="true"
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '12px' }}>
              <div>
                <div style={{ fontSize: '0.78rem', opacity: 0.8 }}>{card.bestFor}</div>
                <div style={{ fontWeight: 800, fontSize: '1.12rem' }}>{card.name}</div>
              </div>
              <span style={{ fontWeight: 700, fontSize: '0.9rem', opacity: 0.9 }}>{card.network}</span>
            </div>
          </div>

          {/* Card Details & Apply CTA */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
              <span
                style={{
                  padding: '4px 12px',
                  borderRadius: 'var(--radius-pill)',
                  background: '#ffd43b',
                  color: '#1f1400',
                  fontWeight: 800,
                  fontSize: '0.82rem',
                }}
              >
                {card.bestFor}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                <Clock size={14} aria-hidden="true" />
                {formatLastChecked(card.lastCheckedISO)}
              </span>
            </div>

            <h1 style={{ margin: '0 0 10px', fontSize: 'clamp(1.5rem, 2.8vw, 2.15rem)' }}>
              {card.name}
            </h1>

            <p style={{ margin: '0 0 18px', fontSize: '1.02rem', color: 'var(--ink-secondary)' }}>
              {card.instantDiscountHighlight}
            </p>

            {/* Key Fee Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '12px',
                padding: '14px 16px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-elevated-strong)',
                border: '1px solid var(--border-subtle)',
                marginBottom: '18px',
              }}
            >
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>Joining Fee</div>
                <div style={{ fontWeight: 800, fontSize: '1.08rem' }}>
                  {card.joiningFee === 0 ? '₹0 (Free)' : formatINR(card.joiningFee)}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>Annual Fee</div>
                <div style={{ fontWeight: 800, fontSize: '1.08rem' }}>
                  {card.annualFee === 0 ? '₹0 (Lifetime Free)' : formatINR(card.annualFee)}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>Min Eligibility</div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{card.eligibilityMinIncome}</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
              <a
                href={card.applyUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="btn-primary"
                style={{ minHeight: '50px', paddingInline: '26px', fontSize: '1rem' }}
              >
                Apply on {card.bank}
                <ExternalLink size={17} aria-hidden="true" />
              </a>
            </div>

            <p style={{ display: 'flex', alignItems: 'center', gap: '6px', margin: 0, fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
              <Info size={15} aria-hidden="true" />
              DealWallet may earn a commission on approved applications. DealWallet does not offer cashback.
            </p>
          </div>
        </div>
      </article>

      {/* Benefits & Fee Waiver Breakdown */}
      <section
        aria-labelledby="card-highlights-heading"
        className="gloss-surface"
        style={{ padding: '24px', marginBottom: '32px' }}
      >
        <h2 id="card-highlights-heading" style={{ margin: '0 0 14px', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldCheck size={20} style={{ color: 'var(--ink-accent)' }} aria-hidden="true" />
          Card Perks, Welcome Bonus &amp; Fee Waiver
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'start' }}>
            <CheckCircle2 size={18} style={{ color: 'var(--status-success-ink)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
            <div>
              <strong>Welcome Benefit</strong>
              <p style={{ margin: '4px 0 0', fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>{card.welcomeBonus}</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'start' }}>
            <CheckCircle2 size={18} style={{ color: 'var(--status-success-ink)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
            <div>
              <strong>Fee Waiver Condition</strong>
              <p style={{ margin: '4px 0 0', fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>{card.feeWaiverRule}</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'start' }}>
            <Sparkles size={18} style={{ color: 'var(--ink-accent)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
            <div>
              <strong>Partner Stores</strong>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
                {card.partnerStores.map((sSlug) => {
                  const store = getStoreBySlug(sSlug);
                  if (!store) return null;
                  return (
                    <a
                      key={sSlug}
                      href={`/stores/${sSlug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/stores/${sSlug}`);
                      }}
                      className="btn-quiet"
                      style={{ minHeight: '36px', padding: '4px 10px', fontSize: '0.82rem' }}
                    >
                      <StoreLogo name={store.name} domain={store.domain} fallbackText={store.logoText} size={20} />
                      {store.name}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Deals on Partner Stores */}
      {partnerDeals.length > 0 && (
        <section aria-labelledby="card-deals-heading" style={{ marginBottom: '36px' }}>
          <h2 id="card-deals-heading" style={{ margin: '0 0 14px', fontSize: '1.35rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <StoreIcon size={20} style={{ color: 'var(--ink-accent)' }} aria-hidden="true" />
            Live Deals at Partner Stores
          </h2>
          <div className="deals-grid">
            {partnerDeals.map((deal) => (
              <DealCard key={deal.id} deal={deal} onNavigate={onNavigate} />
            ))}
          </div>
        </section>
      )}

      {/* Other Credit Cards */}
      <section aria-labelledby="more-cards-heading">
        <h2 id="more-cards-heading" style={{ margin: '0 0 14px', fontSize: '1.3rem' }}>
          Compare Other Shopping Cards
        </h2>
        <div className="stores-grid">
          {relatedCards.map((other) => (
            <a
              key={other.id}
              href={`/credit-cards/${other.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/credit-cards/${other.slug}`);
              }}
              className="gloss-card"
              style={{ padding: '18px', textDecoration: 'none', color: 'var(--ink-primary)', display: 'grid', gap: '8px' }}
            >
              <div style={{ fontWeight: 800, fontSize: '0.84rem', color: 'var(--ink-accent)' }}>{other.bank}</div>
              <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>{other.name}</div>
              <div style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                {other.isLifetimeFree ? 'Lifetime Free (₹0)' : `Annual Fee ${formatINR(other.annualFee)}`} · View details →
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
