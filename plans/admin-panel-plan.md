# AQUATIC Nature Pvt. Ltd. — Admin Panel + Full-Dynamic Backend Plan

**Author:** Architect mode analysis
**Status:** Draft for user review — no code or API work begins until approved + credentials provided
**Applies to:** AQUATIC Nature website (Next.js 16 App Router, `src/app`, Tailwind v4, shadcn/ui, framer-motion)

> **Hard rule (from user):** The public UI must stay pixel-for-pixel identical — same sections, same components, same copy, same styling. This plan only moves *data* behind APIs. It never rewrites how the site *looks*.

---

## 1. Executive Summary

Today the site is fully client-rendered content from three sources:

1. **`src/data/*.ts`** const arrays (products, team, locations, jobs, company info, verticals, growth timeline, impact stats, brand philosophy) — some of which ARE consumed by pages.
2. **Inline arrays inside components/pages** (home Hero slides, StatsBar, WhyChooseUs, Testimonials, FAQ, Gallery, marquee rows, Events projects, ToppersSpotlight, Careers benefits, Contact FAQ, Network GPS markers, Team page org-chart member data, Gallery page `GALLERY_ITEMS`, About stats row) — these are NOT currently editable from any data file.
3. **Local media in `public/`** (~25 folders, 200+ JPG/PNG/MP4/PDF assets referenced by raw path, including filenames with spaces and en-dashes).

The **admin panel** will expose every one of these as an editable collection behind **MongoDB Atlas**, with **Cloudinary** holding all media, accessed through **serverless Next.js Route Handlers**. Every existing file/array becomes an initial DB seed so that after migration the UI renders identical content — but now it can be edited without touching code.

---

## 2. Current State Inventory (what must become dynamic)

### 2.1 Route map & what each page consumes

| Route | Page file | Currently hardcoded / inline | Already in `src/data/` |
|---|---|---|---|
| `/` | `src/app/page.tsx` | Section assembly order only | — |
| `/` sections | `src/components/home/HeroSection.tsx` | `heroSlides` (4 video slides w/ copy+links) | — |
| | `src/components/sections/StatsBar.tsx` | `stats` (home stats) + layout copy | — |
| | `WhyChooseUs.tsx` | intro copy + `bottomFeatures` | — |
| | `PrincipalMessage.tsx` | founder image/copy/bio paragraphs | — |
| | `EcosystemSection.tsx` | `corePillars` (6 pillars w/ icon+color+href) | — |
| | `MeetTeachers.tsx` | `teamMembers` (home preview cards) | — |
| | `ToppersSpotlight.tsx` | `achievements` (5) | — |
| | `Facilities.tsx` | feature cards + inline video list | — |
| | `VirtualTour.tsx` | heading/desc + map image link | — |
| | `Testimonials.tsx` | `testimonials` (5) | — |
| | `Events.tsx` | `ongoingProjects` (2) + `growthStory` (zig-zag timeline) | — |
| | `Gallery.tsx` | `galleryItems` (6 preview) | — |
| | `FAQ.tsx` | `faqData` (6) | — |
| | `ClientsMarquee.tsx` | `row1/row2/row3` (15 generic items each) | — |
| | `Contact.tsx` | 2 forms (fake submit), map iframe, contact card copy | — |
| | `AdmissionsCTA.tsx` | banner copy + image | — |
| `/about` | `src/app/about/page.tsx` | 3-stat row (`31+/2896+/11`), founder video card, color philosophy + logo copy, lightbox logos | `COMPANY_DETAILS`, `CERTIFICATIONS`, `PARTNER_ORGANISATIONS`, `GROWTH_TIMELINE`, `COLOR_PHILOSOPHY`+`LOGO_COMPONENTS` (data) |
| `/team` | `src/app/team/page.tsx` | `MemberDetail` org-chart data w/ `x/y` coords, categories board/ops/field/support | `src/data/team.ts` is a **separate duplicate** (25 members, 3 categories) |
| `/verticals` | `src/app/verticals/page.tsx` | `categories` pills, `verticalLogos` map → `/Our Domains  (Sub – Branches)/…` | `SUBSIDIARIES`, `CORE_VALUES` (data) |
| `/products` | `src/app/products/page.tsx` | tab defs (`All Products count:45`), brand cards copy | `@/data/products` (43 products) |
| `/products/nariva` etc. (5) | `products/{nariva,mahima,aquaxtract,bio-inputs,aquacare}/page.tsx` | brand hero copy, `brandValues` (6), brand logo path, CTA copy | per-brand arrays from `@/data/products` |
| `/network` | `src/app/network/page.tsx` | `allRealGpsMarkers` (15 w/ lat/lng/radius/mapUrl) | `OFFICES` (13) + `OPERATIONAL_CLUSTERS` from `@/data/locations` (**different shape — duplicates**) |
| `/gallery` | `src/app/gallery/page.tsx` | `CATEGORIES` (12) + `GALLERY_ITEMS` (~200 entries w/ image|video + folder tags) | — |
| `/careers` | `src/app/careers/page.tsx` | `benefits` (6), search input (non-functional) | `openPositions` from `@/data/jobs` |
| `/careers/[id]` | `src/app/careers/[id]/page.tsx` | job apply modal (fake 1500ms submit) | job detail from `@/data/jobs` |
| `/contact` | `src/app/contact/page.tsx` | hero copy, quick-contact snapshot, map iframe, `faqList` (4), form verticals | — |
| `/curriculum` | `src/app/curriculum/page.tsx` | **Orphan** — reskinned (verticals editorial) but NOT in Navbar/Footer | — |
| `/admissions` | `src/app/admissions/page.tsx` | **Orphan** — "Career & Internship Portal" w/ another fake form; NOT in Navbar/Footer | — |
| `ecosystem/`, `projects/` | empty directories | no page.tsx (404 if hit) | — |

