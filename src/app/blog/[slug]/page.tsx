'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import { BlogDetailPage } from '../../../views/BlogDetailPage';

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  return <BlogDetailPage slug={slug} onNavigate={(p) => router.push(p)} />;
}
