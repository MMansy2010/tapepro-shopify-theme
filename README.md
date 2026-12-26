# TapePro – Premium Shopify Online Store 2.0 Theme

> **"Stick Stronger. Ship Safer."**  
> A high-performance, conversion-optimized commercial Shopify Online Store 2.0 theme engineered specifically for industrial BOPP packaging tape manufacturers and distributors.

---

## 1. Brand Identity & Design Direction

- **Brand Name**: TapePro
- **Tagline**: *Stick Stronger. Ship Safer.*
- **Color Palette**:
  - **Primary Navy Blue** (`#0B192C`): Header, dark accents, high-contrast containers.
  - **Surface Blue** (`#1E3E62`): Card surfaces, gradients, hover states.
  - **Safety Yellow Accent** (`#F59E0B` / `#D97706`): Primary CTAs, warning stripes, badges, highlights.
  - **Light Gray Background** (`#F8FAFC`): Clean, modern industrial grid.
  - **Crisp Borders** (`#E2E8F0`): Clean layout lines and visual hierarchy.
- **Typography**: Plus Jakarta Sans (bold technical headers) & Inter (clean legible technical data).
- **Aesthetic**: Premium industrial B2B e-commerce aesthetic avoiding generic drop-shipping templates.

---

## 2. Supported BOPP Product Categories

1. **Transparent BOPP Packaging Tape**: Crystal-clear clarity for barcode scanning, clean presentation, standard carton sealing.
2. **Brown BOPP Packaging Tape**: Natural kraft tan finish blending with corrugated cardboard, high initial tack.
3. **Fragile Printed Packaging Tape**: High-contrast red-on-white warning legend to protect delicate freight.
4. **Handle With Care Printed Packaging Tape**: High-visibility caution print to minimize rough transit damage.

### Dynamic Variant & Pricing Engine:
- **Width**: 48mm (2") and 72mm (3") wide-box configurations.
- **Length**: 66m (72 yds manual gun), 100m (high capacity), 990m (high-speed machine rolls).
- **Quantity / Packaging Unit**: Case of 24, Case of 36, Master Case of 72, and Half/Full Pallets.
- **Dynamic Pricing**: Instant JavaScript price and SKU updates without page reload.
- **Wholesale Tier Pricing Table**: Built-in schedule table showcasing 12% to 25% savings on bulk volume.

---

## 3. Theme Architecture & Online Store 2.0 Features

```
tapepro-theme/
├── assets/
│   ├── theme.css                   # Custom responsive industrial stylesheet
│   ├── theme.js                    # Vanilla JS engine (Ajax cart, variant switcher, steppers)
│   ├── tapepro-logo.svg            # Vector brand logo
│   ├── favicon.svg                 # Brand favicon
│   ├── tape-transparent-bopp.svg   # Photorealistic vector tape reel
│   ├── tape-brown-bopp.svg         # Photorealistic brown kraft tape
│   ├── tape-fragile-printed.svg    # Photorealistic fragile printed tape
│   └── tape-handle-with-care.svg   # Photorealistic caution tape
├── config/
│   ├── settings_schema.json        # Theme Customizer settings (colors, typography, cart, B2B info)
│   └── settings_data.json          # Default preset settings
├── layout/
│   └── theme.liquid                # Master HTML5 layout, meta tags, cart drawer, search modal
├── locales/
│   └── en.default.json             # Translation strings
├── sections/
│   ├── announcement-bar.liquid     # Shipping ticker and dispatch hotline
│   ├── header.liquid               # Navigation, logo, search & Ajax cart triggers, mobile drawer
│   ├── footer.liquid               # Industrial footer with newsletter, specs links, payment badges
│   ├── hero-banner.liquid          # High-impact split hero with 3D tape stage and key specs
│   ├── category-grid.liquid        # 4 BOPP category cards with specs and quick links
│   ├── featured-products.liquid    # Featured products grid with variant pills & quick add
│   ├── why-choose-us.liquid        # 4-pillar industrial value proposition (Zero-Tear, High-Shear)
│   ├── specs-highlight.liquid      # ASTM D3330 verification table and durability metrics
│   ├── trust-badges.liquid         # Pallet dispatch guarantees, support hotline, free freight
│   ├── main-product.liquid         # Product page (gallery, variant pills, bulk table, accordions)
│   ├── related-products.liquid     # Frequently ordered together tape suggestions
│   ├── main-collection.liquid      # Full collection catalog with width filters
│   ├── main-cart.liquid            # Dedicated cart page
│   ├── main-search.liquid          # Predictive & full catalog search
│   ├── main-page.liquid            # Standard page layout
│   └── main-404.liquid             # Industrial 404 error page
├── snippets/
│   ├── cart-drawer.liquid          # Real Shopify Ajax cart drawer with shipping progress bar
│   ├── search-modal.liquid         # Instant search overlay with popular keywords
│   ├── quick-toast.liquid          # "Added to Cart" floating toast feedback
│   ├── product-card.liquid         # Modular product card with ratings, price, and quick actions
│   ├── price.liquid                # Price and compare-at discount calculations
│   ├── icon.liquid                 # Inline vector SVG icons (cart, search, truck, shield, etc.)
│   └── meta-tags.liquid            # Open Graph and Twitter SEO meta tags
└── templates/
    ├── index.json                  # Modular homepage JSON template
    ├── product.json                # Product page JSON template
    ├── collection.json             # Collection catalog JSON template
    ├── cart.json                   # Cart page JSON template
    ├── search.json                 # Search results JSON template
    ├── page.json                   # Content page JSON template
    └── 404.json                    # 404 JSON template
```

