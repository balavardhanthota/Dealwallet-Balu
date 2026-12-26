'use client';

import { useRouter } from 'next/navigation';
import { BlogPage } from '../../views/BlogPage';

export default function Page() {
  const router = useRouter();
  return <BlogPage onNavigate={(p) => router.push(p)} />;
}
