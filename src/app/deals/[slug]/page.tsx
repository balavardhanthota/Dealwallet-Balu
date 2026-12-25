'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import { DealDetailPage } from '../../../views/DealDetailPage';

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  return <DealDetailPage slug={slug} onNavigate={(p) => router.push(p)} />;
}
