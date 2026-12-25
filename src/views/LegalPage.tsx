'use client';

import { ArrowLeft } from 'lucide-react';

interface LegalPageProps {
  doc: 'terms' | 'privacy';
  onNavigate: (path: string) => void;
  onOpenCookieSettings: () => void;
}

export function LegalPage({ doc, onNavigate, onOpenCookieSettings }: LegalPageProps) {
  return (
    <div className="container" style={{ paddingTop: '24px', maxWidth: '820px' }}>
      <button
        type="button"
        className="btn-quiet"
        onClick={() => onNavigate('/')}
        style={{ marginBottom: '16px' }}
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to Home
      </button>

      <article className="gloss-surface" style={{ padding: 'clamp(24px, 4vw, 40px)' }}>
        {doc === 'terms' ? (
          <>
            <h1 style={{ margin: '0 0 8px' }}>Terms &amp; Conditions</h1>
            <p style={{ color: 'var(--ink-muted)', marginTop: 0 }}>Last updated: 24 December 2026</p>

            <h2>1. What DealWallet Does</h2>
            <p>
              DealWallet helps shoppers discover active product deals, view calculated prices after applying store coupon codes, and visit partner stores directly. You do not need an account to browse deals, copy coupons, or visit stores.
            </p>

            <h2>2. Affiliate Disclosure &amp; No Cashback</h2>
            <p>
              DealWallet may earn an affiliate commission when you purchase a product through our outbound store links. <strong>DealWallet does not offer cashback</strong> or wallet rewards on purchases.
            </p>

            <h2>3. Prices, Coupons &amp; Availability</h2>
            <p>
              Store prices and coupon codes change frequently. We display the exact timestamp when each price was last checked and the real offer end time provided by the store. Final prices are always confirmed on the partner store’s checkout page.
            </p>

            <h2>4. Acceptable Use</h2>
            <p>
              You agree not to scrape, automate bulk requests, or misuse DealWallet redirect links. Outbound redirects are restricted to approved partner store domains.
            </p>
          </>
        ) : (
          <>
            <h1 style={{ margin: '0 0 8px' }}>Privacy Policy</h1>
            <p style={{ color: 'var(--ink-muted)', marginTop: 0 }}>
              Prepared in alignment with India’s Digital Personal Data Protection Rules, 2025 · Last updated: 24 December 2026
            </p>

            <h2>1. Data We Collect (Minimal by Design)</h2>
            <p>
              You can use DealWallet without creating an account. If you choose to sign in, we collect only your email address and optional display name. Passwords are never stored in plain text.
            </p>

            <h2>2. Analytics &amp; Cookie Consent</h2>
            <p>
              Analytics do not start until you explicitly select <strong>Accept all</strong>. Selecting <strong>Reject all</strong> keeps analytics completely disabled. You can change your choice anytime.
            </p>
            <p>
              <button type="button" className="btn-quiet" onClick={onOpenCookieSettings}>
                Manage Cookie &amp; Analytics Preferences
              </button>
            </p>

            <h2>3. Your Rights Under DPDP Rules, 2025</h2>
            <ul>
              <li><strong>Right to Access:</strong> View the personal data associated with your account.</li>
              <li><strong>Right to Correction:</strong> Update your display name or contact details anytime.</li>
              <li><strong>Right to Erasure:</strong> Delete your account and stored preferences permanently from the Account page.</li>
              <li><strong>Right to Withdraw Consent:</strong> Reject analytics or unsubscribe from price alerts at any time.</li>
            </ul>
          </>
        )}
      </article>
    </div>
  );
}
