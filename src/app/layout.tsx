import type { Metadata } from 'next';
import { AppShell } from '../components/AppShell';
import '../styles/tokens.css';
import '../styles/global.css';

export const metadata: Metadata = {
  title: 'DealWallet — Real Prices After Coupon & Instant Store Deals',
  description:
    'Find live deals, see the exact final price after coupon in ₹, copy verified codes in one tap, and jump straight to the store.',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/dealwallet-logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var s=localStorage.getItem('dw-color-scheme');if(s==='light'||s==='dark'){document.querySelector('meta[name="color-scheme"]').content=s;}}catch(e){}`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