### 2.2 Known data inconsistencies found (to fix ONLY in DB seed, never by changing UI copy)

| Issue | Where | Detail |
|---|---|---|
| Product count 45 vs 43 | `/products` tabs | `All Products` count badge says 45; real total = 12+9+8+10+4 = **43** |
| Bio-inputs tab label | `/products` tabs | `Bio Inputs (12 Biological Solutions)` but array has **10** (page hero correctly says 10) |
| About stat row not from data | `/about` | hardcodes `31+ NGOS / 2,896+ FARMERS / 11 VERTICALS`; `FY_IMPACT_METRICS` (10 metrics) unused |
| Team duplicated | `/team` + `src/data/team.ts` | two 25-member sources of truth w/ different categories & fields |
| Offices duplicated | `/network` + `src/data/locations.ts` | 15 GPS markers (w/ lat/lng) vs 13 offices (no coords) — need merge, not both |
| Phone/email mismatch | site-wide | `0755-4481984` + `support@aquaticnature.in` + `wa.me/9107554481984` (contact/FAQ/footer) VS `+91 755-4322241` + `info@aquaticnature.in` + `wa.me/917554322241` (`COMPANY_DETAILS` + product inquiries) — **admin will hold ONE config; UI keeps showing whatever value is seeded** |
| 13 vs 15 hubs label | `/contact` hero | says "VIEW 13 HUBS" (OFFICES) while network shows 15 markers |
| Gallery duplicates | `/gallery` vs home `/` | gallery page holds ~200 items; home holds 6 separate — home should be a filter/featured slice, not a duplicate |

**Decision needed later (Phase seed):** ask the user which phone/email/count is canonical — the DB then feeds all components; the UI pixels stay the same regardless.

### 2.3 Media inventory in `public/` (Cloudinary migration targets)

Root files: `about_us.png`, `logo.png`, `hero-agri.mp4`, `hero-bioinput.mp4`, `hero-consultancy.mp4`, `hero-fish.mp4`, `hero-fish2.mp4`, `hero-mne.mp4`, plus default SVGs (file/globe/next/vercel/window — framework defaults, can ignore).

Named asset folders (each becomes a Cloudinary folder; media referenced by stable DB ids, NOT raw paths after migration):

