'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import { StoreLandingPage } from '../../../views/StoreLandingPage';

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  return <StoreLandingPage slug={slug} onNavigate={(p) => router.push(p)} />;
}
