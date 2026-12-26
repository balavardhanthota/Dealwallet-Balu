'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Search, Sun, User, X } from 'lucide-react';
import { formatINR, queryDeals } from '../utils/dealEngine';

interface HeaderProps {
  currentPath: string;
  searchValue: string;
  onSearchChange: (val: string) => void;
  onSearchSubmit: (val: string) => void;
  onNavigate: (path: string) => void;
  userEmail: string | null;
}

export function Header({
  currentPath,
  searchValue,
  onSearchChange,
  onSearchSubmit,
  onNavigate,
  userEmail,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('dw-color-scheme');
      if (saved === 'dark') {
        setIsDark(true);
        return;
      }
      if (saved === 'light') {
        setIsDark(false);
        return;
      }
    } catch {
      // ignore
    }
    setIsDark(window.matchMedia('(prefers-color-scheme: dark)').matches);
  }, []);

  const drawerRef = useRef<HTMLDialogElement>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestions =
    searchValue.trim().length >= 2
      ? queryDeals({ search: searchValue, limit: 4 }).items
      : [];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'dw-color-scheme') {
        const meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) meta.setAttribute('content', e.newValue ?? 'light dark');
        if (e.newValue === 'dark') setIsDark(true);
        else if (e.newValue === 'light') setIsDark(false);
        else setIsDark(window.matchMedia('(prefers-color-scheme: dark)').matches);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  function toggleTheme() {
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const targetDark = !isDark;
    const targetScheme = targetDark ? 'dark' : 'light';
    const meta = document.querySelector('meta[name="color-scheme"]');

    try {
      if (targetDark === systemDark) {
        localStorage.removeItem('dw-color-scheme');
        if (meta) meta.setAttribute('content', 'light dark');
      } else {
        localStorage.setItem('dw-color-scheme', targetScheme);
        if (meta) meta.setAttribute('content', targetScheme);
      }
    } catch {
      if (meta) meta.setAttribute('content', targetScheme);
    }
    setIsDark(targetDark);
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSearchSubmit(searchValue);
  }

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Deals', path: '/deals' },
    { label: 'Coupons', path: '/coupons' },
    { label: 'Stores', path: '/stores' },
    { label: 'Categories', path: '/categories' },
    { label: 'Credit Cards', path: '/credit-cards' },
    { label: 'Blog', path: '/blog' },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        paddingBlock: scrolled ? '8px' : '12px',
        background: 'var(--bg-elevated)',
        backdropFilter: 'blur(20px) saturate(170%)',
        WebkitBackdropFilter: 'blur(20px) saturate(170%)',
        borderBottom: '1px solid var(--border-subtle)',
        boxShadow: scrolled ? 'var(--gloss-shadow)' : 'none',
        transition: 'padding 0.2s ease, box-shadow 0.2s ease',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          flexWrap: 'wrap',
        }}
      >
        {/* Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: '44px',
            flexShrink: 0,
          }}
          aria-label="DealWallet Home"
        >
          <img
            src="/dealwallet-logo.png"
            alt="DealWallet"
            width={154}
            height={36}
            style={{ height: '34px', width: 'auto', objectFit: 'contain' }}
          />
        </a>

        {/* Always-Visible Search Bar with JSON Autocomplete */}
        <div style={{ position: 'relative', flex: '1 1 220px' }}>
          <form
            role="search"
            onSubmit={(e) => {
              setShowSuggestions(false);
              handleFormSubmit(e);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 6px 4px 14px',
              borderRadius: 'var(--radius-pill)',
              background: 'var(--bg-elevated-strong)',
              border: '1px solid var(--border-subtle)',
              boxShadow: 'inset 0 1px 2px rgba(0, 40, 120, 0.06)',
            }}
          >
            <Search size={18} style={{ color: 'var(--ink-muted)', flexShrink: 0 }} aria-hidden="true" />
            <label htmlFor="dw-global-search" className="sr-only">
              Search deals, coupons, or stores
            </label>
            <input
              id="dw-global-search"
              type="search"
              value={searchValue}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => window.setTimeout(() => setShowSuggestions(false), 180)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setShowSuggestions(true);
              }}
              placeholder="Search deals, coupons, or stores..."
              style={{
                width: '100%',
                minWidth: 0,
                border: 0,
                outline: 'none',
                background: 'transparent',
                fontSize: '0.92rem',
                minHeight: '38px',
              }}
            />
            <button
              type="submit"
              className="btn-primary"
              style={{ minHeight: '38px', padding: '6px 14px', fontSize: '0.86rem' }}
            >
              Search
            </button>
          </form>

          {showSuggestions && suggestions.length > 0 && (
            <div
              role="listbox"
              aria-label="Search suggestions"
              className="gloss-surface"
              style={{
                position: 'absolute',
                top: 'calc(100% + 6px)',
                left: 0,
                right: 0,
                zIndex: 200,
                padding: '8px',
                background: 'var(--bg-elevated-strong)',
                display: 'grid',
                gap: '4px',
              }}
            >
              {suggestions.map((item) => (
                <a
                  key={item.id}
                  href={`/deals/${item.slug}`}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setShowSuggestions(false);
                    onNavigate(`/deals/${item.slug}`);
                  }}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 10px',
                    borderRadius: '10px',
                    color: 'var(--ink-primary)',
                    fontSize: '0.88rem',
                  }}
                >
                  <span style={{ fontWeight: 600 }}>{item.title}</span>
                  <strong style={{ whiteSpace: 'nowrap', color: 'var(--ink-accent)' }}>
                    {formatINR(item.priceAfterCoupon)}
                  </strong>
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Desktop Nav */}
        <nav
          aria-label="Main navigation"
          className="dw-desktop-nav"
          style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          {navItems.map((item) => {
            const active = currentPath === item.path || currentPath.startsWith(`${item.path}/`);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.path);
                }}
                className="btn-quiet"
                style={{
                  background: active ? 'var(--bg-tint-strong)' : 'transparent',
                  borderColor: active ? 'var(--border-strong)' : 'transparent',
                  color: active ? 'var(--ink-accent)' : 'var(--ink-primary)',
                }}
              >
                {item.label}
              </a>
            );
          })}

          <button
            type="button"
            className="btn-quiet"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            style={{ padding: '8px 12px' }}
          >
            {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>

          <a
            href={userEmail ? '/account' : '/login'}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(userEmail ? '/account' : '/login');
            }}
            className="btn-quiet"
          >
            <User size={16} aria-hidden="true" />
            <span>{userEmail ? 'Account' : 'Sign in'}</span>
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="btn-quiet dw-mobile-menu-btn"
          onClick={() => drawerRef.current?.showModal()}
          aria-label="Open navigation menu"
        >
          <Menu size={20} aria-hidden="true" />
        </button>
      </div>

      {/* Responsive CSS for nav visibility */}
      <style>{`
        .dw-mobile-menu-btn { display: none; }
        @media (max-width: 1120px) {
          .dw-desktop-nav { display: none !important; }
          .dw-mobile-menu-btn { display: inline-flex; }
        }
      `}</style>

      {/* Mobile Navigation Drawer (<dialog>) */}
      <dialog ref={drawerRef} closedby="any" aria-labelledby="mobile-nav-title">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <h1 id="mobile-nav-title" style={{ margin: 0, fontSize: '1.2rem' }}>
            Menu
          </h1>
          <button
            type="button"
            className="btn-quiet"
            onClick={() => drawerRef.current?.close()}
            aria-label="Close menu"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div style={{ display: 'grid', gap: '10px', minWidth: '240px' }}>
          {[
            ...navItems,
            { label: userEmail ? 'My Account' : 'Sign in / Create Account', path: userEmail ? '/account' : '/login' },
            { label: 'Terms & Conditions', path: '/terms' },
            { label: 'Privacy Policy', path: '/privacy' },
          ].map((link) => (
            <a
              key={link.path}
              href={link.path}
              className="btn-quiet"
              style={{ justifyContent: 'flex-start' }}
              onClick={(e) => {
                e.preventDefault();
                drawerRef.current?.close();
                onNavigate(link.path);
              }}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              toggleTheme();
              drawerRef.current?.close();
            }}
          >
            {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            {isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          </button>
        </div>
      </dialog>
    </header>
  );
}
