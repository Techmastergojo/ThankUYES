---
name: Thank You, PDI & SIE Staff
description: Keynote-paced YES Program Pakistan tribute presentation uniting official crimson, gold-oval, and crisp white institutional identity.
colors:
  crimson: "#b82025"
  crimson-dark: "#93181c"
  gold: "#d4a017"
  gold-soft: "#fbf5e3"
  canvas-white: "#ffffff"
  warm-linen: "#f7f5f0"
  charcoal-ink: "#1f2229"
  slate-muted: "#4b505c"
  warm-border: "#e4e0d8"
  nav-light: "#f3f4f6"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.25rem, 4.6vw, 3.65rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.85rem, 3vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.14
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: "Source Sans 3, system-ui, -apple-system, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
    letterSpacing: "0.04em"
rounded:
  sm: "6px"
  md: "8px"
  lg: "14px"
  pill: "999px"
  oval: "50% / 44%"
spacing:
  xs: "0.65rem"
  sm: "0.85rem"
  md: "1.15rem"
  lg: "1.75rem"
  xl: "2.75rem"
components:
  button-primary:
    backgroundColor: "{colors.crimson}"
    textColor: "{colors.canvas-white}"
    rounded: "{rounded.md}"
    padding: "0.85rem 1.75rem"
  button-primary-hover:
    backgroundColor: "{colors.crimson-dark}"
  button-secondary:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.md}"
    padding: "0.85rem 1.5rem"
  button-secondary-hover:
    backgroundColor: "{colors.warm-linen}"
  button-present:
    backgroundColor: "transparent"
    textColor: "{colors.crimson}"
    rounded: "{rounded.sm}"
    padding: "0.55rem 1rem"
  button-present-hover:
    backgroundColor: "{colors.crimson}"
    textColor: "{colors.canvas-white}"
  button-outline-light:
    backgroundColor: "transparent"
    textColor: "{colors.canvas-white}"
    rounded: "{rounded.md}"
    padding: "0.8rem 1.4rem"
  button-outline-light-hover:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.crimson}"
  button-ghost-light:
    textColor: "{colors.canvas-white}"
    rounded: "{rounded.md}"
    padding: "0.8rem 1.25rem"
  honor-roll-panel:
    backgroundColor: "{colors.canvas-white}"
    rounded: "{rounded.lg}"
    padding: "1.75rem"
  presenter-bar:
    backgroundColor: "{colors.charcoal-ink}"
    textColor: "{colors.canvas-white}"
    rounded: "{rounded.pill}"
    padding: "0.55rem 0.85rem"
  presenter-btn:
    backgroundColor: "rgba(255, 255, 255, 0.12)"
    textColor: "{colors.canvas-white}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 0.85rem"
  presenter-btn-hover:
    backgroundColor: "{colors.crimson}"
  oval-frame:
    backgroundColor: "{colors.warm-linen}"
    rounded: "{rounded.oval}"
    width: "142px"
  spotlight-oval:
    backgroundColor: "{colors.canvas-white}"
    rounded: "{rounded.oval}"
    width: "310px"
---

# Design System: Thank You, PDI & SIE Staff

## Overview

**Creative North Star: "The Keynote Honor Roll"**

This system translates the official Kennedy-Lugar YES Program Pakistan institutional identity into a calm, presentation-paced web tribute. Surfaces alternate cleanly between crisp white and warm linen, anchored by a high-contrast charcoal navigation bar and a full-bleed crimson closing band. The pacing works equally well as a continuous scroll document or as a 10-slide keynote deck.

Every visual decision prioritizes clarity on both a projector screen and a handheld phone. Portraits and engraved monogram emblems sit inside signature gold-bordered ovals (`50% / 44%`), paired with generous whitespace and clear editorial typography. Social counters, clap widgets, and fabricated AI portraits are explicitly rejected in favor of authentic photography and dignified typographic emblems.

**Key Characteristics:**
- Institutional crimson, warm gold, and crisp white palette rooted in `yesprogram.pk`.
- Dual-mode layout supporting continuous scroll and full-viewport slide presentation.
- Gold-framed oval portrait and monogram medallions as the unifying visual signature.
- Zero-dependency static typography with self-hosted `Bricolage Grotesque` and `Source Sans 3`.

## Colors

An institutional palette pairing authoritative crimson and celebratory gold against crisp white and warm neutral surfaces.

### Primary
- **YES Crimson** (`#b82025`): Used for the top announcement strip, primary call-to-action buttons, brand divider, role subtitles, monogram letterforms, focus outlines, text selection, and the closing footer band.
- **Deep Crimson** (`#93181c`): Used exclusively for the hover state of primary buttons to provide tactile feedback without shifting hue.

### Secondary
- **Honor Gold** (`#d4a017`): Used for the signature oval portrait borders, navigation link hover highlights, and the tabular slide counter in the floating presenter bar.
- **Soft Gold Wash** (`#fbf5e3`): Used as the radial gradient base inside monogram ovals for staff members without provided photographs.

