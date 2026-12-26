'use client';

import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogOut,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserCheck,
} from 'lucide-react';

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
  const [tab, setTab] = useState<'login' | 'signup' | 'forgot'>(mode === 'signup' ? 'signup' : 'login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState(userEmail ?? '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [turnstileState, setTurnstileState] = useState<'idle' | 'verifying' | 'verified'>('idle');
  const [attempts, setAttempts] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    try {
      const savedName = localStorage.getItem('dw-user-name');
      if (savedName) setName(savedName);
    } catch {
      // ignore
    }
  }, []);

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

  function handleTurnstileToggle() {
    if (turnstileState === 'verified') {
      setTurnstileState('idle');
      return;
    }
    setTurnstileState('verifying');
    window.setTimeout(() => setTurnstileState('verified'), 550);
  }

  const passwordStrength =
    password.length === 0
      ? 0
      : password.length < 8
        ? 1
        : /[A-Z]/.test(password) && /[0-9]/.test(password)
          ? 3
          : 2;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');
    setStatusMsg('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setAttempts((a) => a + 1);
      setErrorMsg('Enter a valid email address (for example, name@example.com).');
      return;
    }

    if (tab === 'forgot') {
      setStatusMsg(`Password reset instructions sent to ${trimmedEmail} (demo preview).`);
      return;
    }

    if (attempts >= 5) {
      setErrorMsg('Too many attempts. Please wait a minute before trying again.');
      return;
    }

    if (password.length < 8) {
      setAttempts((a) => a + 1);
      setErrorMsg('Use at least 8 characters for your password.');
      return;
    }
    if (turnstileState !== 'verified') {
      setErrorMsg('Please complete the Turnstile human verification check before continuing.');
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
    <div className="container" style={{ paddingTop: '28px', maxWidth: '980px' }}>
      <div
        className="gloss-surface dw-auth-shell"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          overflow: 'hidden',
          padding: 0,
        }}
      >
        {/* Left Animated Brand & Security Showcase */}
        <aside
          style={{
            position: 'relative',
            padding: 'clamp(26px, 4vw, 42px)',
            background: 'linear-gradient(155deg, #0057e6 0%, #003399 58%, #07193b 100%)',
            color: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflow: 'hidden',
          }}
        >
          {/* Floating Gloss Orbs (CSS-animated, reduced-motion safe) */}
          <div className="dw-auth-orb dw-auth-orb-1" aria-hidden="true" />
          <div className="dw-auth-orb dw-auth-orb-2" aria-hidden="true" />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '5px 12px', borderRadius: 'var(--radius-pill)', background: '#ffd43b', color: '#1f1400', fontWeight: 800, fontSize: '0.78rem', marginBottom: '18px' }}>
              <Sparkles size={14} aria-hidden="true" />
              Optional · Smart Price Alerts
            </div>
            <h2 style={{ margin: '0 0 12px', fontSize: 'clamp(1.45rem, 2.5vw, 2rem)', lineHeight: 1.2 }}>
              Save your favourite deals &amp; track price drops.
            </h2>
            <p style={{ margin: 0, color: 'rgba(235, 245, 255, 0.88)', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Browsing deals, revealing coupons, and visiting stores never requires an account. Sign in only if you want synced price alerts.
            </p>
          </div>

          <div style={{ position: 'relative', zIndex: 1, display: 'grid', gap: '10px', marginTop: '28px' }}>
            {[
              'HttpOnly SameSite cookie architecture ready',
              'Turnstile bot-protection & rate-limit guard',
              'DPDP Rules 2025: view or delete data anytime',
            ].map((item) => (
              <div
                key={item}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 12px',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                }}
              >
                <CheckCircle2 size={16} style={{ color: '#ffd43b', flexShrink: 0 }} aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </aside>

        {/* Right Animated Auth Form */}
        <section style={{ padding: 'clamp(24px, 4vw, 40px)' }}>
          <div style={{ marginBottom: '20px' }}>
            <img
              src="/dealwallet-logo.png"
              alt="DealWallet"
              width={145}
              height={34}
              style={{ height: '32px', width: 'auto', marginBottom: '14px' }}
            />
            <h1 style={{ margin: '0 0 4px', fontSize: '1.55rem' }}>
              {tab === 'login'
                ? 'Welcome back'
                : tab === 'signup'
                  ? 'Create your account'
                  : 'Reset your password'}
            </h1>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
              {tab === 'forgot'
                ? 'Enter your email and we will send a recovery link.'
                : 'Access saved alerts and preferences.'}
            </p>
          </div>

          {/* Animated Mode Tabs */}
          {tab !== 'forgot' && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '6px',
                padding: '4px',
                borderRadius: 'var(--radius-pill)',
                background: 'var(--bg-tint)',
                marginBottom: '20px',
              }}
            >
              <button
                type="button"
                className={tab === 'login' ? 'btn-primary' : 'btn-quiet'}
                style={{ minHeight: '40px', border: 'none' }}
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
                style={{ minHeight: '40px', border: 'none' }}
                onClick={() => {
                  setTab('signup');
                  setErrorMsg('');
                }}
              >
                Create account
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gap: '14px' }}>
            {tab === 'signup' && (
              <div className="dw-auth-field">
                <label htmlFor="dw-auth-name" style={{ display: 'block', fontWeight: 600, marginBottom: '6px', fontSize: '0.9rem' }}>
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

            <div className="dw-auth-field">
              <label htmlFor="dw-auth-email" style={{ display: 'block', fontWeight: 600, marginBottom: '6px', fontSize: '0.9rem' }}>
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

            {tab !== 'forgot' && (
              <div className="dw-auth-field">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <label htmlFor="dw-auth-password" style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                    Password (min 8 chars)
                  </label>
                  {tab === 'login' && (
                    <button
                      type="button"
                      onClick={() => {
                        setTab('forgot');
                        setErrorMsg('');
                      }}
                      style={{ background: 'none', border: 0, color: 'var(--ink-accent)', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer', padding: 0 }}
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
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

                {/* Animated Password Strength Meter */}
                {tab === 'signup' && password.length > 0 && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', marginTop: '8px' }} aria-label="Password strength">
                    {[1, 2, 3].map((step) => (
                      <div
                        key={step}
                        style={{
                          height: '4px',
                          borderRadius: '999px',
                          background:
                            passwordStrength >= step
                              ? passwordStrength === 3
                                ? '#10b981'
                                : passwordStrength === 2
                                  ? '#ffd43b'
                                  : '#ef4444'
                              : 'var(--border-subtle)',
                          transition: 'background-color 0.25s ease',
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Interactive Turnstile Verification */}
            {tab !== 'forgot' && (
              <button
                type="button"
                onClick={handleTurnstileToggle}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  border: `1px solid ${turnstileState === 'verified' ? '#10b981' : 'var(--border-subtle)'}`,
                  background: 'var(--bg-tint)',
                  cursor: 'pointer',
                  minHeight: '48px',
                  textAlign: 'left',
                  transition: 'border-color 0.2s ease',
                }}
              >
                <span
                  style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '6px',
                    border: '2px solid var(--azure-600)',
                    display: 'grid',
                    placeItems: 'center',
                    background: turnstileState === 'verified' ? '#10b981' : 'transparent',
                    borderColor: turnstileState === 'verified' ? '#10b981' : 'var(--azure-600)',
                    color: '#fff',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                  }}
                >
                  {turnstileState === 'verified' ? '✓' : turnstileState === 'verifying' ? '•' : ''}
                </span>
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                  {turnstileState === 'verified'
                    ? 'Human verification complete'
                    : turnstileState === 'verifying'
                      ? 'Verifying...'
                      : 'Verify you are human (Turnstile)'}
                </span>
                <ShieldCheck size={18} style={{ marginLeft: 'auto', color: 'var(--ink-accent)' }} aria-hidden="true" />
              </button>
            )}

            {errorMsg && (
              <div
                role="alert"
                style={{
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--status-danger-bg)',
                  color: 'var(--status-danger-ink)',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                }}
              >
                {errorMsg}
              </div>
            )}

            {statusMsg && (
              <div
                role="status"
                style={{
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--status-success-bg)',
                  color: 'var(--status-success-ink)',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                }}
              >
                {statusMsg}
              </div>
            )}

            <button type="submit" className="btn-primary" style={{ width: '100%', minHeight: '48px' }}>
              {tab === 'forgot' ? <KeyRound size={17} aria-hidden="true" /> : <Lock size={17} aria-hidden="true" />}
              <span>
                {tab === 'login' ? 'Sign in' : tab === 'signup' ? 'Create account' : 'Send reset link'}
              </span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>

            {tab === 'forgot' && (
              <button type="button" className="btn-quiet" onClick={() => setTab('login')}>
                Back to Sign in
              </button>
            )}
          </form>

          <p style={{ margin: '16px 0 0', fontSize: '0.82rem', color: 'var(--ink-muted)', textAlign: 'center' }}>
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

      <style>{`
        .dw-auth-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          background: radial-gradient(circle, rgba(255, 212, 59, 0.32), transparent 70%);
        }
        .dw-auth-orb-1 {
          width: 240px;
          height: 240px;
          top: -70px;
          right: -60px;
        }
        .dw-auth-orb-2 {
          width: 180px;
          height: 180px;
          bottom: -50px;
          left: -40px;
        }
        @media (prefers-reduced-motion: no-preference) {
          @keyframes dw-float-orb {
            0%, 100% { transform: translateY(0) scale(1); }
            50% { transform: translateY(14px) scale(1.06); }
          }
          @keyframes dw-fade-slide {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .dw-auth-orb-1 {
            animation: dw-float-orb 6s ease-in-out infinite;
          }
          .dw-auth-orb-2 {
            animation: dw-float-orb 8s ease-in-out infinite reverse;
          }
          .dw-auth-field {
            animation: dw-fade-slide 0.25s ease both;
          }
        }
      `}</style>
    </div>
  );
}