`Agri ex (Farmer Natural Farming traning)`, `Aquacare All Type Aquariam Reletated Work`, `AQUACONS Baseline Survey & Monitoring`, `AQUATIC Finance & Development Pvt. Ltd`, `AQUATIC Nature Bio Input`, `Farmer Traning & Visit`, `Fisheries Tranning`, `Gov. Associations`, `images/` (team portraits, `aquatic_nature_3d_tree.png`, `network_map_1/2.png`, placeholders), `Incubation Center`, `Kisan Seminar`, `Mahima ALF (Food Product & Marketing)`, `Mango Festival Participate`, `MSME & Startup Particepation`, `Nariva Foods`, `Natural Farming Demo – Site`, `Our Client`, `Our Domains  (Sub – Branches)` (brand logos incl. `-removebg-preview.png`), `Team/` (member photos), `websitelogo/` (contains a PDF: `Adobe Scan 29-Aug-2026.pdf`).

> Note folder names contain spaces and an en-dash (`–`) — a seed/mapping script (like the existing `scratch/map_gallery.js` / `scratch/map_images.js` helpers) will generate the Cloudinary upload + URL → id mapping table.

---

## 3. Target Architecture

```mermaid
flowchart LR
    subgraph Browser
        A[Public site pages] 
        B[Admin panel /admin]
    end
    subgraph Next.js 16 App Router
        C[Server Components read API]
        D[Route Handlers app/api]
        E[Server Actions + Media upload]
    end
    subgraph Mongo Atlas
        F[collections: siteSettings products team ...]
    end
    subgraph Cloudinary
        G[media library folders]
    end
    H[Seed script from src/data + public]
    A --> C
    B --> E
    B --> D
    D --> F
    E --> F
    E --> G
    C -. optional ISR revalidate .-> F
    H --> F
    H --> G
```

### 3.1 Data flow principle

- **Public pages** become data-driven: a small client helper (e.g. `src/lib/api.ts`) fetches collections via a public read API, or — better for ISR/edge — each Server Component page fetches directly from MongoDB through the Route Handler cache layer. Since many current pages are `"use client"` and fetch via inline arrays, migration keeps the components but swaps the array source for a `useContent(collection, key)`-style hook that returns the *same shape*, so the JSX render path barely changes.
- **Form submissions** (contact enquiry/project, job application, admissions portal) will POST to serverless routes that insert into MongoDB and (later) notify admin e-mail. UI keeps its exact fake-success pattern — it now reflects a real response.
- **Admin writes** go through Route Handlers behind auth + validation; media uploads stream to Cloudinary and store back the returned URL/public_id on the document.
- **Caching**: enable Next `unstable_cache`/ISR `revalidate` per collection where pages are static-able; admin saves call `revalidateTag` so public updates appear near-instantly.

---

## 4. MongoDB Atlas Collection Design (one collection per content domain)

Naming: `aquaticnature` database. All docs carry audit fields `createdAt`, `updatedAt`, and optionally `status`/`order`.

### 4.1 `siteConfig` (singleton)
Single doc (or small docs per key) mirroring `COMPANY_DETAILS` + footer/social + canonical contact: name, tagline, legalStatus, incorporationDate, cin, registeredOffice, regionalOffice, corporateOffice, capital, email/phone(s), website, industryFocus, social links, WhatsApp number(s), Google-Map iframe src + address pin, working hours. **This becomes the single source that kills the phone/email mismatch** — every footer/contact/FAQ component reads from it.

### 4.2 `navigation`
Optional-but-recommended for full-dynamic: top menu items (`navLinks` w/ id/title/href/order), CTA buttons, and footer link groups. Seed = current Navbar/Footer values so the header/footer render unchanged.

### 4.3 `heroSlides` (home carousel)
`{ id, order, videoUrl(Cloudinary), kicker, title, subtitle, ctaText, ctaHref, moreText, moreHref, bgVideoPoster? }` — seeded from the 4 `heroSlides`.

### 4.4 `stats`
Home `StatsBar.stats` **and** About 3-stat row — add a `placement` field: `home` vs `about`. Fixes the "hardcoded about stats" gap with zero UI change.

### 4.5 `impactMetrics` (from `FY_IMPACT_METRICS`)
`{ id, count, label, category, description?, iconName? }` — currently unused anywhere; exposes an "Impact" data set ready for future/about use. Also gives admin the ability to reconcile with the About `31+/2896+/11` row if desired.

