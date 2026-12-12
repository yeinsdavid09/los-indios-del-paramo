---
name: Los Indios del Páramo
description: Caribbean bullerengue and gaitas played from the Boyacá highlands. The site is a rueda that warms a cold páramo night.
colors:
  paramo: "#1C2A25"
  musgo: "#3E5246"
  frailejon: "#A9B5A0"
  niebla: "#E4E9E4"
  lana: "#FAFAF7"
  mandarina: "#EE7A1C"
typography:
  display:
    fontFamily: "Anybody, Arial Narrow, sans-serif"
    fontSize: "clamp(3rem, 10vw, 7rem)"
    fontWeight: 800
    fontVariation: "wdth 62"
    lineHeight: 0.92
  headline:
    fontFamily: "Anybody, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 750
    fontVariation: "wdth 75"
    lineHeight: 1
  title:
    fontFamily: "Anybody, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 650
    fontVariation: "wdth 90"
    lineHeight: 1.15
  body:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.7
  small:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "0.9375rem"
    lineHeight: 1.55
rounded:
  sm: "4px"
  photo: "2px"
  round: "9999px"
spacing:
  section: "8rem"
  section-mobile: "5rem"
  gutter: "1.5rem"
---

# Design System: Los Indios del Páramo

## Overview

**Creative North Star: "Del frío nace el calor"**

The phrase is the group's own: "Del frío de la montaña nace el calor de nuestra música". The page is a temperature change. It opens in the cold páramo (night, fog, frailejón green) and warms up as it scrolls toward the *rueda*, where *mandarina* orange, the color of the dancers' skirts, takes over. Cold is the territory and warmth is the music; the two never appear apart.

The page is a cover letter for programmers and juries, so the drama never hides the facts. Track record, partners and contact come early and read clearly.

**Key characteristics:**
- Real photos of the group, never stock or generated people.
- One signature motif, **la cuerda**: the zigzag lacing that tensions the *tambor alegre*. It also echoes the rhombus and zigzag patterns of Muisca textiles. It is the only ornament.
- Faint gray silhouettes of highland fauna, flora and instruments behind every section (see Illustration).
- Display type that widens and narrows (a variable `wdth` axis), like a drumhead under tension.

## Colors

The base is cool, not cream. The only warm color is the music.

- **Páramo** (`#1C2A25`, `--background` on dark sections, `--foreground` on light): a deep green-slate night. It is the text color on light ground.
- **Musgo** (`#3E5246`): moss; secondary dark surfaces and the hairline rules on light ground.
- **Frailejón** (`#A9B5A0`): silvery sage; secondary text on dark ground, illustrations and the cuerda on dark ground.
- **Niebla** (`#E4E9E4`): fog; the default light ground. Cool gray-green, never cream.
- **Lana** (`#FAFAF7`): the white of the stage clothing; paper objects only (the dossier card, quotes).
- **Mandarina** (`#EE7A1C`): the heat. Actions, the active cuerda, the warm sections. Text on mandarina is Páramo.

### Named Rules
**The Heat Rule.** Mandarina means music or action. Use it for links, buttons, the cuerda that marks the current section and the background of the *rueda* section. It is never a decorative fill on cold sections.

**The No-Clay Rule.** No terracotta, clay brown or cream ground. Tunja's brick appears in the photos; the palette does not repeat it.

## Typography

**Display:** Anybody (Google Fonts, self-hosted through the Astro Fonts API), variable weight and width. Set in sentence case, never all caps.
**Body:** Literata, a book serif for the history and the descriptions. It is clearly distinct from the display.

### Hierarchy
- **Display** (800, `wdth` 62, clamp 3–7rem): the hero only. On load, the name opens from `wdth` 50 to 62 once, like a drum being tensioned. This is the page's signature motion.
- **Headline** (750, `wdth` 75): section H2.
- **Title** (650, `wdth` 90): names of events, instruments and partners.
- **Body** (Literata 400, 1.125rem, line-height 1.7, max 65ch).

### Named Rules
**The Sentence-Case Rule.** No tracked-out capital labels, no eyebrows above headings and no single accented word in a headline.

## Layout

Single column, max 72rem, left-aligned text with a 1.5rem gutter. Sections are separated by space, temperature and the cuerda, not by cards.

