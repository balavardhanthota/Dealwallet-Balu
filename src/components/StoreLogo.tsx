'use client';

import { useState } from 'react';

interface StoreLogoProps {
  name: string;
  domain: string;
  fallbackText: string;
  size?: number;
}

export function StoreLogo({ name, domain, fallbackText, size = 44 }: StoreLogoProps) {
  const [failed, setFailed] = useState(false);
  const logoUrl = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`;

  if (failed) {
    return (
      <div
        aria-hidden="true"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: '12px',
          display: 'grid',
          placeItems: 'center',
          background: 'linear-gradient(135deg, #ffe066, #f5b800)',
          color: '#1f1400',
          fontWeight: 900,
          fontSize: `${Math.round(size * 0.36)}px`,
          flexShrink: 0,
        }}
      >
        {fallbackText}
      </div>
    );
  }

  return (
    <div
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '12px',
        display: 'grid',
        placeItems: 'center',
        background: '#ffffff',
        border: '1px solid var(--border-subtle)',
        padding: `${Math.max(4, Math.round(size * 0.14))}px`,
        flexShrink: 0,
        overflow: 'hidden',
      }}
    >
      <img
        src={logoUrl}
        alt={`${name} logo`}
        width={size}
        height={size}
        loading="lazy"
        onError={() => setFailed(true)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
        }}
      />
    </div>
  );
}
