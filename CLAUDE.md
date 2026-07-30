# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A personal portfolio/marketing site for a freelance website designer (German-language content). Built with Astro 4 as a fully static multi-page site (`output: "static"` in `astro.config.mjs`) — no server-side rendering, no API routes. Styling is Tailwind CSS via a semantic design-token system; TypeScript runs in `strict` mode (`astro/tsconfigs/strict`).

## Commands

```
npm install          # install dependencies
npm run dev           # start dev server at http://localhost:4321 (Vite HMR)
npm run build         # runs `astro check` (type-check) then `astro build` — output to dist/
npm run preview       # serve the built dist/ output locally
npx astro check       # type-check only, without building
```

There is no test suite or linter configured in this repo — don't invent test/lint commands.

Editing `tailwind.config.mjs` (color tokens, font families, etc.) sometimes doesn't hot-reload correctly via Vite/PostCSS during `npm run dev`; if a token change doesn't visually apply, stop and restart the dev server.

## Architecture

**Semantic color tokens, not raw Tailwind colors.** `tailwind.config.mjs` defines `ink` / `paper` / `surface` / `border` / `muted` / `accent` (+ `accent.light`, `accent.dark`) plus a `boxShadow.soft` token. Every component and page is styled exclusively through these tokens (`bg-paper`, `text-muted`, `border-border`, etc.) rather than literal Tailwind palette classes. This means a full re-theme (light/dark, hue changes) is done by editing the token *values* in one place — most components need zero changes. The exceptions are places that hardcode a hex/rgb literal outside of Tailwind's class system (currently none — a prior 2D/3D hero-canvas implementation that duplicated token colors as JS constants was removed; if a canvas/SVG/inline-style element is reintroduced, remember its colors won't auto-update with the token table and must be kept in sync by hand).

**`src/data/site.ts` is the single source of truth** for the designer's name/role/location/tagline, the contact-form endpoint, and both nav structures (`mainNav`, `footerLegalNav`). Prefer editing values here over hardcoding strings in pages.

**Layout nesting:** `BaseLayout.astro` (head/meta/OG tags, `<Header>`/`<Footer>`, the sitewide `FloatingContactButton`, and the reveal-on-scroll wiring) wraps every page. `ProjectLayout.astro` and `BlogPostLayout.astro` wrap the dynamic `[slug]` routes and both pull rendered content from the two Astro content collections defined in `src/content/config.ts` (`projects`, `blog` — schemas there define required frontmatter like `order`, `skills`, `coverImage`, `draft`). Adding a project/post is just adding a new `.md` file under `src/content/{projects,blog}/`; no code changes needed. The `blog` collection is fully wired (routes, layout, listing page) but intentionally **not** linked in `mainNav` yet.

**The only sitewide interactive script** is the `.reveal` scroll-fade-in pattern: elements get `class="reveal"`, and an `IntersectionObserver` in `BaseLayout.astro`'s inline script adds `.is-visible` when they enter the viewport. It degrades gracefully (content stays visible) with no JS, no `IntersectionObserver` support, or `prefers-reduced-motion: reduce`. Any new scroll-triggered animation should follow this same graceful-degradation pattern rather than introducing a new one.

**Contact form** (`ContactForm.astro`) is a plain HTML form posting directly to an external endpoint (Formspree or Web3Forms) — no serverless function, since the site is fully static. The endpoint URL comes from `PUBLIC_CONTACT_FORM_ENDPOINT` in `.env` (see `.env.example`), with `src/data/site.ts` falling back to a visibly-fake placeholder URL if the env var is unset, so a missing `.env` fails loudly instead of silently. Includes a honeypot field (`_gotcha`) for basic spam filtering.

**Fonts** are loaded via a single `@import` of Google Fonts CSS at the top of `src/styles/global.css` (currently Fraunces for `font-display`, Inter for `font-body`) — not self-hosted, no `@font-face`/data-URI embedding. When changing fonts, update both the `@import` URL (weights/styles actually used) and the `fontFamily` entries in `tailwind.config.mjs` together.

## Known pre-launch gaps

These are intentionally-unfinished placeholders in the codebase (search for `TODO` to find them):
- `site.ts`: `email` is a visible placeholder string — required before launch (German Impressumspflicht, §5 TMG).
- `astro.config.mjs`: `SITE_URL` is a placeholder domain, used for the sitemap and OG/canonical URLs.
- `impressum.astro` / `datenschutz.astro`: structured but not-yet-final legal text (Umsatzsteuer-ID/Rechtsform undecided; datenschutz explicitly flagged as needing legal review before publishing).
- Each project's "Ergebnis" section and both blog posts are placeholder content, not real outcomes/articles.

## Deployment

Static output only — `npm run build` produces `dist/`. Per `README.md`, the intended deploy target is Hostinger, either via Git-based deployment (build command `npm run build`, output dir `dist`) or by uploading the *contents* of `dist/` to `public_html/` via the file manager/FTP. `PUBLIC_CONTACT_FORM_ENDPOINT` must be set before running `npm run build` for production (or as a host env var if Git-deploying).
