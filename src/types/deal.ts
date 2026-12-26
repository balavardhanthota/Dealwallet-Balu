export type CouponDiscountType = 'flat' | 'percent';

export interface Deal {
  id: string;
  slug: string;
  title: string;
  brand: string;
  storeSlug: string;
  storeName: string;
  category: string;
  seasonSlug: string;
  dealPrice: number;
  originalPrice: number;
  couponCode?: string;
  couponLabel?: string;
  couponDiscountType?: CouponDiscountType;
  couponDiscountValue?: number;
  cardOffer?: string;
  priceAfterCoupon: number;
  lastCheckedISO: string;
  endsAtISO: string;
  clicks: number;
  recommendedScore: number;
  isStoreExclusive?: boolean;
  isExpired?: boolean;
  imageUrl: string;
  imageAlt: string;
  affiliateUrl: string;
  highlights: string[];
}

export interface StoreCoupon {
  code: string;
  summary: string;
  minOrder?: string;
}

export interface Store {
  slug: string;
  name: string;
  tagline: string;
  domain: string;
  logoText: string;
  accentHex: string;
  featuredCoupon: string;
  featuredCouponSummary: string;
  avgSavingsPercent: number;
  appScheme?: string;
  extraCoupons?: StoreCoupon[];
}

export interface SeasonalCollection {
  slug: string;
  title: string;
  subtitle: string;
  badge: string;
  windowLabel: string;
  endsAtISO: string;
  highlightMetric: string;
  description: string;
}

export type SortOption = 'recommended' | 'most-clicked' | 'lowest-price' | 'biggest-drop' | 'ending-soon';

export interface CreditCardOffer {
  id: string;
  slug: string;
  name: string;
  bank: string;
  network: 'Visa' | 'Mastercard' | 'RuPay';
  joiningFee: number;
  annualFee: number;
  feeWaiverRule: string;
  bestFor: string;
  isLifetimeFree: boolean;
  instantDiscountHighlight: string;
  welcomeBonus: string;
  partnerStores: string[];
  eligibilityMinIncome: string;
  lastCheckedISO: string;
  clicks: number;
  applyUrl: string;
  cardGradient: string;
}

export interface ProductMerchantOffer {
  storeSlug: string;
  storeName: string;
  price: number;
  originalPrice: number;
  couponCode?: string;
  priceAfterCoupon: number;
  url: string;
  inStock: boolean;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  brand: string;
  category: string;
  subcategory: string;
  rating: number;
  reviewCount: number;
  description: string;
  gallery: string[];
  specs: ProductSpec[];
  merchants: ProductMerchantOffer[];
  relatedDealSlug?: string;
}

export interface CategoryItem {
  slug: string;
  name: string;
  description: string;
  subcategories: string[];
  featuredTags: string[];
}

export interface BlogSection {
  id: string;
  heading: string;
  body: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  author: string;
  authorRole: string;
  publishedDate: string;
  readTime: string;
  coverImage: string;
  excerpt: string;
  sections: BlogSection[];
  relatedDealSlugs: string[];
}

export interface DealQuery {
  search?: string;
  storeSlug?: string;
  category?: string;
  seasonSlug?: string;
  sort?: SortOption;
  includeExpired?: boolean;
  limit?: number;
  offset?: number;
}
