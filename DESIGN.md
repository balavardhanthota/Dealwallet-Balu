# DealWallet Design System (`DESIGN.md`)

## 1. Visual Direction
**Premium Ecommerce + Smart Shopping + Modern Fintech UI.**
Inspired by Linear (component consistency & crisp borders), Apple (typography & hierarchy), DesiDime/Slickdeals (Indian deal & coupon clarity), and Keepa (merchant price intelligence).

## 2. Color Tokens
- **Primary Brand Accent**: Tag Gold `#FFD43B` (gradient `#FFE066` → `#FFD43B` → `#F5B800`) with high-contrast dark espresso ink `#1F1400` (`> 11:1` contrast).
- **Light Mode Surfaces**: Canvas `#FFFDF4`, Elevated Card `#FFFFFF`, Subtle Tint `rgba(245, 184, 0, 0.10)`.
- **Dark Mode Surfaces**: Canvas `#0C0B06`, Elevated Card `#17140B`, Subtle Tint `rgba(255, 212, 59, 0.12)`.
- **Text Hierarchy**: Primary (`#1A1404` / `#FFFBEB`), Secondary (`#4A3C16` / `#E8DBB4`), Muted (`#665425` / `#BFAE7A`), Accent (`#8A5A00` / `#FFD43B`).
- **Status**: Success (`#065F46` / `#6EE7B7`), Warning (`#784B00` / `#FDE68A`), Danger (`#991B1B` / `#FCA5A5`).

## 3. Typography & Spacing
- **Fonts**: `Plus Jakarta Sans` (UI & headings, supports `₹`, Devanagari, Telugu fallbacks) + `JetBrains Mono` (coupon codes & tabular prices).
- **Base Scale**: `16px` minimum body text (`24px` on `>= 1920px` Large TV viewports).
- **Touch & Focus**: `44×44px` minimum interactive targets; `3px solid #FFD43B` focus-visible ring.

## 4. Segments & Navigation
- **Desktop Header**: Brand logo, global search with live JSON autocomplete, `Home`, `Deals`, `Products`, `Coupons`, `Stores`, `Categories`, `Credit Cards`, `Blog`, `AI`, plus Theme toggle & Account.
- **Mobile Bottom Navbar (`<= 900px`)**: Fixed 5-item bar (`Deals`, `Products`, `Coupons`, `Stores`, `Categories`) with safe-area padding.
