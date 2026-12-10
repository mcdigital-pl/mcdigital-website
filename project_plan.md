# MCDigital — Independent Digital Studio Website

## 1. Project Description

Premium, conversion-focused marketing website for **MCDigital** — an independent web design and development studio in Poland.

- **Positioning:** independent digital studio (one developer, direct contact), not an agency with a team.
- **Audience:** small and medium businesses in Poland — law firms, beauty salons/barbershops, auto workshops, general SMEs.
- **Core value:** modern websites that build trust, generate inquiries, and support business growth.
- **Language:** Polish only.
- **Primary goal:** qualified project inquiries (contact form + consultation CTA).

## 2. Page Structure

- `/` — Strona główna
- `/uslugi` — Usługi
- `/portfolio` — Portfolio (conceptual demo projects)
- `/portfolio/:slug` — Case study (LegalPro, Lumi Beauty, AutoCraft)
- `/o-mnie` — O mnie
- `/kontakt` — Kontakt
- `/polityka-prywatnosci` — Polityka prywatności
- `*` — 404

Shared sticky header + footer in a single site layout.

## 3. Core Features

- [x] Sticky header with scroll background transition, active page highlight, mobile menu
- [x] Hero with abstract browser mockup composition and floating UI elements
- [x] Value proposition, services overview (6), industries (4), featured work (3), process timeline (4), benefits, about, final CTA
- [x] Services page with dedicated detail sections, use cases, inclusions, individual quote note
- [x] Portfolio listing + case study pages with objectives, design direction, features, desktop/mobile previews
- [x] About page with philosophy, approach, technical expertise, collaboration principles (placeholder personal data)
- [x] Contact page with validated inquiry form and built-in Readdy Form submission
- [x] Privacy policy page
- [x] Scroll reveal animations, hover transitions, reduced-motion support, focus states
- [x] Per-page titles/descriptions, Open Graph tags, semantic HTML, descriptive alt text

## 4. Data Model Design

No database. Content is static and lives in editable mock/content files:
- `src/mocks/services.ts`, `industries.ts`, `projects.ts`, `process.ts`, `benefits.ts`, `site.ts`, `navigation.ts`

## 5. Backend / Third-party Integration Plan

- Database: **not needed** (marketing site, static hosting friendly)
- Contact form: **built-in Readdy Form** (form id `dcd9761sts0dkic4gdbg`), submissions visible in Forms panel
- Shopify / Stripe / Supabase: not needed
- Hosting target: static hosting (e.g. Cloudflare Pages)

## 6. Development Phase Plan

### Phase 1: Design foundation & shared layout
- Goal: design tokens, typography, header, footer, animations
- Deliverable: working shell with palette, fonts, navigation, reveal system

### Phase 2: Homepage
- Goal: full conversion-focused homepage (all 9 sections)
- Deliverable: complete, responsive homepage

### Phase 3: Inner pages
- Goal: Usługi, Portfolio + case studies, O mnie, Kontakt, Polityka prywatności
- Deliverable: complete multi-page website

### Phase 4: Quality pass
- Goal: responsive checks, SEO metadata, accessibility, build verification
- Deliverable: production-ready website