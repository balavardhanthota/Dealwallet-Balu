'use client';

import { useCallback, useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { CookieConsent, getStoredConsent } from './CookieConsent';
import { Footer } from './Footer';
import { Header } from './Header';
import { MobileBottomNav } from './MobileBottomNav';
import { StateFeedback } from './StateFeedback';

export function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname() || '/';
  const [searchText, setSearchText] = useState('');
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [showConsent, setShowConsent] = useState(false);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    try {
      const savedScheme = localStorage.getItem('dw-color-scheme');
      if (savedScheme === 'light' || savedScheme === 'dark') {
        document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', savedScheme);
      }
      setUserEmail(localStorage.getItem('dw-user-email'));
      const q = new URLSearchParams(window.location.search).get('q');
      if (q) setSearchText(q);
    } catch {
      // ignore
    }
    setShowConsent(getStoredConsent() === null);
    setIsOffline(!navigator.onLine);

    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const navigate = useCallback(
    (path: string) => {
      router.push(path);
    },
    [router]
  );

  function handleSearchSubmit(val: string) {
    const trimmed = val.trim();
    navigate(trimmed ? `/deals?q=${encodeURIComponent(trimmed)}` : '/deals');
  }

  function handleAcceptCookies() {
    try {
      localStorage.setItem('dw-analytics-consent', 'accepted');
    } catch {
      // ignore
    }
    setShowConsent(false);
  }

  function handleRejectCookies() {
    try {
      localStorage.setItem('dw-analytics-consent', 'rejected');
    } catch {
      // ignore
    }
    setShowConsent(false);
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="scroll-progress-bar" aria-hidden="true" />

      <Header
        currentPath={pathname}
        searchValue={searchText}
        onSearchChange={setSearchText}
        onSearchSubmit={handleSearchSubmit}
        onNavigate={navigate}
        userEmail={userEmail}
      />

      <main id="main-content" tabIndex={-1} style={{ minHeight: '70dvh' }}>
        {isOffline ? (
          <div className="container" style={{ paddingTop: '32px' }}>
            <StateFeedback
              kind="offline"
              title="You are offline"
              description="Reconnect to the internet to check live store prices and verified coupons."
              actionLabel="Retry connection"
              onAction={() => window.location.reload()}
            />
          </div>
        ) : (
          children
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenCookieSettings={() => setShowConsent(true)}
      />

      <MobileBottomNav currentPath={pathname} onNavigate={navigate} />

      <CookieConsent
        visible={showConsent}
        onAccept={handleAcceptCookies}
        onReject={handleRejectCookies}
        onOpenPrivacy={() => navigate('/privacy')}
      />
    </>
  );
}
