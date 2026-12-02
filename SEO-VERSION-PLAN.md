# Plan: Technical SEO version of romkond.github.io

Goal: a separate page for Tech SEO applications (e.g. Invia / Travelplanet / Wakacje) without rewriting the MarTech `index.html`.

**Do not edit `index.html` for this track.** Ship under `/technical-seo/` (and optionally later `/resume-1/` aliases).

## URL

- Primary (Specialist): `https://romkond.github.io/technical-seo/`
- Engineer track (shipping + MCP accent): `https://romkond.github.io/technical-seo-engineer/` — carries the full cruise Selected-task set (MarTech granularity + SEO cases) and GitHub Snapshot; reverse add of Bookmate/Onely/Aspose/Vintnerize onto MarTech is not done.
- MarTech / agents: `https://romkond.github.io/martech-ai-engineer/`
- Root `index.html` is a stub, not the portfolio.

## Positioning (this page only)

| Element | Root (`index.html`) | Tech SEO page |
|---|---|---|
| Title | Senior MarTech & AI Engineer | Senior Technical SEO Specialist |
| Hero line | Agents / Ads / Stripe | Large-site tech SEO + release safety; engineering as secondary |
| Snapshot | Agents, ROAS, “pivot” | Bookmate growth, URL scale, CWV / JS rendering, Onely VIP |
| Work order | Ads & agents first | Speed / CWV / locales / multi-brand sites first; ads & agents lower |
| Experience | “ex SEO PM” framing | Aspose / Onely / Bookmate as SEO-first; H1 2026 as brief engineering note |

## Cases to add (from Interview 2023 / 2025 + old CVs) — detail lives here, not in the 1-page PDF

### Bookmate (priority)

1. **hreflang / cross-domain canonicals** — wrong-locale URLs in SERP; remove broken hreflang; set cross-subdomain canonicals; later change language switch to stop indexing non-canonical locales (~15 languages).
2. **Crawl budget / UGC trash** — remove garbage from sitemaps; hide social/UGC behind reg-wall + JS links; ~50% better indexing of important pages.
3. **JS rendering** — React SPA / hybrid; infinite scroll → offset pagination; JS mobile menus vs crawlable internal links; content in tabs/toggles not indexed.
4. **Page speed / CWV** — code splitting, HTML streaming, CrUX; migration path toward Next.js SSR (client’s later move).
5. **~90 tech tasks** — meta tooling with backend, robots, pagination, cross-subdomain canonicals; role = write + validate with DEV.
6. **Post-release checks + email alerts** — template URL samples: robots/noindex, canonical, HTTP codes (spec by SEO; built by DEV).

### Onely

1. VIP clients: Ikea, Mettler Toledo / Troemner, ByOwner, TravelCorp.
2. ~70% Web Vitals with code snippets; also duplicates, international SEO, GSC, robots.txt, traffic-drop diagnosis, JS-rendered indexing.
3. Deliverables: reports + Jira + snippets for client DEV (not advice-only).

### Aspose (three projects; honest, no fake growth charts)

1. **Product network** (Jun 2023 – mid-2024): products.aspose.* / groupdocs.* / fileformat.* / conholdate.* — tens of thousands of URLs each; audits, templates, crawl/index; weak DEV ownership across many teams.
2. **Vintnerize** (mid-2024 – Oct 2025, ex-Winedata): ~270K URLs. Source folder: Downloads `…/Vintnerize`. Cases shipped on `/technical-seo/#vintnerize`:
   - Template IA (PLP/PDP/hub/wiki; commercial vs info intents)
   - Crawl budget (vintages ~28% pages / ~26% outlinks; pagination robots.txt experiments; VINT-1394)
   - Fast filters as crawlable internal links
   - LCP / oversized images; pre-prod canonical + SF hygiene; winedata→vintnerize migration
   - Zero backlink budget — explain in Q&A, not as a growth chart
3. **Cruise / Boatize** (Oct 2025 – Dec 2026): CWV (WebP/srcset, lazy widgets), BunnyCDN HTML compression, i18n/locales, second brand from shared Next.js engine — **secondary** to classic SEO cases; place under Vintnerize.

### Freelancer era

- Tech SEO from 2012 (not “content SEO who learned tech later”).
- forscrap.com / ihelp.cl as proof of end-to-end ownership when needed.

## Page structure (v1 shipped under `technical-seo/`)

1. Hero — Tech SEO title, Long-term EU resident, link to PDF/CV if needed (no email if Upwork-sensitive; for job applications email OK — decide per deploy).
2. Snapshot — 15y, Bookmate scale, Onely VIP, large URL counts.
3. **Tech SEO cases** (Bookmate blocks above, condensed).
4. **Onely** block.
5. **H1 2026 surfaces** — speed / multi-brand / locales first; Ads + agents cards lower (not collapsed to one card — just ordered down).
6. Experience timeline (SEO-first wording).
7. Stack — crawl tools, CWV, JS rendering, logs; Python/SQL/Next as supporting.
8. About — through-line: tech SEO who can ship with DEV; last year engineering without “I left SEO”.

## Implementation notes

- Reuse `/css/styles.css`, `/js/main.js`, `/assets/` with **root-absolute** paths so the subfolder works.
- Own `<link rel="canonical" href="https://romkond.github.io/technical-seo/">`.
- Keep both `robots.txt` Disallow and page `noindex` for now (owner preference: belt + suspenders).
- Server log case: placeholder until you recall tool/site; do not invent %.
- Apply further edits **to this plan + `technical-seo/index.html`**, not to root `index.html`.

## Done / next

- [x] Scaffold `technical-seo/index.html` (v1)
- [x] Engineer page: merge MarTech Selected tasks + GitHub Snapshot (filters: cms/paid/integration/sites/gitops); no reverse MarTech adds
- [ ] Paste fuller Bookmate hreflang + JS case text from interview notes
- [ ] Add server-log case when recalled
- [ ] Optional PDF download of resume 6.2
- [ ] Optional password or noindex until application sent