### 4.6 `sections` (block content per page/section)
Flexible key-value CMS for narrative blocks: WhyChooseUs intro copy + `bottomFeatures`; PrincipalMessage image/copy; Facilities list; VirtualTour copy+image; ToppersSpotlight `achievements` (rich: title/stat/image/highlights); Events `ongoingProjects` + `growthStory`. Schema: `{ page: "home", section: "whyChooseUs" | "principalMessage" | ..., contentType: "richText" | "cardList" | "timeline", payload: <typed JSON matching the current array element shape>, order }`. Because the JSX consumes arrays of objects, seeding `payload` as the exact existing object keeps components untouched.

### 4.7 `timelineEvents`
Union of `GROWTH_TIMELINE` (about, 12) + home `growthStory` zig-zag → single collection w/ `placement: "about" | "home"`, `date, title, description, category, highlights[]`, `order`. Seed keeps the two page lists visually identical (same dates/titles/descriptions that are currently shown).

### 4.8 `teamMembers` (consolidate the 2 duplicates + home preview)
`{ id, name, role, boardCategory?, displayCategory: board|ops|field|support|leadership|regional, bio, qualification?, location?, email?, image(Cloudinary), objectPosition?, orgChart: { x, y } | null, order, visibleOn: ["home","team-page","org-chart"] }`.
Seed = merged richest source (team/page.tsx `memberData` shapes win for org chart; `data/team.ts` categories preserved as tags). Migration merges — **one collection**, three render surfaces read filtered subsets. Fixes the duplication issue.

### 4.9 `products`
`{ id, brand: nariva|mahima|aquaxtract|bio-inputs|aquacare, name, category, tagline, description, packSizes[], features[], image(Cloudinary)?, order, active }` seeded from all 43 `src/data/products.ts` entries. Public product pages & `/products` tabs filter by `brand`. **Counts become computed** — eliminates the 45/43 & 12/10 mismatches (tab badge shows `products.length`).

### 4.10 `brands`
One doc per brand page so brand heroes/`brandValues`/logo stop living in each `page.tsx`:
`{ slug: nariva|mahima|aquaxtract|bio-inputs|aquacare, divisionLabel, title, tagline, narrative, values[6], logo(Cloudinary), productCategoryLabel, packLabel, inquireType: whatsapp|contact, whatsappNumber?, ctaText }`.

### 4.11 `verticals` + `servicePillars` + `coreValues`
`SUBSIDIARIES` (11), `SERVICE_PILLARS` (6), `CORE_VALUES` (5) from `src/data/verticals.ts` → three collections (or one `contentCollections` w/ type discriminator). Includes `category` for the `/verticals` pills and `focusAreas[]`.

### 4.12 `brandPhilosophy`
About-page `COLOR_PHILOSOPHY` (colors w/ `represents[]`) + `LOGO_COMPONENTS` (symbolizes[]) → `{ type: color|logoComponent, ... }`.

### 4.13 `certifications` + `partners`
`CERTIFICATIONS` (6) → `{ name, authority, year?, image }`. `PARTNER_ORGANISATIONS` (22) → `{ name, category, img(Cloudinary: /Gov. Associations/*) }`.

### 4.14 `locations` (offices, merged with GPS)
Merge `OFFICES` (13, no coords) + `/network` `allRealGpsMarkers` (15 w/ lat/lng/radius/googleMapUrl). Final schema:
`{ type: registered|regional|corporate|incubation|academy|branch|cluster-hq, name, address, city, state, pincode, phone?, email?, lat?, lng?, radiusMeters?, googleMapUrl?, order, visibleOn: ["contact","network"] }`. The `/contact` hero link `VIEW 13 HUBS` and `/network` markers read live counts — seed decides the true total.

### 4.15 `operationalClusters`
From `OPERATIONAL_CLUSTERS` (6 states): `{ state, code, focusArea, districts[] }`.

### 4.16 `galleryItems` (single source for page + home)
Merge `GALLERY_ITEMS` (~200) + home 6. `{ id, type: image|video, src(Cloudinary), category(slug of the 12 CATEGORIES or folder tag), caption?, featuredHome?: bool, order, active }`. Home Gallery = `featuredHome` slice; `/gallery` reads all w/ the same 12-category filter.

### 4.17 `testimonials`
5 testimonials (image, name, role, quote) → `{ id, name, role, quote, avatar(Cloudinary), order }`.

### 4.18 `faqs`
Merge home (6) + contact (4) into one: `{ id, question, answer, placement: home|contact, order }`. (Optional future grouping by category.)