### Neutral
- **Canvas White** (`#ffffff`): Primary page ground, sticky masthead background, honor roll card surface, and inverted text on crimson or charcoal surfaces.
- **Warm Linen** (`#f7f5f0`): Alternating section background for the collective tribute and even-numbered staff spotlights, plus the default backdrop behind portrait ovals.
- **Charcoal Ink** (`#1f2229`): Primary display and body heading ink, main navigation bar background, and floating presenter bar container.
- **Muted Slate** (`#4b505c`): Secondary prose, cover lead copy, roster role labels, and spotlight supporting notes.
- **Warm Border** (`#e4e0d8`): Hairline dividers (`1px solid`) separating header, alternating sections, roster list items, and secondary button strokes.
- **Navigation Light** (`#f3f4f6`): Default link color inside the dark charcoal navigation bar.

### Named Rules
**The Alternating Ground Rule.** Adjacent sections alternate between Canvas White (`#ffffff`) and Warm Linen (`#f7f5f0`) separated by a `1px` Warm Border (`#e4e0d8`), ensuring clear visual chapters without heavy card chrome.
**The Crimson Anchor Rule.** YES Crimson (`#b82025`) bookends the experience—opening in the top announcement strip and closing in the full-bleed footer—while remaining focused on key actions and accents in between.

## Typography

**Display Font:** `Bricolage Grotesque` (with `system-ui, -apple-system, sans-serif` fallback)
**Body Font:** `Source Sans 3` (with `system-ui, -apple-system, sans-serif` fallback)

**Character:** Expressive, high-weight `Bricolage Grotesque` headings bring warmth and ceremonial presence to names and titles, while `Source Sans 3` keeps multi-line tributes effortlessly readable on projectors and mobile screens.

### Hierarchy
- **Display** (`800`, `clamp(2.25rem, 4.6vw, 3.65rem)`, `1.08` line-height, `-0.025em` tracking): Cover hero heading (`Thank You, PDI & SIE Staff`) with balanced line wrapping.
- **Headline** (`800`, `clamp(1.85rem, 3vw, 2.5rem)`, `1.14` line-height, `-0.02em` tracking): Section titles (`Together`, individual staff spotlight names up to `2.85rem`, and closing title).
- **Title** (`700`, `1.2rem`, `1.25` line-height): Honor roll panel heading, roster names (`1.02rem`), and staff role subtitles (`1.08rem`).
- **Body** (`400`, `1.0625rem`, `1.6` line-height): Long-form gratitude prose and spotlight notes, constrained to `58ch–65ch` max line length; featured spotlight quotes step up to `clamp(1.15rem, 1.8vw, 1.35rem)` at weight `600`.
- **Label** (`700`, `0.95rem`, `0.04em` tracking): Masthead brand title, monogram captions (`0.85rem`, `0.14em` tracking), button labels, and presenter status readout (`tabular-nums`).

### Named Rules
**The Readable Measure Rule.** Body prose and spotlight quotes are capped between `58ch` and `65ch` (`max-width`) so lines never span the full `1140px` container on wide projector screens.

## Layout

Content sits inside a centered container (`min(100% - 2.5rem, 1140px)`). The cover section centers a 7-column honor roll grid (`repeat(7, minmax(0, 1fr))`, `1.15rem` gap) above the primary action row. Below the fold, the collective tribute uses an asymmetric two-column grid (`1.15fr 0.85fr`, `clamp(2rem, 5vw, 4.5rem)` gap), and each individual staff spotlight uses a `0.85fr 1.15fr` grid that alternates media order on even slides.

At `960px` and below, the 7-column oval grid wraps to 4 columns (`repeat(4, minmax(0, 1fr))`) and the two-column tribute and spotlight grids stack into a single column with media ordered first. At `640px` and below, cover padding tightens, oval medallions shrink to `72px` max-width (`3px` gold border), the header presentation button collapses to its icon, and the floating presenter bar spans `calc(100% - 1.5rem)`. In Presentation Mode, the announcement strip and header hide, and only the active slide renders at `100dvh` centered vertically.

## Elevation & Depth

Depth is conveyed primarily through tonal surface alternation (Canvas White vs. Warm Linen) and `1px` Warm Border hairlines, with soft ambient shadows reserved strictly for elevated medallions, the honor roll card, primary CTA buttons, and the floating presenter bar.

### Shadow Vocabulary
- **Oval Medallion Rest** (`box-shadow: 0 8px 22px rgba(31, 34, 41, 0.08)`): Grounds the 7 cover honor-roll ovals against Canvas White.
- **Oval Medallion Hover** (`box-shadow: 0 12px 26px rgba(184, 32, 37, 0.16)`): Pairs with a `-4px` vertical lift and crimson border shift when hovering a staff oval.
- **Spotlight Portrait** (`box-shadow: 0 16px 36px rgba(31, 34, 41, 0.1)`): Elevates the large `310px` portrait oval on individual staff slides.
- **Honor Roll Panel** (`box-shadow: 0 10px 28px rgba(31, 34, 41, 0.05)`): Subtle lift for the white roster card resting on Warm Linen.
- **Primary Button** (`box-shadow: 0 6px 18px rgba(184, 32, 37, 0.24)`): Adds crimson-tinted depth to the main `Start Presentation` action.
- **Floating Presenter Bar** (`box-shadow: 0 14px 34px rgba(15, 18, 24, 0.28)`): Anchors the fixed bottom slide controller above active presentation slides.

