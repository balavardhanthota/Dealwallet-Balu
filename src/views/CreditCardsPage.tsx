'use client';

import { useState } from 'react';
import {
  Check,
  Clock,
  CreditCard,
  ExternalLink,
  Flame,
  Info,
  Scale,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import cardsData from '../data/creditCards.json';
import { StateFeedback } from '../components/StateFeedback';
import type { CreditCardOffer } from '../types/deal';
import { formatINR, formatLastChecked, getStoreBySlug } from '../utils/dealEngine';

interface CreditCardsPageProps {
  onNavigate: (path: string) => void;
}

const ALL_CARDS = cardsData as CreditCardOffer[];

export function CreditCardsPage({ onNavigate }: CreditCardsPageProps) {
  const [category, setCategory] = useState('All');
  const [bankFilter, setBankFilter] = useState('');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'lowest-fee' | 'ltf-first'>('popular');
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const categories = ['All', 'Lifetime Free', 'Online Shopping', 'Fashion & Lifestyle', 'Travel & Lounge'];
  const banks = Array.from(new Set(ALL_CARDS.map((c) => c.bank)));

  const filtered = ALL_CARDS.filter((card) => {
    if (category === 'Lifetime Free' && !card.isLifetimeFree) return false;
    if (category !== 'All' && category !== 'Lifetime Free' && card.bestFor !== category) return false;
    if (bankFilter && card.bank !== bankFilter) return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      const hay = `${card.name} ${card.bank} ${card.bestFor} ${card.instantDiscountHighlight}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'lowest-fee') return a.annualFee - b.annualFee;
    if (sortBy === 'ltf-first') return Number(b.isLifetimeFree) - Number(a.isLifetimeFree);
    return b.clicks - a.clicks;
  });

  const comparedCards = ALL_CARDS.filter((c) => compareIds.includes(c.id));

  function toggleCompare(id: string) {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  }

  return (
    <div className="container" style={{ paddingTop: '24px' }}>
      {/* Hero Banner */}
      <section
        className="gloss-surface"
        style={{
          padding: 'clamp(20px, 3.2vw, 34px)',
          marginBottom: '24px',
          background:
            'linear-gradient(130deg, light-dark(#fffbeb, #1c1607) 0%, light-dark(#fef3c7, #17140b) 100%)',
          borderColor: 'var(--border-strong)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '18px' }}>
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
              <CreditCard size={14} aria-hidden="true" />
              Bank Sale Discounts &amp; Shopping Cards
            </span>
            <h1 style={{ margin: '0 0 6px', fontSize: 'clamp(1.6rem, 3vw, 2.25rem)' }}>
              Best Credit Cards for Online Deals in India
            </h1>
            <p style={{ margin: 0, color: 'var(--ink-secondary)', maxWidth: '62ch' }}>
              Compare joining fees, annual fee waivers, lifetime-free options, and instant bank discount perks across Amazon, Flipkart, Myntra, and Croma.
            </p>
          </div>

          {/* Search & Sort Controls */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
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
              <label htmlFor="cc-search" className="sr-only">
                Search credit cards
              </label>
              <input
                id="cc-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search card or bank..."
                style={{ border: 0, outline: 'none', background: 'transparent', minHeight: '42px', width: '175px' }}
              />
            </div>

            <label htmlFor="cc-bank-filter" className="sr-only">
              Filter by bank
            </label>
            <select
              id="cc-bank-filter"
              value={bankFilter}
              onChange={(e) => setBankFilter(e.target.value)}
              className="btn-quiet"
              style={{ background: 'var(--bg-elevated-strong)' }}
            >
              <option value="">All Banks</option>
              {banks.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            <label htmlFor="cc-sort" className="sr-only">
              Sort credit cards
            </label>
            <select
              id="cc-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'popular' | 'lowest-fee' | 'ltf-first')}
              className="btn-quiet"
              style={{ background: 'var(--bg-elevated-strong)' }}
            >
              <option value="popular">Sort: Most Popular</option>
              <option value="ltf-first">Sort: Lifetime Free First</option>
              <option value="lowest-fee">Sort: Lowest Annual Fee</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '16px' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={category === cat ? 'btn-primary' : 'btn-quiet'}
              style={{ minHeight: '40px', padding: '6px 14px', fontSize: '0.88rem' }}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Side-by-Side Comparison Panel (when 1-3 cards selected) */}
      {comparedCards.length > 0 && (
        <section
          aria-label="Card comparison"
          className="gloss-surface"
          style={{ padding: '18px 20px', marginBottom: '24px', borderColor: 'var(--border-strong)' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '10px' }}>
            <h2 style={{ margin: 0, fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Scale size={18} style={{ color: 'var(--ink-accent)' }} aria-hidden="true" />
              Comparing {comparedCards.length} of 3 Cards
            </h2>
            <button type="button" className="btn-quiet" onClick={() => setCompareIds([])}>
              <X size={15} aria-hidden="true" />
              Clear compare
            </button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)', textAlign: 'left' }}>
                  <th style={{ padding: '8px' }}>Card</th>
                  <th style={{ padding: '8px' }}>Joining / Annual Fee</th>
                  <th style={{ padding: '8px' }}>Fee Waiver</th>
                  <th style={{ padding: '8px' }}>Key Perk</th>
                </tr>
              </thead>
              <tbody>
                {comparedCards.map((c) => (
                  <tr key={c.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '10px 8px', fontWeight: 700 }}>{c.name}</td>
                    <td style={{ padding: '10px 8px' }}>
                      {c.isLifetimeFree ? 'Lifetime Free (₹0)' : `${formatINR(c.joiningFee)} / ${formatINR(c.annualFee)}`}
                    </td>
                    <td style={{ padding: '10px 8px', color: 'var(--ink-secondary)' }}>{c.feeWaiverRule}</td>
                    <td style={{ padding: '10px 8px' }}>{c.instantDiscountHighlight}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Credit Cards Grid */}
      {filtered.length === 0 ? (
        <StateFeedback
          kind="empty"
          title="No credit cards match your filter"
          description="Try clearing your search or selecting All Banks."
          actionLabel="Reset filters"
          onAction={() => {
            setCategory('All');
            setBankFilter('');
            setSearch('');
          }}
        />
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))',
            gap: '18px',
          }}
        >
          {filtered.map((card) => {
            const isCompared = compareIds.includes(card.id);
            return (
              <article
                key={card.id}
                className="gloss-card reveal-on-scroll"
                style={{
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '14px',
                }}
              >
                <div>
                  {/* Realistic Mini Card Visual */}
                  <div
                    style={{
                      borderRadius: '16px',
                      padding: '18px',
                      background: card.cardGradient,
                      color: '#ffffff',
                      marginBottom: '14px',
                      boxShadow: '0 10px 22px rgba(0, 0, 0, 0.25)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      minHeight: '132px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 800, fontSize: '0.92rem' }}>{card.bank}</span>
                      <span
                        style={{
                          padding: '3px 10px',
                          borderRadius: 'var(--radius-pill)',
                          background: card.isLifetimeFree ? '#ffd43b' : 'rgba(255,255,255,0.2)',
                          color: card.isLifetimeFree ? '#1f1400' : '#ffffff',
                          fontWeight: 800,
                          fontSize: '0.75rem',
                        }}
                      >
                        {card.isLifetimeFree ? 'Lifetime Free' : card.network}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '18px' }}>
                      <div
                        style={{
                          width: '36px',
                          height: '26px',
                          borderRadius: '6px',
                          background: 'linear-gradient(135deg, #ffe066, #d49b00)',
                        }}
                        aria-hidden="true"
                      />
                      <span style={{ fontSize: '0.8rem', opacity: 0.85 }}>{card.network} · {card.bestFor}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', color: 'var(--ink-muted)', marginBottom: '6px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Flame size={13} style={{ color: 'var(--ink-accent)' }} aria-hidden="true" />
                      {(card.clicks / 1000).toFixed(1)}k views
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={12} aria-hidden="true" />
                      {formatLastChecked(card.lastCheckedISO)}
                    </span>
                  </div>

                  <h2 style={{ margin: '0 0 8px', fontSize: '1.15rem', lineHeight: 1.3 }}>
                    <a
                      href={`/credit-cards/${card.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/credit-cards/${card.slug}`);
                      }}
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {card.name}
                    </a>
                  </h2>

                  <p style={{ margin: '0 0 12px', fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                    {card.instantDiscountHighlight}
                  </p>

                  {/* Fee & Eligibility Box */}
                  <div
                    style={{
                      padding: '12px',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--bg-tint)',
                      border: '1px solid var(--border-subtle)',
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '10px',
                      fontSize: '0.84rem',
                      marginBottom: '12px',
                    }}
                  >
                    <div>
                      <div style={{ color: 'var(--ink-muted)', fontSize: '0.76rem' }}>Joining Fee</div>
                      <div style={{ fontWeight: 800 }}>
                        {card.joiningFee === 0 ? '₹0 (Free)' : formatINR(card.joiningFee)}
                      </div>
                    </div>
                    <div>
                      <div style={{ color: 'var(--ink-muted)', fontSize: '0.76rem' }}>Annual Fee</div>
                      <div style={{ fontWeight: 800 }}>
                        {card.annualFee === 0 ? '₹0 (Lifetime Free)' : formatINR(card.annualFee)}
                      </div>
                    </div>
                    <div style={{ gridColumn: '1 / -1', fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
                      <Sparkles size={12} style={{ verticalAlign: 'middle', marginRight: '4px' }} aria-hidden="true" />
                      {card.welcomeBonus}
                    </div>
                  </div>

                  {/* Partner Store Chips */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '6px' }}>
                    {card.partnerStores.map((slug) => {
                      const store = getStoreBySlug(slug);
                      if (!store) return null;
                      return (
                        <a
                          key={slug}
                          href={`/stores/${slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/stores/${slug}`);
                          }}
                          className="btn-quiet"
                          style={{ minHeight: '32px', padding: '2px 10px', fontSize: '0.78rem' }}
                        >
                          {store.name}
                        </a>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                    <a
                      href={`/credit-cards/${card.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/credit-cards/${card.slug}`);
                      }}
                      className="btn-primary"
                      style={{ flex: 1 }}
                    >
                      View Card &amp; Offers
                    </a>
                    <a
                      href={card.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="btn-quiet"
                      aria-label={`Apply for ${card.name} on ${card.bank}`}
                    >
                      <ExternalLink size={16} aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      className="btn-quiet"
                      onClick={() => toggleCompare(card.id)}
                      aria-pressed={isCompared}
                    >
                      {isCompared ? <Check size={16} aria-hidden="true" /> : <Scale size={16} aria-hidden="true" />}
                      {isCompared ? 'Added' : 'Compare'}
                    </button>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                    <Info size={12} aria-hidden="true" />
                    <span>Eligibility: {card.eligibilityMinIncome} · DealWallet may earn a commission.</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
