'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { DealsPage } from '../../views/DealsPage';
import type { SortOption } from '../../types/deal';

function DealsContent() {
  const router = useRouter();
  const params = useSearchParams();
  const q = params?.get('q') ?? '';
  const category = params?.get('category') ?? 'All';
  const sort = (params?.get('sort') as SortOption) || 'recommended';

  return (
    <DealsPage
      searchQuery={q}
      initialCategory={category}
      initialSort={sort}
      onNavigate={(p) => router.push(p)}
      onClearSearch={() => router.push('/deals')}
    />
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="container" style={{ paddingTop: '24px' }}>Loading deals...</div>}>
      <DealsContent />
    </Suspense>
  );
}
