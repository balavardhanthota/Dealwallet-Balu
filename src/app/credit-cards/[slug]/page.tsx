'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import { CreditCardLandingPage } from '../../../views/CreditCardLandingPage';

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  return <CreditCardLandingPage slug={slug} onNavigate={(p) => router.push(p)} />;
}
