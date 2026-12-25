'use client';

import { useRouter } from 'next/navigation';
import { SeasonalPage } from '../../views/SeasonalPage';

export default function Page() {
  const router = useRouter();
  return <SeasonalPage onNavigate={(p) => router.push(p)} />;
}
