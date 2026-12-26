'use client';

import { CreditCard, LayoutGrid, Store, Tag, Ticket } from 'lucide-react';

interface MobileBottomNavProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function MobileBottomNav({ currentPath, onNavigate }: MobileBottomNavProps) {
  const items = [
    { label: 'Deals', path: '/deals', icon: Tag },
    { label: 'Coupons', path: '/coupons', icon: Ticket },
    { label: 'Stores', path: '/stores', icon: Store },
    { label: 'Cards', path: '/credit-cards', icon: CreditCard },
    { label: 'Categories', path: '/categories', icon: LayoutGrid },
  ];

  return (
    <>
      <nav aria-label="Mobile bottom navigation" className="dw-mobile-bottom-nav">
        {items.map((item) => {
          const Icon = item.icon;
          const active = currentPath === item.path || currentPath.startsWith(`${item.path}/`);
          return (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.path);
              }}
              className="dw-mobile-bottom-item"
              data-active={active ? 'true' : 'false'}
            >
              <Icon size={20} aria-hidden="true" />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>

      <style>{`
        .dw-mobile-bottom-nav {
          display: none;
        }
        @media (max-width: 900px) {
          .dw-mobile-bottom-nav {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            z-index: 160;
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            background: var(--bg-elevated-strong);
            border-top: 1px solid var(--border-subtle);
            box-shadow: 0 -6px 24px rgba(0, 0, 0, 0.12);
            padding: 4px 4px calc(6px + env(safe-area-inset-bottom, 0px));
          }
          .dw-mobile-bottom-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 3px;
            min-height: 50px;
            font-size: 0.72rem;
            font-weight: 700;
            color: var(--ink-muted);
            text-decoration: none;
            border-radius: 10px;
            transition: color 0.15s ease, background-color 0.15s ease;
          }
          .dw-mobile-bottom-item[data-active="true"] {
            color: #1f1400;
            background: #ffd43b;
          }
          body {
            padding-bottom: 66px;
          }
        }
      `}</style>
    </>
  );
}
