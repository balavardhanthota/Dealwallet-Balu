'use client';

import { useEffect, useState } from 'react';
import { Eye, EyeOff, Lock, LogOut, ShieldCheck, Trash2, UserCheck } from 'lucide-react';

interface AuthPageProps {
  mode: 'login' | 'signup' | 'account';
  userEmail: string | null;
  onAuthSuccess: (email: string) => void;
  onSignOut: () => void;
  onNavigate: (path: string) => void;
}

export function AuthPage({
  mode,
  userEmail,
  onAuthSuccess,
  onSignOut,
  onNavigate,
}: AuthPageProps) {
  const [tab, setTab] = useState<'login' | 'signup'>(mode === 'signup' ? 'signup' : 'login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState(userEmail ?? '');

  useEffect(() => {
    try {
      const savedName = localStorage.getItem('dw-user-name');
      if (savedName) setName(savedName);
    } catch {
      // ignore
    }
  }, []);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [turnstileOk, setTurnstileOk] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  if (mode === 'account' && userEmail) {
    return (
      <div className="container" style={{ paddingTop: '32px', maxWidth: '640px' }}>
        <section className="gloss-surface" style={{ padding: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--ink-accent)', fontWeight: 700, marginBottom: '8px' }}>
            <UserCheck size={20} aria-hidden="true" />
            <span>Your DealWallet Account</span>
          </div>
          <h1 style={{ margin: '0 0 12px', fontSize: '1.65rem' }}>Signed in as {userEmail}</h1>
          <p style={{ color: 'var(--ink-secondary)', marginBottom: '20px' }}>
            You can browse deals, copy coupons, and visit stores without an account. Manage your saved profile data below under India’s DPDP Rules, 2025.
          </p>

          <div style={{ display: 'grid', gap: '14px', marginBottom: '24px' }}>
            <label style={{ display: 'grid', gap: '6px', fontWeight: 600 }}>
              Display Name
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  localStorage.setItem('dw-user-name', e.target.value);
                  setStatusMsg('Profile name updated.');
                }}
                placeholder="Your name"
                style={{
                  minHeight: '46px',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-elevated-strong)',
                }}
              />
            </label>
          </div>

          {statusMsg && (
            <p role="status" style={{ color: 'var(--status-success-ink)', fontWeight: 600 }}>
              {statusMsg}
            </p>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <button type="button" className="btn-primary" onClick={onSignOut}>
              <LogOut size={17} aria-hidden="true" />
              Sign out
            </button>
            <button
              type="button"
              className="btn-quiet"
              onClick={() => {
                localStorage.removeItem('dw-user-name');
                localStorage.removeItem('dw-user-email');
                onSignOut();
              }}
            >
              <Trash2 size={17} aria-hidden="true" />
              Delete my account data
            </button>
          </div>
        </section>
      </div>
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');

    if (attempts >= 5) {
      setErrorMsg('Too many attempts. Please wait a minute before trying again.');
      return;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setAttempts((a) => a + 1);
      setErrorMsg('Enter a valid email address (for example, name@example.com).');
      return;
    }
    if (password.length < 8) {
      setAttempts((a) => a + 1);
      setErrorMsg('Use at least 8 characters for your password.');
      return;
    }
    if (!turnstileOk) {
      setErrorMsg('Please confirm the human verification check before continuing.');
      return;
    }

    if (tab === 'signup' && name.trim()) {
      localStorage.setItem('dw-user-name', name.trim());
    }
    localStorage.setItem('dw-user-email', trimmedEmail);
    onAuthSuccess(trimmedEmail);
    onNavigate('/account');
  }

  return (
    <div className="container" style={{ paddingTop: '32px', maxWidth: '520px' }}>
      <section className="gloss-surface" style={{ padding: 'clamp(22px, 4vw, 34px)' }}>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <img
            src="/dealwallet-logo.png"
            alt="DealWallet"
            width={150}
            height={35}
            style={{ margin: '0 auto 12px', height: '34px', width: 'auto' }}
          />
          <h1 style={{ margin: '0 0 6px', fontSize: '1.65rem' }}>
            {tab === 'login' ? 'Sign in to DealWallet' : 'Create your DealWallet account'}
          </h1>
          <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
            Optional — browsing deals and copying coupons never requires an account.
          </p>
        </div>

        {/* Mode Switcher */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '20px' }}>
          <button
            type="button"
            className={tab === 'login' ? 'btn-primary' : 'btn-quiet'}
            onClick={() => {
              setTab('login');
              setErrorMsg('');
            }}
          >
            Sign in
          </button>
          <button
            type="button"
            className={tab === 'signup' ? 'btn-primary' : 'btn-quiet'}
            onClick={() => {
              setTab('signup');
              setErrorMsg('');
            }}
          >
            Create account
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gap: '16px' }}>
          {tab === 'signup' && (
            <div>
              <label htmlFor="dw-auth-name" style={{ display: 'block', fontWeight: 600, marginBottom: '6px' }}>
                Full name
              </label>
              <input
                id="dw-auth-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Sharma"
                style={{
                  width: '100%',
                  minHeight: '46px',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-elevated-strong)',
                }}
              />
            </div>
          )}

          <div>
            <label htmlFor="dw-auth-email" style={{ display: 'block', fontWeight: 600, marginBottom: '6px' }}>
              Email address
            </label>
            <input
              id="dw-auth-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={{
                width: '100%',
                minHeight: '46px',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-elevated-strong)',
              }}
            />
          </div>

          <div>
            <label htmlFor="dw-auth-password" style={{ display: 'block', fontWeight: 600, marginBottom: '6px' }}>
              Password (minimum 8 characters)
            </label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <input
                id="dw-auth-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  width: '100%',
                  minHeight: '46px',
                  padding: '10px 48px 10px 14px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-elevated-strong)',
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                style={{
                  position: 'absolute',
                  right: '4px',
                  minWidth: '40px',
                  minHeight: '40px',
                  border: 0,
                  background: 'transparent',
                  cursor: 'pointer',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
              </button>
            </div>
          </div>

          {/* Turnstile verification slot (explicit opt-in, never pre-ticked) */}
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 14px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-tint)',
              cursor: 'pointer',
              minHeight: '48px',
            }}
          >
            <input
              type="checkbox"
              checked={turnstileOk}
              onChange={(e) => setTurnstileOk(e.target.checked)}
              style={{ width: '20px', height: '20px', accentColor: 'var(--azure-600)' }}
            />
            <span style={{ fontSize: '0.92rem', fontWeight: 600 }}>
              Verify you are human (Turnstile check)
            </span>
            <ShieldCheck size={18} style={{ marginLeft: 'auto', color: 'var(--ink-accent)' }} aria-hidden="true" />
          </label>

          {errorMsg && (
            <div
              role="alert"
              style={{
                padding: '12px 14px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--status-danger-bg)',
                color: 'var(--status-danger-ink)',
                fontSize: '0.9rem',
                fontWeight: 600,
              }}
            >
              {errorMsg}
            </div>
          )}

          <button type="submit" className="btn-primary" style={{ width: '100%', minHeight: '50px' }}>
            <Lock size={17} aria-hidden="true" />
            {tab === 'login' ? 'Sign in' : 'Create account'}
          </button>
        </form>

        <p style={{ margin: '16px 0 0', fontSize: '0.84rem', color: 'var(--ink-muted)', textAlign: 'center' }}>
          By continuing, you agree to our{' '}
          <a
            href="/terms"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/terms');
            }}
          >
            Terms &amp; Conditions
          </a>{' '}
          and{' '}
          <a
            href="/privacy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/privacy');
            }}
          >
            Privacy Policy
          </a>
          .
        </p>
      </section>
    </div>
  );
}
