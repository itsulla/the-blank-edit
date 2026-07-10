# The Blank Edit — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build an affiliate content site comparing blank apparel (Gildan, Comfort Colors, Bella+Canvas, etc.) for print-on-demand sellers.

**Architecture:** Next.js 14 App Router static site cloned from the-carry-edit template. Products in lib/products.ts, 3 hubs (gildan-blanks, premium-blanks, printing-guides), reviews under /reviews/, comparisons at root or under hubs.

**Tech Stack:** Next.js 14, Tailwind CSS, TypeScript, Vercel deploy.

---

### Task 1: Site Config (lib/site.ts)
Update site name to "The Blank Edit", tagline, hubs for blank apparel.

### Task 2: Product Catalog (lib/products.ts)
Replace all products with 12 verified blank tees (Gildan 5000, 64000, Comfort Colors 1717, Bella+Canvas 3001, etc.).

### Task 3: Component Updates
- ArticleHeader: change byline to "The Blank Edit team"
- Disclosure: update language for apparel context
- Newsletter: update lead magnet copy
- JsonLd: update org name
- Footer: update links and about text
- Header: update nav CTA

### Task 4: Hub Pages
- /gildan-blanks — Gildan styles overview
- /premium-blanks — Comfort Colors, Bella+Canvas, Next Level
- /printing-guides — DTG, screen print, comparison resources

### Task 5: Homepage
Hero targeting POD sellers, hub cards, featured articles.

### Task 6: Static Pages
- /about
- /contact
- /disclosure

### Task 7: Reviews
- /reviews/comfort-colors-1717 (target: "comfort colors 1717 review")
- /reviews/bella-canvas-3001 (target: "bella canvas 3001 review")

### Task 8: Comparisons
- /gildan-vs-comfort-colors (target: "gildan vs comfort colors" — 100% winnable)
- /gildan-blanks/gildan-5000-vs-64000 (target: "gildan 5000 vs 64000")

### Task 9: Guides
- /printing-guides/best-blanks-for-dtg-vs-screen-print
- /printing-guides/blank-tee-weight-shrink-comparison (linkable asset)

### Task 10: Sitemap, Build, Deploy
Update sitemap.ts, verify robots.ts, npm run build, deploy to Vercel.
