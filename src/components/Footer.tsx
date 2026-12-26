'use client';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenCookieSettings: () => void;
}

export function Footer({ onNavigate, onOpenCookieSettings }: FooterProps) {
  return (
    <footer
      style={{
        marginTop: '64px',
        paddingBlock: '40px 32px',
        borderTop: '1px solid var(--border-subtle)',
        background: 'var(--bg-elevated)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '28px',
            marginBottom: '28px',
          }}
        >
          <div>
            <img
              src="/dealwallet-logo.png"
              alt="DealWallet"
              width={145}
              height={34}
              loading="lazy"
              style={{ height: '32px', width: 'auto', marginBottom: '12px' }}
            />
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-secondary)', maxWidth: '34ch' }}>
              Find verified deals, calculate your exact final price after coupon in ₹, and jump straight to the store without needing an account.
            </p>
          </div>

          <div>
            <h2 style={{ margin: '0 0 10px', fontSize: '1rem' }}>Explore</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '8px' }}>
              {[
                { label: 'All Live Deals', path: '/deals' },
                { label: 'Verified Coupons', path: '/coupons' },
                { label: 'Store Directory', path: '/stores' },
                { label: 'Categories', path: '/categories' },
                { label: 'Credit Cards', path: '/credit-cards' },
                { label: 'Shopping Blog', path: '/blog' },
              ].map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.path);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 style={{ margin: '0 0 10px', fontSize: '1rem' }}>Account &amp; Legal</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '8px' }}>
              {[
                { label: 'Sign in / Register', path: '/login' },
                { label: 'Terms & Conditions', path: '/terms' },
                { label: 'Privacy Policy (DPDP 2025)', path: '/privacy' },
              ].map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.path);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenCookieSettings}
                  style={{
                    background: 'none',
                    border: 0,
                    padding: 0,
                    color: 'var(--ink-accent)',
                    cursor: 'pointer',
                    fontWeight: 500,
                    minHeight: '44px',
                  }}
                >
                  Cookie &amp; Analytics Preferences
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            paddingTop: '18px',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '12px',
            fontSize: '0.84rem',
            color: 'var(--ink-muted)',
          }}
        >
          <span>
            Affiliate Disclosure: DealWallet may earn a commission when you buy through store links. DealWallet does not offer cashback.
          </span>
          <span>© 2026 DealWallet. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
