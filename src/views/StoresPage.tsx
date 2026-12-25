'use client';

import { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { StoreLogo } from '../components/StoreLogo';
import { getActiveStores } from '../utils/dealEngine';

interface StoresPageProps {
  onNavigate: (path: string) => void;
}

export function StoresPage({ onNavigate }: StoresPageProps) {
  const stores = getActiveStores();
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  async function copyStoreCode(slug: string, code: string) {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // ignore
    }
    setCopiedSlug(slug);
    window.setTimeout(() => setCopiedSlug(null), 2000);
  }

  return (
    <div className="container" style={{ paddingTop: '24px' }}>
      <div className="gloss-surface" style={{ padding: '24px', marginBottom: '24px' }}>
        <h1 style={{ margin: '0 0 6px', fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)' }}>
          Partner Stores with Live Deals
        </h1>
        <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>
          Every store below has active, price-checked deals and verified checkout codes.
        </p>
      </div>

      <div className="stores-grid">
        {stores.map((store) => (
          <article
            key={store.slug}
            className="gloss-card reveal-on-scroll"
            style={{
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '16px',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '12px' }}>
                <StoreLogo name={store.name} domain={store.domain} fallbackText={store.logoText} size={54} />
                <div>
                  <h2 style={{ margin: 0, fontSize: '1.2rem' }}>{store.name}</h2>
                  <div style={{ fontSize: '0.84rem', color: 'var(--ink-accent)', fontWeight: 700 }}>
                    {store.dealCount} live deals · Avg {store.avgSavingsPercent}% drop
                  </div>
                </div>
              </div>

              <p style={{ margin: '0 0 14px', fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                {store.tagline}
              </p>

              <button
                type="button"
                className="btn-gold-chip"
                onClick={() => copyStoreCode(store.slug, store.featuredCoupon)}
                style={{ width: '100%', justifyContent: 'space-between' }}
              >
                <span>{store.featuredCoupon}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontFamily: 'var(--font-sans)', fontSize: '0.82rem' }}>
                  {copiedSlug === store.slug ? (
                    <>
                      <Check size={15} aria-hidden="true" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={15} aria-hidden="true" />
                      Copy code
                    </>
                  )}
                </span>
              </button>
            </div>

            <a
              href={`/stores/${store.slug}`}
              className="btn-primary"
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/stores/${store.slug}`);
              }}
            >
              Open {store.name} Store
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