### 4.19 `clients` (marquee)
`row1/row2/row3` → `{ id, name?, logo(Cloudinary), row: 1|2|3, order, fallbackLabel }` (marquee currently shows generic names + onError fallback — keep same render).

### 4.20 `jobs`
Seed from `src/data/jobs.ts` (4): `{ id, title, department, location, type, description, requirements[], responsibilities[], active, postedAt }`.

### 4.21 Submissions (new — replaces fake forms)
- `enquiries` — `{ kind: enquiry|project, name, email, phone, subject/projectType, message, submittedAt, status: new|read|replied }`
- `jobApplications` — `{ jobId, name, email, phone, resumeUrl(Cloudinary), coverLetter?, submittedAt, status }`
- `portalApplications` — `/admissions` & `/curriculum`-era forms `{ opportunityType, name, email, phone, background, submittedAt }` (if those routes are kept)

### 4.22 `mediaLibrary`
Cloudinary metadata mirror: `{ publicId, folder, url, secureUrl, format, resourceType, width, height, bytes, tags[], usedBy? }`. Enables an in-admin media picker without re-listing Cloudinary every time.

---

## 5. Serverless API Route Design (Next.js 16 Route Handlers)

> ⚠️ Before writing any route, read the relevant guide in `node_modules/next/dist/docs/` (AGENTS.md requirement) — Next 16 changed Route Handler / caching APIs versus training data.

Base path: `src/app/api/...`

### 5.1 Public read API (`GET`, cached, no auth)
Pattern — `src/app/api/content/[collection]/route.ts` + `src/app/api/content/[collection]/[id]/route.ts`:
- `GET /api/content/{collection}?placement=&category=&brand=` → filtered list (server-validated whitelist of collections; JSON payload arrays keep the exact object shape the components expect).
- `GET /api/content/{collection}/{id}` → single doc (used by job detail, product detail, gallery lightbox).
- Public config: `GET /api/content/siteConfig` used by Footer/Contact/Navbar.
- Optional per-route ISR `revalidate`/`export const dynamic` decisions come after reading Next 16 docs; default is `force-dynamic` on admin + cached public reads with tag-based invalidation.

### 5.2 Admin API (`/api/admin/*`, all authed + validated)
REST-ish per collection: `GET` (list w/ pagination+search), `POST` (create), `PUT/PATCH /[id]` (update), `DELETE /[id]` (soft or hard). Generic route factory in `src/lib/admin/routeFactory.ts` avoids 25 hand-rolled handlers. On mutation: write DB → invalidate cache tag (`revalidateTag("content:{collection}")`).

