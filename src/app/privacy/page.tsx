'use client';

import { useRouter } from 'next/navigation';
import { LegalPage } from '../../views/LegalPage';

export default function Page() {
  const router = useRouter();
  return (
    <LegalPage
      doc="privacy"
      onNavigate={(p) => router.push(p)}
      onOpenCookieSettings={() => {
        try {
          localStorage.removeItem('dw-analytics-consent');
          window.location.reload();
        } catch {
          // ignore
        }
      }}
    />
  );
}
