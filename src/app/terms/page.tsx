'use client';

import { useRouter } from 'next/navigation';
import { LegalPage } from '../../views/LegalPage';

export default function Page() {
  const router = useRouter();
  return (
    <LegalPage
      doc="terms"
      onNavigate={(p) => router.push(p)}
      onOpenCookieSettings={() => router.push('/privacy')}
    />
  );
}
