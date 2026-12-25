'use client';

import { useRouter } from 'next/navigation';
import { StoresPage } from '../../views/StoresPage';

export default function Page() {
  const router = useRouter();
  return <StoresPage onNavigate={(p) => router.push(p)} />;
}