### 5.3 Auth
- Lightweight admin identity via env secrets: `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, `AUTH_SECRET` with a signed httpOnly cookie (jose). (Decision later: full NextAuth vs minimal cookie auth — plan default = minimal JWT cookie to keep scope tight; user can upgrade later.)
- Middleware guards `/admin/*` and `/api/admin/*`.

### 5.4 Media API (`/api/admin/media`, multipart)
- `POST /api/admin/media/upload` — streams file → Cloudinary (folder preserved/assigned), inserts `mediaLibrary` doc, returns `{ publicId, url, secureUrl }`.
- `DELETE /api/admin/media/[publicId]` — destroy asset + doc.
- `POST /api/admin/media/from-public` — one-time bulk importer used by the migration script to upload existing `public/` content and rewrite all references to Cloudinary URLs.

### 5.5 Submission APIs (public POSTs)
- `POST /api/submissions/enquiry`
- `POST /api/submissions/job-application` (multipart resume → Cloudinary)
- `POST /api/submissions/portal-application`
All insert into Mongo + return the same success payload the current fake `setTimeout` flows already display. Optional server-side `mailto`/admin inbox notification later.

### 5.6 Shared libs
`src/lib/mongodb.ts` (cached client), `src/lib/cloudinary.ts` (signed upload config + SDK wrapper), `src/lib/api.ts` (public fetch hook w/ same-shape fallback), `src/lib/seed.ts` + `scripts/seed-db.mjs` (idempotent DB+Cloudinary seed from current `src/data` + `public/`).

---

## 6. Cloudinary Strategy

- **One cloud, folder-per-domain** mirroring today's `public/` folders + new reserved folders: `hero`, `logos`, `team`, `gallery`, `partners`, `products`, `uploads/resumes`, `uploads/forms`.
- **URLs:** use `secure_url` `f_auto,q_auto` transforms at render time for images; original MP4s uploaded as `resource_type:"video"` (heroes, founder video, facilities clips).
- **Rename/spaces:** upload preserves a `display_name` but the canonical reference in Mongo is the `public_id` — UI components will render from a `media`/`image` field that stores the resolved URL, so no raw folder paths remain in components after migration.
- **Admin media picker:** browse `mediaLibrary` grouped by folder; upload new; replace existing asset on any document (Cloudinary overwrite + Mongo update).
- **Fallback safety:** a tiny `public/placeholder` set can remain so deleted assets never break layout.

---

## 7. Admin Panel Screens (the deliverable focus)

App area: `/admin` (layout: sidebar + topbar). All screens are standard CRUD tables + forms styled with the same Tailwind/shadcn tokens so the admin feels native. Auth-gated.

### 7.1 Dashboard
KPI cards (total products, members, gallery items, pending enquiries/job apps), recent submissions feed, quick links to most-edited collections, "last published" timestamps per collection.

### 7.2 Site Config editor
Singleton form: company identity, offices/addresses, phones/emails/WhatsApp (single source of truth), working hours, social links, map embed URL, SEO/meta defaults. Save → cache invalidate → Footer/Contact update everywhere.

### 7.3 Media Library
Folder tree + grid; upload (drag-drop, multiple), replace, delete, copy URL/public_id, "where is this used" lookup. **This is where the bulk `public/` import button lives.**

### 7.4 Home page builder (per-section editors)
One menu item per home section, each opening a collection-specific editor that maps 1:1 to the live section:
- **Hero slides** (reorder, video picker, copy fields)
- **Stats bar** (home + about placements)
- **Why Choose Us** (intro copy + feature cards)
- **Founder message**
- **Ecosystem pillars** (icon select, color classes, target link)
- **Team preview** (pick from Team collection)
- **Achievements** (ToppersSpotlight)
- **Facilities** (video/image cards)
- **Testimonials**
- **Projects & growth story** (Events timeline + projects)
- **Gallery preview** (pick featured from Gallery collection)
- **FAQ** (home vs contact placement)
- **Clients marquee** (row 1/2/3 logos)
- **CTA banners** (AdmissionsCTA + section CTAs copy/links)

### 7.5 Products & Brands
- Products table (filter by brand, search, bulk active toggle) + product form (fields per 4.9; pack sizes & features as repeatable rows).
- Brands editor per the 5 divisions (hero copy, values, logo, pack label, inquire mode) → drives each `/products/{brand}` page identically to today.

### 7.6 Verticals editor
`SUBSIDIARIES` cards w/ category + focus areas + logo; Service pillars (6); Core values (5) — drives `/verticals`.

### 7.7 About content
- Certifications & Partners (image picker from `/Gov. Associations` folder on Cloudinary)
- Brand philosophy (colors/logo components)
- Growth timeline (about)
- Founder video + about narrative blocks

### 7.8 Team manager
Org-chart aware grid: fields incl. board category, display category, org-chart x/y (or drag node on a mini canvas), photo picker (Team folder), bio/location/qualification. Toggles: show on home / team grid / org chart. **Replaces both old duplicate lists.**

### 7.9 Network & Offices
- Offices CRUD incl. lat/lng/radius/mapUrl + which surfaces show it.
- Operational clusters (state, code, focus, districts repeatable).
- Contact-page link "VIEW N HUBS" auto-syncs to live office count.

### 7.10 Gallery manager
Upload multiple images/videos per category; set featured-for-home; captions; bulk delete. Categories are managed separately (fixed 12 today, admin-editable list).

### 7.11 Careers
Jobs CRUD (fields per 4.20) — job detail page & `/careers` render from DB; benefit chips editor; applications inbox (view resume on Cloudinary, mark status, reply later).

### 7.12 Submissions inbox
Unified table for enquiries / job applications / portal applications w/ status workflow.

### 7.13 Audit & settings
Admin user(s), collection access toggles, environment indicator (dev/prod DB), backup/export JSON buttons per collection, seed/re-seed control.

---

## 8. Migration & "Same-to-Same" Strategy

```mermaid
flowchart LR
    A[1. Seed DB from src/data + inline arrays] --> B[2. Bulk upload public media to Cloudinary]
    B --> C[3. Swap components to data hook - same object shapes]
    C --> D[4. Wire forms to submission APIs]
    D --> E[5. Pixel-diff public site vs baseline]
    E --> F[6. Cutover: remove dead local arrays, keep placeholders]
```

1. **Idempotent seed script** writes every collection exactly as today's arrays are shaped (counts, order, copy) → first render after migration is identical.
2. **Media import** maps each `public/` path to Cloudinary and rewrites Mongo `image/video` fields with resolved URLs; components no longer hardcode `/folder/file.jpg`.
3. **Component swap** keeps JSX untouched; only the data source line changes (e.g. `const [stats] = useCollection("stats","home")` replacing `const stats = [...]`). The user-visible UI is untouched.
4. **Forms** keep their exact fields/validation/success visuals but POST to real routes.
5. **Regression checklist** compares home + all subpages section-by-section against today (copy, order, images, counts).
6. **Orphans** (`/curriculum`, `/admissions`, empty `ecosystem/`, `projects/`) get a decision: delete routes + redirects, or keep and wire to CMS (they contain usable aquatic content). **Ask user.**

Data fixes (45→43 counts, team/office dedupe, contact-info single source) happen ONLY in the seed/DB — never by changing any rendered copy — so pixels stay the same until the user edits them through the admin panel.

---

## 9. Implementation Phases (all after plan approval + credentials)

1. **Phase A — Foundations:** env/config (Mongo URI, Cloudinary keys, admin creds), `lib/mongodb.ts`, `lib/cloudinary.ts`, auth middleware, `/admin` shell + route factory.
2. **Phase B — Seed & media:** seed script from `src/data` + inline arrays; Cloudinary bulk import from `public/`; `mediaLibrary` sync. Verify page render unchanged.
3. **Phase C — Public read layer:** public content API + swap components/pages one route-group at a time (home → products → team → network → gallery → careers/contact/about/verticals). Baseline screenshots/diffs after each group.
4. **Phase D — Admin CRUD:** collections list order per user priority (recommended: Products & Brands → Home builder → Gallery → Team → Network → Careers → About → Site Config → Submissions).
5. **Phase E — Real forms:** enquiry/project/job/portal submissions to Mongo+Cloudinary; admin inbox; submission emails (optional).
6. **Phase F — Cache, hardening, deploy:** ISR/cache tags, rate limits on public POSTs, role/access polish, orphan-route decision, docs for content editors.

### Priority of first admin release (suggested)
Products & Brands (visible business impact) → Home sections → Media library → Gallery → Team/Network consolidation → Careers+Submissions → About/site config.

---

## 10. Open Questions for the User (blocking only decisions, not plan approval)

1. **Canonical contact data** — which phone/email/WhatsApp set is correct to seed everywhere?
2. **Orphan routes** — keep or delete `/curriculum`, `/admissions`, and the empty `ecosystem/`, `projects/` directories?
3. **Gallery truth** — confirm home gallery = filtered subset of the master `/gallery` set (avoids duplicate maintenance).
4. **Auth scope** — minimal single-admin JWT cookie is fine, or need role-based multi-admin (super-admin vs content editor)?
5. **Deploy target** — Vercel (native for Next serverless) vs other host, so env handling + CDN headers are set correctly.

---

## 11. Deliverables Checklist

- [ ] Mongo Atlas cluster + DB `aquaticnature` with the ~22 collections above
- [ ] Cloudinary upload of all `public/` media with folder mirroring + `mediaLibrary` index
- [ ] Serverless Route Handlers: public content read + admin CRUD + media + submissions
- [ ] Admin panel at `/admin` with all CRUD screens from section 7
- [ ] Public site reads DB with byte-identical UI (regression-checked per route)
- [ ] All forms persisted; submissions visible in admin inbox
- [ ] Seed/re-seed script + JSON export/backup
- [ ] Handover doc for content editors

This plan is the map for the whole "fully dynamic" build. Once the user approves it (and later supplies MongoDB Atlas + Cloudinary credentials), implementation can begin in Code mode, consulting Next.js 16 docs under `node_modules/next/dist/docs/` before any Route Handler work.