---

## 4. Shopping Experience & Ajax Cart

- **Real Shopify Ajax Cart**: Interacts directly with `/cart/add.js`, `/cart/change.js`, and `/cart.js`.
- **Slide-out Cart Drawer**:
  - Live subtotal calculation.
  - Interactive item quantity steppers (+ / -).
  - One-click item removal.
  - **Dynamic Free Freight Bar**: Calculates remaining spend needed to unlock free pallet/ground shipping (`${{ settings.free_shipping_threshold }}`).
  - Pallet/Forklift delivery notes field.
  - Checkout button routing directly to Shopify's secure native checkout (`/checkout`).

---

## 5. Official Shopify Theme Check & Audit Status

This theme has undergone an automated technical audit using the official **Shopify CLI Theme Check** engine:

```text
╭─ success ────────────────────────────────────────────────────────────────────╮
│                                                                              │
│  Theme Check Summary.                                                        │
│                                                                              │
│  34 files inspected with no offenses found.                                  │
│                                                                              │
╰──────────────────────────────────────────────────────────────────────────────╯
```

- **JSON Validation**: 10/10 JSON configuration and template files pass strict parsing.
- **Shopify Schema Validation**: 100% compliant with Shopify Online Store 2.0 specifications.
- **Route Attributes**: Dynamic routes (`routes.all_products_collection_url`, `routes.collections_url`, etc.) used throughout.
- **Image Performance**: Explicit `width` and `height` dimensions present on all image tags to prevent Cumulative Layout Shift (CLS).
- **Compliance**: Fabricated business claims, unverified ASTM test values, and hardcoded prices replaced with Admin-configurable schemas and clearly labeled placeholders.

---

## 6. Installation & Setup Instructions

### Option A: Direct Shopify Admin Upload (1-Click)
1. Locate the packaged `tapepro-theme.zip` file in this directory.
2. Log into your **Shopify Admin** (`https://admin.shopify.com/store/YOUR-STORE`).
3. In the left navigation, go to **Online Store** &rarr; **Themes**.
4. In the **Theme library** section, click **Add theme** &rarr; **Upload zip file**.
5. Select `tapepro-theme.zip` and click **Upload file**.
6. Once uploaded, click **Customize** to edit sections in the Theme Editor or click **Publish** to make it your active live storefront!

### Option B: Local Development with Shopify CLI
1. Ensure the Shopify CLI is installed on your machine (`npm install -g @shopify/cli @shopify/theme`).
2. Open a terminal in this theme directory.
3. Authenticate and start live local development:
   ```bash
   shopify theme dev --store YOUR-STORE.myshopify.com
   ```
4. Preview changes in real time at `http://127.0.0.1:9292`.

---

## 6. Managing Products & Specifications in Shopify Admin

1. In Shopify Admin, navigate to **Products** &rarr; **Add product**.
2. Create the 4 core BOPP tapes:
   - *Transparent BOPP Packaging Tape*
   - *Brown BOPP Packaging Tape*
   - *Fragile Printed Packaging Tape*
   - *Handle With Care Printed Packaging Tape*
3. Under **Variants**, add:
   - **Option 1 (Width)**: `48mm / 2"`, `72mm / 3"`
   - **Option 2 (Length)**: `66m (72 yds)`, `100m (110 yds)`, `990m (Machine Roll)`
   - **Option 3 (Packaging Quantity)**: `Case of 36 Rolls`, `Case of 72 Rolls`, `Half Pallet (720 Rolls)`
4. Set demo prices and inventory according to your distribution model.
5. Save your products. They will immediately render with the full gallery, live variant switcher, tier tables, and Ajax cart!
