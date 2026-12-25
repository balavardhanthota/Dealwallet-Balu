'use client';

import { useRouter } from 'next/navigation';
import { CouponsPage } from '../../views/CouponsPage';

export default function Page() {
  const router = useRouter();
  return <CouponsPage onNavigate={(p) => router.push(p)} />;
}
