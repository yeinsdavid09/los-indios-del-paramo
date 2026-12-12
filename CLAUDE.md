# headless-cms

Read `docs/PRD.md` before writing code, and `docs/DECISIONS.md` before changing the stack.

## Rules
- `public/admin/config.yml` and `src/content.config.ts` describe the same schema. Change both in the same commit.
- Use `z.strictObject()` for every object in the content schema (see D-003).
- Site languages live in `src/i18n/config.ts` and `i18n.locales` in `config.yml`; keep both equal. Every CMS field sets `i18n` explicitly: `true` for text, `duplicate` for shared values (see D-008).
- In Astro `<script>` tags, animate with `motion/mini` and standard CSS properties (see D-009).
- Mirror Zod constraints in `config.yml` (`maxlength`, `pattern`, `min`, `required`) so editors see errors in the panel.
- This repo is a generic starter (D-011): shared shell in `components/layout/` and `layouts/Base.astro`; client-specific work goes in `components/sections/`, content, theme tokens, `site` and `src/config/site.ts`. Starter content stays lorem ipsum.
- Fixed interface text (aria labels, shared headings) goes in `src/i18n/ui.ts` for every locale; editable text goes in the CMS.
- Use theme tokens (`bg-background`, `text-foreground`, `bg-primary`...), never hard-coded colors, in shared components (D-013).
- Do not hydrate shadcn overlays just to open/close: prefer native `<dialog>`/`popover` (D-012). For button-styled links use `buttonVariants()`, not `asChild`.
- Quote YAML values containing ` #` (D-014).
- Keep these conventions in every site built from this template (D-024), never remove them:
  - footer copyright bar centered on mobile (`text-center`), left/right split from `sm`, with bottom room for the two floating buttons (WhatsApp and music);
  - developer credit "Desarrollado por @yeinsdavidllano" linking to `https://instagram.com/yeinsdavidllano` (`siteConfig.credit`);
  - language switcher shows a flag per language (Spain for `es`, USA for `en`) as inline SVG from `Flag.astro`, never emoji flags.
  - social links in the footer show an outline icon next to the network name, in the same Lucide style as the other icons, never filled brand logos (`SocialIcon.astro`).
- Motion, icons, accessibility and SEO are standard in every site (D-025):
  - every section reveals on scroll (`data-reveal` on blocks and cards; `motion-enter` above the fold), except elements with their own motion (the hero name, the cuerda), and opens with `SectionHeading.astro` plus an icon;
  - WhatsApp calls to action use `CtaLink.astro`; anything clickable must look clickable on touch screens too, not only on hover;
  - `data-attention` hints go on one main action per group, run 3 times and stop before 5 seconds (WCAG 2.2.2), never infinite;
  - never hide content in the HTML or CSS waiting for JS: only `scripts/motion.ts` hides it;
  - icons are Lucide, `aria-hidden`, next to text;
  - new sections add their schema.org nodes through the `structuredData` prop of `Base.astro`; keep `robots.txt` open to AI crawlers.
- Sections are `.astro` components. Hydrate with React only what needs interaction, `client:visible` by default.
- Respect `prefers-reduced-motion` in every animation.
- Text the client or visitors see is in Spanish.
- Record ambiguous choices in `docs/DECISIONS.md`.

## Commands
- `npm run dev` — dev server; the panel is at `/admin/`.
- `npm run build` — fails if content does not match the schema.
