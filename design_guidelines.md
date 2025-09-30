# E-Commerce Product Showcase - Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from modern e-commerce platforms (Shopify storefronts, Etsy's craft-focused aesthetic, and boutique online stores) to create a sophisticated, product-focused showcase that feels premium yet accessible for small businesses.

**Core Principles**:
- Product-first design: Images and products are the hero
- Clean, uncluttered layouts that don't distract from merchandise
- Sophisticated interactions that feel premium without complexity
- Trust-building through professional presentation

---

## Color Palette

**Light Mode**:
- Background: 0 0% 98% (soft off-white for reduced eye strain)
- Surface/Cards: 0 0% 100% (pure white cards that pop)
- Primary Brand: 340 75% 45% (sophisticated burgundy/wine - versatile across product types)
- Text Primary: 220 15% 20% (almost black with subtle warmth)
- Text Secondary: 220 10% 50% (medium gray for supporting text)
- Border/Dividers: 220 10% 90% (subtle separation)
- Success/In-Stock: 142 70% 45% (fresh green)
- Accent/Sale: 25 95% 55% (vibrant coral for discounts/CTAs)

**Dark Mode**:
- Background: 220 15% 12%
- Surface/Cards: 220 15% 16%
- Primary Brand: 340 70% 55% (brighter burgundy)
- Text Primary: 0 0% 95%
- Text Secondary: 220 10% 65%
- Border: 220 15% 25%

---

## Typography

**Font Families**:
- **Headlines/Product Names**: 'Playfair Display', serif (elegant, premium feel)
- **Body/UI**: 'Inter', sans-serif (clean, highly readable)
- **Prices/Numbers**: 'Inter', sans-serif (consistent, clear)

**Scale**:
- Product Name: text-xl to text-2xl, font-semibold
- Category Labels: text-sm uppercase tracking-wide
- Prices: text-2xl font-bold (current), text-lg line-through opacity-60 (original)
- Body Text: text-base leading-relaxed
- Filter Labels: text-sm font-medium
- Buttons: text-base font-semibold

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16** (e.g., p-4, gap-6, mb-8, py-16)

**Container Strategy**:
- Max-width: max-w-7xl for main content
- Product grid: 12-column system
- Padding: px-4 (mobile), px-6 (tablet), px-8 (desktop)

**Grid Layouts**:
- Product Grid: grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- Filter Sidebar: Sticky left sidebar (desktop), collapsible drawer (mobile)
- Gap: gap-6 (mobile), gap-8 (desktop)

---

## Component Library

### Navigation Header
- Sticky header with subtle shadow on scroll
- Logo left, search center, cart/wishlist icons right
- Shopping cart badge with item count (animated pulse on add)
- Height: h-16 to h-20

### Product Cards
- Clean white cards with subtle shadow (hover: lifted shadow effect)
- Image aspect ratio: 3:4 (portrait) for consistent grid
- Wishlist heart icon: top-right corner, filled state with scale animation
- Quick view button: Appears on hover (desktop), always visible (mobile)
- Sale badge: Absolute positioned top-left, rounded-full px-3 py-1
- Rating stars: Below product name, filled/outlined states
- Price: Bold current price, strike-through original if on sale
- Card padding: p-4
- Border-radius: rounded-lg
- Hover effect: Scale up slightly (scale-105), shadow intensifies

### Filter Sidebar
- Categories: Checkbox list with counts (e.g., "Electronics (24)")
- Price Range: Dual-handle slider with min/max inputs
- Rating Filter: Clickable star rating (4+ stars, 3+ stars, etc.)
- Active filters: Pill-style tags with X to remove
- "Clear All" button when filters active
- Smooth collapse/expand animations for filter groups

### Search Bar
- Prominent positioning in header
- Real-time filtering with debounce (300ms)
- Clear button appears when typing
- Search icon left, input centered
- Focus state: Subtle glow effect matching primary color

### Product Modal
- Full-screen overlay with backdrop blur
- Left: Large image gallery with Swiper carousel + thumbnail navigation
- Right: Product details, price, quantity selector, add to cart
- Image zoom on hover (desktop)
- Smooth slide-in animation from right
- Close button: top-right, large click target (h-10 w-10)
- Spacing: p-8 to p-12

### Featured Products Carousel
- Swiper.js implementation with autoplay (5s delay)
- 1-3 products visible depending on screen size
- Navigation arrows on hover (desktop)
- Pagination dots below
- Larger card size than grid products
- Section padding: py-16

### Shopping Cart Preview
- Slide-in drawer from right
- Product thumbnails with remove option
- Quantity adjusters (± buttons)
- Subtotal calculation
- Checkout button (full-width, prominent)
- Empty state illustration with "Browse Products" CTA

### Sort & View Controls
- Positioned above product grid
- Sort dropdown: Price (Low-High, High-Low), Newest, Popular, Rating
- View toggle: Grid/List view icons (desktop only)
- Results count: "Showing 24 of 156 products"

### Badges & Labels
- "Sale": Accent color (coral), rounded-full
- "New": Primary color (burgundy), rounded-full
- "Out of Stock": Gray, with opacity on product card
- All badges: px-3 py-1 text-xs font-semibold uppercase tracking-wide

---

## Animations

Use sparingly for polish, not distraction:

**Essential Interactions**:
- Product card hover: transform scale-105 duration-300
- Add to cart: Cart icon bounce + count increment
- Wishlist toggle: Heart fill with scale animation
- Filter apply: Smooth fade-out/fade-in of product grid (duration-500)
- Modal open/close: Slide + fade (duration-300)
- Image lazy load: Fade-in when loaded

**Prohibited**: 
- Auto-playing product carousels without user control
- Excessive parallax effects
- Distracting background animations

---

## Images

**Product Images**:
- High-quality lifestyle photos showing products in context
- Consistent aspect ratios (3:4 portrait)
- Multiple angles in product modal gallery
- Minimum 800x1066px for clarity on high-DPI screens
- Use lazy loading for performance

**Hero Section**: 
**Yes - Large Hero Image**
- Full-width hero banner (h-96 to h-[500px])
- Feature 1-2 seasonal/featured products with lifestyle photography
- Overlay text: Product name + "Shop Now" CTA with blurred background
- Subtle parallax scroll effect (optional, if not distracting)

**Category Banners**:
- Smaller promotional banners between product rows
- Aspect ratio: 21:9 ultrawide
- Use for seasonal promotions, new arrivals

**Placeholder Strategy**:
- Skeleton loaders while images load (gradient shimmer effect)
- Default placeholder if image fails: Centered icon on subtle gradient

---

## Accessibility

- All interactive elements: Minimum 44x44px touch targets
- Keyboard navigation: Visible focus rings with primary color
- Product cards: Focusable, enter to open modal
- Filter checkboxes: Large click areas with visible checked state
- Color contrast: WCAG AA minimum (4.5:1 for text)
- Alt text: Descriptive for all product images
- Dark mode: Consistent across all components including form inputs

---

## Responsive Behavior

**Mobile (< 640px)**:
- Single column product grid
- Filter drawer slides from bottom
- Sticky "Filter" button at bottom of screen
- Cart preview: Full-screen overlay
- Simplified product cards (smaller text)

**Tablet (640px - 1024px)**:
- 2-column product grid
- Filter sidebar: Collapsible toggle
- Maintain all desktop functionality

**Desktop (> 1024px)**:
- 3-4 column product grid
- Persistent filter sidebar
- Hover states active
- Quick view on hover