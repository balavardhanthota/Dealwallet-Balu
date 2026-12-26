import dealsData from '../data/deals.json';
import storesData from '../data/stores.json';
import seasonalData from '../data/seasonal.json';
import type { Deal, DealQuery, SeasonalCollection, Store } from '../types/deal';

const ALL_DEALS = dealsData as Deal[];
const ALL_STORES = storesData as Store[];
const ALL_SEASONAL = seasonalData as SeasonalCollection[];

const APPROVED_STORE_HOSTS = new Set(
  ALL_STORES.flatMap((s) => [s.domain, `www.${s.domain}`])
);

/** Formats an INR amount with the rupee sign cleanly. */
export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

/** Computes total savings percentage from original price to final price after coupon. */
export function getTotalDropPercent(deal: Deal): number {
  if (deal.originalPrice <= 0) return 0;
  return Math.round(((deal.originalPrice - deal.priceAfterCoupon) / deal.originalPrice) * 100);
}

/** Returns human-readable relative time since last price check. */
export function formatLastChecked(iso: string, nowMs = Date.now()): string {
  const diffMin = Math.max(1, Math.round((nowMs - new Date(iso).getTime()) / 60000));
  if (diffMin < 60) return `Checked ${diffMin}m ago`;
  const diffHr = Math.round(diffMin / 60);
  if (diffHr < 24) return `Checked ${diffHr}h ago`;
  const diffDays = Math.round(diffHr / 24);
  return `Checked ${diffDays}d ago`;
}

/** Formats real end time + remaining duration without fake urgency. */
export function formatRealEndTime(endsAtISO: string, nowMs = Date.now()): {
  isEnded: boolean;
  remainingText: string;
  exactDateText: string;
} {
  const end = new Date(endsAtISO);
  const diffMs = end.getTime() - nowMs;
  const exactDateText = end.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });

  if (diffMs <= 0) {
    return { isEnded: true, remainingText: 'Ended', exactDateText };
  }

  const totalHours = Math.floor(diffMs / 3600000);
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  const mins = Math.floor((diffMs % 3600000) / 60000);

  if (days > 0) {
    return { isEnded: false, remainingText: `${days}d ${hours}h left`, exactDateText };
  }
  return { isEnded: false, remainingText: `${hours}h ${mins}m left`, exactDateText };
}

/** Validates that a store redirect URL points only to an approved store domain. */
export function getSafeStoreUrl(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' && APPROVED_STORE_HOSTS.has(parsed.hostname)) {
      return parsed.toString();
    }
  } catch {
    // Fall through to safe root
  }
  return '#';
}

/** Queries deals with server-style filtering, sorting, and pagination (max 24 per page). */
export function queryDeals(query: DealQuery = {}): {
  items: Deal[];
  total: number;
  hasMore: boolean;
} {
  const {
    search = '',
    storeSlug,
    category,
    seasonSlug,
    sort = 'recommended',
    includeExpired = false,
    limit = 24,
    offset = 0,
  } = query;

  const q = search.trim().toLowerCase();

  let filtered = ALL_DEALS.filter((deal) => {
    if (!includeExpired && deal.isExpired) return false;
    if (storeSlug && deal.storeSlug !== storeSlug) return false;
    if (category && category !== 'All' && deal.category !== category) return false;
    if (seasonSlug && deal.seasonSlug !== seasonSlug) return false;
    if (q) {
      const hay = `${deal.title} ${deal.brand} ${deal.storeName} ${deal.category} ${deal.couponCode ?? ''} ${deal.cardOffer ?? ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  filtered = [...filtered].sort((a, b) => {
    switch (sort) {
      case 'most-clicked':
        return b.clicks - a.clicks;
      case 'lowest-price':
        return a.priceAfterCoupon - b.priceAfterCoupon;
      case 'biggest-drop':
        return getTotalDropPercent(b) - getTotalDropPercent(a);
      case 'ending-soon':
        return new Date(a.endsAtISO).getTime() - new Date(b.endsAtISO).getTime();
      case 'recommended':
      default:
        return b.recommendedScore - a.recommendedScore;
    }
  });

  const safeLimit = Math.min(24, Math.max(1, limit));
  const items = filtered.slice(offset, offset + safeLimit);
  return {
    items,
    total: filtered.length,
    hasMore: offset + items.length < filtered.length,
  };
}

export function getDealBySlug(slug: string): Deal | undefined {
  return ALL_DEALS.find((d) => d.slug === slug);
}

/** Returns only stores that have at least one active deal (guideline compliance). */
export function getActiveStores(): Array<Store & { dealCount: number; topClicks: number }> {
  return ALL_STORES.map((store) => {
    const storeDeals = ALL_DEALS.filter((d) => d.storeSlug === store.slug && !d.isExpired);
    const topClicks = storeDeals.reduce((sum, d) => sum + d.clicks, 0);
    return { ...store, dealCount: storeDeals.length, topClicks };
  }).filter((s) => s.dealCount > 0);
}

export function getStoreBySlug(slug: string): Store | undefined {
  return ALL_STORES.find((s) => s.slug === slug);
}

export function getSeasonalCollections(): Array<SeasonalCollection & { dealCount: number }> {
  return ALL_SEASONAL.map((col) => ({
    ...col,
    dealCount: ALL_DEALS.filter((d) => d.seasonSlug === col.slug && !d.isExpired).length,
  })).filter((c) => c.dealCount > 0);
}

export function getSeasonalBySlug(slug: string): SeasonalCollection | undefined {
  return ALL_SEASONAL.find((s) => s.slug === slug);
}

export function getCategories(): string[] {
  const cats = new Set(ALL_DEALS.filter((d) => !d.isExpired).map((d) => d.category));
  return ['All', ...Array.from(cats)];
}
