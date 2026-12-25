'use client';

import { useRouter } from 'next/navigation';
import { HomePage } from '../views/HomePage';

export default function Page() {
  const router = useRouter();
  return (
    <HomePage
      onNavigate={(p) => router.push(p)}
      onQuickSearch={(q) => router.push(`/deals?q=${encodeURIComponent(q)}`)}
    />
  );
}