### Named Rules
**The Quiet Surface Rule.** Flat sections rely on alternating Warm Linen (`#f7f5f0`) and `1px` borders; shadows are reserved for focal medallions, the floating presenter bar, and primary actions.

## Shapes

The signature form is the vertical portrait oval (`border-radius: 50% / 44%`, `aspect-ratio: 4 / 4.7`) framed by a solid Honor Gold border (`4px` on the cover honor roll, `6px` on individual spotlights, `3px` on mobile). Supporting UI elements use crisp, restrained geometry: `6px` radius on the header presentation trigger, `8px` radius on action buttons, `14px` radius on the honor roll panel, and `999px` pill geometry on the floating presenter bar and its controls. The closing seal uses a circular `50%` mask on a white backing.

## Components

### Buttons
- **Shape:** Gently rounded corners (`8px` radius on primary, secondary, outline, and ghost buttons; `6px` radius on the header presentation trigger).
- **Primary:** YES Crimson (`#b82025`) fill with white bold text, `0.85rem 1.75rem` padding, and a soft crimson shadow.
- **Hover / Focus:** Primary darkens to Deep Crimson (`#93181c`) and lifts `-1px` over `180ms` (`cubic-bezier(0.16, 1, 0.3, 1)`). Global focus rings apply a `2px solid` YES Crimson outline with `3px` offset.
- **Secondary / Outline / Ghost:** Secondary uses Canvas White fill with a `1.5px solid` Warm Border (`#e4e0d8`), shifting to Warm Linen and a Charcoal Ink border on hover. Light outline and ghost variants appear on the crimson closing footer, inverting to white fill or underlined text on hover.

### Cards / Containers
- **Corner Style:** Softly rounded (`14px` radius) for the Honor Roll Panel.
- **Background:** Canvas White (`#ffffff`) set against the Warm Linen (`#f7f5f0`) section.
- **Shadow Strategy:** Subtle ambient lift (`0 10px 28px rgba(31, 34, 41, 0.05)`).
- **Border:** `1px solid` Warm Border (`#e4e0d8`), with matching `1px` horizontal dividers between roster rows.
- **Internal Padding:** `1.75rem` all around.

### Navigation
- Sticky white masthead (`position: sticky`, `top: 0`, `z-index: 50`) pairing the YES tree logo (`54px`), a `2px` crimson vertical divider, and the uppercase brand title alongside the right-aligned presentation trigger.
- Full-width Charcoal Ink (`#1f2229`) navigation strip below the masthead with centered links (`#f3f4f6`, `0.95rem`, `600` weight) that turn Honor Gold (`#d4a017`) with a `5px` offset underline on hover.

### Gold-Bordered Oval Medallions
- Recurring signature component (`aspect-ratio: 4 / 4.7`, `border-radius: 50% / 44%`) used in both the 7-item cover honor roll (`142px` max-width, `4px` gold border) and the individual spotlight slides (`310px` max-width, `6px` gold border).
- **Photo Variant:** Uses `object-fit: cover` and `object-position: center 20%` so faces stay centered in the oval crop.
- **Monogram Variant:** Used when no real photograph exists; layers a Soft Gold Wash radial gradient (`#ffffff` to `#fbf5e3`), an optional dashed circular crest SVG (`rgba(212, 160, 23, 0.38)`), bold crimson initials (`SA`, `SH`, `MV`), and a tracked `SIE · PDI` caption.

### Floating Presenter Bar
- Fixed bottom pill (`999px` radius) in Charcoal Ink (`#1f2229`) visible only in Presentation Mode, housing pill-shaped Prev/Next/Exit buttons (`rgba(255, 255, 255, 0.12)` shifting to YES Crimson on hover) and a live slide title + tabular counter (`1 / 10`) in Honor Gold.

## Do's and Don'ts

### Do:
- **Do** frame every staff member—both photographed and monogrammed—inside the signature `50% / 44%` Honor Gold (`#d4a017`) oval.
- **Do** alternate section grounds between Canvas White (`#ffffff`) and Warm Linen (`#f7f5f0`) with `1px` Warm Border (`#e4e0d8`) dividers.
- **Do** keep `prefers-reduced-motion: reduce` support intact so slide transitions and hover lifts collapse to `0.01ms`.
- **Do** preserve `object-position: center 20%` on portrait images inside ovals so heads and faces are never cropped off.

### Don't:
- **Don't** add clap buttons, reaction counters, or social share widgets anywhere in the presentation.
- **Don't** fabricate or AI-generate portraits for staff members without photos; always use the Soft Gold Wash monogram oval.
- **Don't** let long-form prose exceed `65ch` or drop below `1.6` line-height.
