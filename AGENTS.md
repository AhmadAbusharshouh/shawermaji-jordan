# AGENTS.md — Shawermaji Jordan (شاورمجي الأردن)

## Mission
Build and maintain the high-craft, anti-AI-slop web application for **Shawermaji Jordan (شاورمجي الأردن)** — the premier authentic shawarma and Levantine fast-casual chain in Irbid & Jordan.

---

## 🎨 Visual Identity & Aesthetic Mandates
- **Palette**: Warm toasted gold (`#FFC72C`), flame chili crimson (`#D32F2F`), charcoal background touches (`#18181B`), crisp white surfaces (`#FFFFFF`), warm cream card accents (`#FFFBEB`).
- **Mode**: Default clean LIGHT mode with immaculate typography, crisp neutral borders (`border-stone-200`), functional padding, and zero generic purple-glow AI cliches.
- **Typography**: 
  - Arabic: Cairo (`font-cairo`), Tajawal (`font-tajawal`)
  - Latin: Montserrat, Inter
- **Hero & Logo**: Centered, high-impact brand emblem with appetizing rotisserie photography and direct call-to-actions.

---

## ⚡ Tech Stack & Architecture
- **Framework**: Next.js 15 (App Router) + React 19
- **Deployment**: `@opennextjs/cloudflare` / Cloudflare Workers
- **Styling**: Tailwind CSS 3.4+ / 4.0 with customized color tokens and Lucide icons
- **State Management**: Lightweight React State / Context for Cart, Branch selection, and Language (AR/EN toggle)
- **Order Engine**: Zero-commission 1-Click WhatsApp direct checkout URL generator.

---

## 📁 Data Manifest
- `data/business.json`: GPS coords, branch phone numbers, hours, social links.
- `data/menu.json`: Categorized shawarma items, Arabic boxes, family sdoor, prices in JOD.
- `data/order-engine.json`: Formatter for instant WhatsApp checkout.
- `data/reviews.json`: Customer social proof and verified star ratings.
- `data/seo-schema.json`: Schema.org `FastFoodRestaurant` JSON-LD rich snippet.
- `data/videos-showcase.json`: Video reels and spit rotisserie media.
- `data/addons.json`: High-margin upsells (extra toum, shatta, cheese, Pepsi, ayran).
- `data/i18n.json`: Complete Arabic and English localized strings.
- `data/faq.json`: Top customer inquiries.

---

## 🛡️ Testing & QA Rules
- Playwright E2E test suite covering:
  1. Header and navigation presence
  2. Language switcher toggle (AR ↔ EN)
  3. Menu categories and product card rendering
  4. Item customizer modal / options
  5. Add to cart & cart drawer open/close
  6. WhatsApp order generation & URL parameter validation
  7. Branch selector and direct call buttons
  8. Reviews marquee display
  9. Video reels showcase
  10. SEO schema JSON-LD presence in DOM
