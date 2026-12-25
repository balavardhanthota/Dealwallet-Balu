'use client';

import { useRouter } from 'next/navigation';
import { CreditCardsPage } from '../../views/CreditCardsPage';

export default function Page() {
  const router = useRouter();
  return <CreditCardsPage onNavigate={(p) => router.push(p)} />;
}
