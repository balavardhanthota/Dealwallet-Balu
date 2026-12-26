'use client';

import { useRouter } from 'next/navigation';
import { CategoriesPage } from '../../views/CategoriesPage';

export default function Page() {
  const router = useRouter();
  return <CategoriesPage onNavigate={(p) => router.push(p)} />;
}