```
┌───────────────────────────────────────────┐  cold (páramo, night photo)
│ Los Indios                                 │
│ del Páramo           [frailejón silhouette]│
│ María Mandarine y Los Indios del Páramo    │
│ "Del frío de la montaña nace el calor…"    │
│ [Escúchanos]  [Descargar dossier]          │
├/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\┤  cuerda
│ Quiénes somos (niebla)    │ photo          │
│ Lo que suena: tambor alegre, llamador,     │
│ gaitas, maracas, voces (ruled rows)        │
├/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\┤
│ Trayectoria: dated timeline (real sequence)│
│ Reconocimientos y aliados (logo wall)      │
├/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\┤  warm (mandarina)
│ La rueda: photo wall of stages and people  │
│ Contacto para programadores + dossier      │
└───────────────────────────────────────────┘
```

The page order runs cold to warm: the first viewport is páramo, the middle is niebla, and the close is mandarina.

## Components

### La cuerda (signature)
A horizontal zigzag drawn as SVG (`stroke`, 2px), the lacing of a *tambor alegre* seen from the side. It divides the large sections and underlines the active link. Frailejón on dark ground, Musgo on light ground and Mandarina when active. It appears only as a divider and an indicator, never as a background pattern.

### Timeline (Trayectoria)
Dated rows in chronological order (a real sequence, so dates are allowed as markers). Each row holds the date, the event, the place and the partner. Calls won are marked with a small mandarina circle, the *parche* of the drum.

### Partner wall
Partner logos in their original colors on Niebla, all the same height, with no cards. Monochrome was dropped: it erased the yellow and pastel logos (D-022).

### Dossier card
The one paper object: Lana, a soft shadow and the basic facts (members, formats, duration, rider) with a download button. It appears once.

### Buttons
Mandarina ground with Páramo text, radius 4px and Anybody 650. A secondary button uses a 2px Páramo outline.

## Illustration

### Background figures (user request, 2026-12-10)
Every section carries faint silhouettes of the highlands behind its content, so the territory is always present: "gris clarito cada figura de fondo que en el fondo tú puedas ir viendo esas figuras del altiplano".
- **Set** (`src/components/figuras/Figura.astro`): frailejón, spectacled bear, Andean condor, hummingbird, a cordillera ridge; Andean instruments (tiple, bandola, guacharaca with its fork) and the group's Caribbean ones (tambor alegre, gaita, maraca). Flat single-color SVG, `currentColor`.
- **Placement** (`src/components/figuras/Fondo.astro`): one preset per section, figures at the edges and away from body text. Figures marked `wide` are hidden on small screens.
- **Color:** the section's foreground at low opacity (`.figuras`: 7% on niebla, 8% on páramo, 11% on mandarina), which reads as light gray on light ground. Never full strength, never in front of content.
- **Muisca references:** only geometry documented in real sources (textile rhombuses and zigzags, the spiral). No headdresses, feathers, war paint or "Indian" caricatures. The identity belongs to the group; the site represents it, it does not costume it.

## Motion

- Signature moment: the hero name widening on load (`wdth` 50 to 62, 900ms, `easeOutExpo` `[0.16, 1, 0.3, 1]`). The name stays at full opacity from the first paint (it is the LCP element).
- The cuerda draws once (`stroke-dashoffset`) when a divider enters the viewport.
- Section blocks fade in once on scroll (`data-reveal`), and the hero buttons on load (`motion-enter`). Quiet, shared with every site from the template (D-025); never on the hero name or phrase (a fade delays the LCP), nor stacked on the cuerda.
- Short "you can tap this" hints (`data-attention`) run 3 times on one main action per group.
- Everything is disabled with `prefers-reduced-motion`.

## Do's and Don'ts

### Do:
- **Do** use real photos with descriptive alt text: the stage, the *rueda*, the people.
- **Do** keep the group's phrases verbatim and in Spanish.
- **Do** put track record and partners within the first two scrolls; the main audience is evaluating.
- **Do** use theme tokens (`bg-background`, `bg-primary`…), never literal colors, in components (D-013).

### Don't:
- **Don't** use cream grounds, clay accents or high-contrast editorial serif displays (the generic template look).
- **Don't** use mandarina on cold sections as decoration.
- **Don't** use stereotyped Indigenous imagery or invent ethnic affiliations.
- **Don't** use stock or AI photos that pass as the group.
- **Don't** use card grids, all-caps labels or numbered markers on content that is not a sequence.
