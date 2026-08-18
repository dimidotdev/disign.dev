# disign.dev — visual identity

Status: active
Inspiration: active, free-first
Updated: 2026-08-17

This document is the canonical visual record for `disign.dev`. When a cached favicon, imported preview, generated palette, or prior artifact conflicts with it, this document and the SVG files in `brand/` are authoritative.

## Brand thesis

`disign.dev` brings design into the development process instead of treating it as a final coat of paint. It is almost a manifesto for minimalism, sophistication, and intentional construction, expressed as a practical skill for developers who are also designers.

The brand should make technical rigor and visual judgment feel like one discipline.

## Product truth

- Audience: developers who make visual decisions, designers who implement, and AI agents that need enough context to help both.
- User outcome: move from an undefined visual idea to a documented, implementable identity without turning discovery into bureaucracy.
- Evidence: the open skill itself, its bounded workflow, its source and license discipline, and the design-to-frontend mapping it leaves behind.
- Primary action: understand the method, then install or invoke `$disign-dev`.
- Constraint: the skill must help the work progress. It must never create endless research, testing, evaluation, or validation loops.

## Visual premise

A black field gives the work silence; a single inset dot marks the moment design enters the development process.

The identity is binary, calm, exact, and deliberately free of decorative color. Sophistication comes from proportion, typography, space, and behavior.

## Tone

### It is

- minimal without feeling unfinished;
- sophisticated without luxury clichés;
- editorial, direct, and technically precise;
- opinionated about process, flexible about each project's visual result;
- quiet until a decision deserves emphasis;
- useful to a developer, legible to a designer, and explicit enough for an AI agent.

### It is not

- a personal portfolio identity;
- a Coda template or a style imposed on client work;
- a generic dark developer theme;
- hacker, cyberpunk, neon, glassmorphic, or gradient-led;
- a component gallery competing through quantity;
- an awards aesthetic detached from real implementation;
- orange, green, or derived from historical favicon caches.

## Name and writing

- Write the name exactly as `disign.dev`, in lowercase.
- The spelling is intentional. Do not autocorrect it to `design.dev`.
- Use `disign.dev` as the wordmark when the symbol alone lacks context.
- Use sentence case for prose and navigation.
- Uppercase may appear rarely as an editorial interruption or conceptual label, never as the default voice.
- Prefer short, declarative sentences supported by a working example or source.

## Symbol system

The symbol is a square containing a circle in its lower-left quadrant.

### Geometry

- Master viewBox: `0 0 100 100`.
- Circle center: `x=20`, `y=80`.
- Circle radius: `10`.
- Circle diameter: exactly 20% of the square.
- The circle remains fully inside the square, with 10% internal clearance from the left and bottom edges.
- Use hard geometric edges. Do not round the square.
- Do not add strokes, shadows, gradients, texture, glow, or dimensional effects.

### Primary icon / logo

- Asset: [`brand/icon.svg`](./brand/icon.svg).
- White square `#FFFFFF` with a black circle `#000000`.
- This is the visible mark on the black website and in contexts where a logo or skill icon is requested.
- Keep external clear space of at least one circle diameter around the square.
- Recommended minimum rendered size: 32 px. At smaller sizes, use the favicon variant.

### Favicon

- Asset: [`brand/favicon.svg`](./brand/favicon.svg).
- Black square `#000000` with a white circle `#FFFFFF`.
- Browser-ready copy: [`public/favicon.svg`](./public/favicon.svg).
- Use for browser tabs and any context in which the outer field must merge into the black brand surface.
- Preserve the same geometry at every size; never move the circle to the right.

### Prohibited legacy colors

Do not sample or reproduce old cached assets containing orange or green. In particular:

- orange around `#FA6E00` is not part of this identity;
- green around `#47704C`, `#7CCF00`, or similar values is not part of this identity;
- a Google favicon cache, an Open Design import, or a browser cache is not a brand source.

## Color system

The first version is intentionally achromatic.

| Role | Token | Value | Use |
| --- | --- | --- | --- |
| Canvas | `--color-canvas` | `#000000` | Entire website background |
| Primary surface | `--color-surface` | `#000000` | Sections and overlays that remain part of the field |
| Inverse surface | `--color-inverse` | `#FFFFFF` | Selected moments, icon field, text selection |
| Primary text | `--color-text` | `#FFFFFF` | Headlines and essential copy |
| Secondary text | `--color-text-muted` | `#A3A3A3` | Supporting copy and metadata |
| Quiet text | `--color-text-quiet` | `#757575` | Legal or low-priority information only |
| Subtle border | `--color-border` | `#262626` | Necessary separation, never decoration |
| Strong border | `--color-border-strong` | `#525252` | Focused structural emphasis |
| Focus | `--color-focus` | `#FFFFFF` | Keyboard focus outline |

Rules:

- Do not introduce a chromatic accent in the first release.
- Prefer space, scale, inversion, and weight over additional colors.
- A white plane is a deliberate peak, not a routine card background.
- Text selection should invert to a white background with black text.
- Every muted role must remain legible against black at its intended size and weight.

## Typography

### Primary family

Use Manrope Variable for the website and brand communication.

```css
font-family: "Manrope Variable", "Manrope", ui-sans-serif, system-ui, sans-serif;
```

- License: SIL Open Font License.
- Use variable weights deliberately; default to 400 for prose, 500 for navigation and labels, and 500–600 for display type.
- Avoid artificial bolding and an excessive number of weights.
- Tighten large display type only when accents, descenders, and language variants remain intact.
- Keep body copy comfortably open, normally around 1.45–1.65 line-height.

### Code and commands

Use a native monospace stack only for commands, paths, tokens, and code. It must not become the primary brand voice.

```css
font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
```

## Composition

- Use a black edge-to-edge canvas.
- Build with a restrained editorial grid, generous negative space, and exact alignment.
- Let one typographic idea own each viewport or scene.
- Align horizontal groups by their visual centers, not incidental text box edges.
- Prefer a small number of large relationships over nested containers.
- Use borders only when they communicate structure or state.
- Avoid card grids as a default organizational device.
- Avoid pill buttons. Prefer clear text links; a primary action may use inversion when stronger affordance is necessary.
- Keep header and footer quiet. They should frame the idea, not compete with it.

### Responsive behavior

- Recompose, do not proportionally shrink desktop composition.
- Preserve premise, reading order, and the dot's lower-left relationship across viewports.
- On narrow screens, let typography wrap naturally without clipping descenders.
- On short landscape viewports, reduce dead space before reducing legibility.
- Respect safe areas, zoom, long translations, and touch targets.

## Interaction and motion

Motion is optional. Stillness is the default.

- Use movement only to orient, reveal, relate, confirm, or emphasize.
- Prefer opacity, small positional shifts, and one clear transition over layered effects.
- Keep navigation and basic reading available immediately.
- Never hijack native scroll, delay touch response, or make content depend on animation completion.
- A meaningful reveal should resolve quickly and remain stable.
- `prefers-reduced-motion: reduce` must receive the complete final composition with no hidden text or delayed state.
- Do not add 3D, particles, chromatic glow, perpetual loops, or cursor spectacle merely to signal creativity.

## Imagery and iconography

- The identity can work without imagery; do not add stock imagery to fill space.
- When showing work, prefer real interface captures, diagrams, tokens, or code-to-design evidence.
- Treat captures as proof, not decoration.
- Use simple outline icons only when a text label is insufficient.
- Do not mix icon families casually.
- The brand dot is a signature, not a bullet used everywhere.

## Voice

- Precise, assured, economical, and human.
- Explain the decision and its consequence; avoid performative jargon.
- Prefer “define, record, compare, translate, implement” to vague creative language.
- Never claim that one library, style, or process is universally correct.
- Do not criticize AI, templates, other creators, or users who prefer a simpler process.
- State licenses, paid limits, uncertainty, and assumptions plainly.
- Humor may be dry and brief; it must not weaken instructions.

## Core messages

Use these as meaning, not mandatory copy:

- Design belongs inside development.
- A developer can also be the designer.
- Identity is a system of decisions, not a coat of paint.
- Inspiration should produce principles, not copies.
- Documentation should preserve context without becoming bureaucracy.
- Validation should be proportional; the skill must never become an obstacle.

## Suggested first website structure

This is an implementation direction, not a requirement to add sections without content.

1. **Premise** — `disign.dev` and one sentence establishing design as part of development.
2. **Manifesto** — a concise explanation of minimalism, sophistication, and intentional construction.
3. **Method** — discover, define, translate, record.
4. **Skill** — installation and one explicit invocation example.
5. **Sources** — free-first reference and license discipline.
6. **Closing mark** — a quiet resolution using the primary icon, repository, and license.

The page should feel like one continuous argument, not six interchangeable landing-page blocks.

## Frontend mapping

### Tokens

Start with semantic custom properties for canvas, text, muted text, border, inverse, focus, type roles, spacing rhythm, content width, and motion duration. Components must consume roles rather than raw values.

### Required states

Cover only states the website actually uses:

- links: default, hover, focus-visible, visited when relevant;
- copy/install action: default, hover, focus-visible, copied, and failure;
- navigation: current and idle;
- source/license disclosure: collapsed and expanded only if disclosure is genuinely needed;
- loading and error states for any remote data, otherwise keep the site static.

### Technical posture

- Prefer semantic HTML, CSS, and the platform before adding dependencies.
- Keep the primary content server-rendered or statically available.
- Use selectable text; never rasterize essential typography.
- Reserve geometry for fonts and media to avoid layout shift.
- Keep third-party scripts, analytics, cookies, and embeds out unless explicitly approved.
- Use the existing `$disign-dev` skill as process guidance, not as a runtime dependency.

## Accessibility

- White on black must meet WCAG contrast requirements; muted text must be checked at its actual size.
- Provide a visible white focus treatment with enough offset from the active element.
- Keep semantic heading order and landmarks intact.
- All actions need accessible names independent of icons.
- Touch targets should be comfortable even when the visual treatment is only a text link.
- Never convey state through inversion or motion alone.
- Respect reduced motion, zoom/reflow, keyboard navigation, forced colors, and high contrast.

## Performance

- The identity must remain complete with JavaScript unavailable.
- Load Manrope efficiently and use a system fallback without hiding text.
- Prefer SVG for the two master symbols and optimized raster derivatives only where platforms require them.
- Avoid video, canvas, WebGL, blur, and large animation libraries unless a future approved concept truly requires them.
- Research ends when it answers the decision; no background crawling or open-ended agent loop is part of the experience.

## Open Design handoff

When generating or editing the website in Open Design:

1. Read this file before proposing a direction.
2. Use `brand/icon.svg` as the visible logo and `public/favicon.svg` as the browser favicon.
3. Do not derive a palette from a remote favicon service, cached preview, screenshot, or historical asset.
4. Preserve the exact lower-left dot geometry.
5. Keep the first direction black, white, typographic, and still by default.
6. Label additions beyond this document as proposals.
7. Produce a compact responsive equivalent and a complete reduced-motion state.

## Anti-patterns

- Orange or green accents inherited from old icons.
- A central floating orb or repeated dot motif with no meaning.
- Generic developer imagery: terminals, code rain, neon grids, or glowing cursors.
- Generic premium-SaaS composition: gradient headline, pill CTA, logo cloud, feature-card grid.
- Black surfaces differentiated by many nearly identical dark cards.
- Motion that delays the install command or hides the manifesto.
- Copying a gallery reference's exact layout, illustration, or signature animation.
- Turning the identity workflow into mandatory tests, recursive reviews, or background work.

## Asset inventory

| Asset | Purpose | Authority |
| --- | --- | --- |
| [`brand/icon.svg`](./brand/icon.svg) | Primary white logo with black lower-left dot | Master |
| [`brand/favicon.svg`](./brand/favicon.svg) | Black favicon with white lower-left dot | Master |
| [`public/icon.svg`](./public/icon.svg) | Website-ready primary logo | Derived from master |
| [`public/favicon.svg`](./public/favicon.svg) | Website-ready favicon | Derived from master |
| [`skills/disign-dev/assets/icon.svg`](./skills/disign-dev/assets/icon.svg) | Skill UI icon | Derived from master |
| [`skills/disign-dev/assets/favicon.svg`](./skills/disign-dev/assets/favicon.svg) | Small skill UI icon | Derived from master |

## Decisions

| Date | Decision | Status |
| --- | --- | --- |
| 2026-08-15 | Brand is generalist and aimed at developers who also design | confirmed |
| 2026-08-15 | Website canvas is pure black with an achromatic identity | confirmed |
| 2026-08-15 | Favicon is black with a white lower-left dot | confirmed |
| 2026-08-15 | Primary icon is white with a black lower-left dot | confirmed |
| 2026-08-15 | Dot diameter is 20% and remains fully inset | confirmed |
| 2026-08-15 | Minimalism and sophistication come from proportion and restraint | confirmed |
| 2026-08-15 | External inspiration is free-first and license-aware | confirmed |
| 2026-08-15 | The process explicitly forbids unbounded test and validation loops | confirmed |
| 2026-08-17 | First website movement uses the supplied monochrome camera photograph in a timed ScrollExpand, followed by a calm manifesto scene | confirmed for local prototype |
| 2026-08-17 | `Explorar` reverses the opening plane and expansion, handing the camera photograph into the central study card | confirmed for local prototype |
| 2026-08-17 | The first archive view keeps all six studies in one uninterrupted accordion row; Study 03 is its default state and every closed panel has equal width | confirmed for local prototype |
| 2026-08-17 | Every study is a manifesto chapter reached through a reversible card-to-cover transition | confirmed for local prototype |
| 2026-08-17 | `A ferramenta amplia.` reveals a slowly drifting, full-scene mountain landscape through the moving type | confirmed for development preview |
| 2026-08-17 | The chapter cover uses one measured image plane from accordion to dialog and back, with undistorted rect interpolation and decoded handoff | confirmed for production |
| 2026-08-17 | A 1200 × 630 editorial OG carries the manifesto typography and mountain image into link previews | confirmed for development preview |
| 2026-08-17 | The production build is published as the `disign-dev` Cloudflare Worker with Static Assets and the apex `disign.dev` as its Custom Domain | confirmed for production |

## Current website prototype

Status: live at `https://disign.dev` on Cloudflare Workers; the Pages previews remain available as development and recovery references.

- Narrative thesis: the tool can amplify a decision, but the creator's eye gives it direction.
- Opening beat: one second of stillness, then the supplied photograph expands from an editorial crop to full bleed.
- Peak: `Primeiro, o olhar.` appears only after the image owns the viewport.
- Transition: the completed image moves away as one plane, revealing the already composed manifesto beneath it.
- Resolution: `A ferramenta amplia.` reveals the mountain landscape as a slow spatial drift while `O olhar decide.` remains the high-contrast human counterpoint.
- Manifesto resolution: after a readable hold, the two statements gain space and settle to the left while the primary exploration action appears in the same confirming gesture.
- Exploration handoff: the departing photographic plane returns along the same path, then the original expansion runs in reverse until its frame coincides with the central archive card.
- Archive: six local photographs form one uninterrupted centered row. The active panel opens more decisively through greater expansion, internal drift, tilt, and a longer authored easing curve.
- Rest state: after the handoff and whenever the pointer leaves a study, Study 03 regains the expanded position through the same continuous easing. Every inactive panel uses equal flex weight.
- Card behavior: the public, MIT-licensed ReUI `c-card-8` informed the restrained image zoom, lower gradient, and metadata treatment; the implementation remains project-native JSX and CSS.
- Study dialog: every card is a manifesto chapter with a title, subtitle, and concise argument. The clipped frame and the larger image plane inside it are measured independently, then animated through isotropic rect and crop interpolation into the modal cover. Closing reverses the same crop seamlessly to the locked card without aspect distortion before restoring focus in the handoff frame.
- Responsive equivalent: the six studies remain on the same horizontal line at every width. On narrow screens the handoff first lands at the original photograph's exact width, then the row opens once more so all five neighboring studies gain a legible presence.
- Reduced-motion equivalent: the opening, return, and contraction are skipped, and the complete readable scene is available immediately.

### Prototype photography

The photographs in `assets/` are published on the production site at the owner's direction. Their optimized WebP derivatives live in `public/media/`; the Pexels identifiers and supplied author handles are recorded in `THIRD_PARTY_NOTICES.md`. The permanent authorship/provenance record for the original camera photograph should still be completed.
- Typographic contrast: `O olhar decide.` changes to the locally served Instrument Serif Italic, separating human judgment from the neutral tool statement without changing the achromatic system.
- Action status: `Explorar` is confirmed as the scene's action and uses a project-native square outline that fills white and inverts its text on hover, keyboard focus, and touch press; no Shadcnblocks code or dependency is used.
- Action handoff: `Explorar` runs the approved reverse plane and contraction into Study 03.
- Masked phrase: the mountain landscape is projected as a full-scene plane behind `A ferramenta amplia.`; as the phrase moves left, its glyphs reveal the corresponding region of that plane, which also drifts slowly when motion is allowed.
- Action caption: `Um manifesto sobre design útil` moves out of the opening overlay and becomes a quiet caption beneath `Explorar`.
- Social preview: `public/og-disign.jpg` is a 1200 × 630 continuation of the same black field, typographic contrast, and mountain plane; Open Graph and large-image card metadata are present in the document head.
- Return behavior: the unchanged `disign.dev` wordmark links to the canonical site root, causing a full navigation that restarts the opening.
- Compact expression: a wider initial crop protects the camera subject; type and layout are recomposed rather than proportionally reduced.
- Reduced-motion expression: no timed overlay or automatic transition; the photograph and both statements appear as a static editorial sequence.
- Failure expression: missing media falls back to an achromatic plane while the wordmark and message remain intact.
- Input rule: native page scrolling is never synthesized, blocked, or used as an animation clock for this opening.
- Source note: ScrollExpand is adapted from React Bits; upstream terms are recorded separately and are not relicensed by this repository's MIT license.
- Asset note: the camera photograph was supplied in the repository and published at the owner's direction; its permanent provenance record remains to be completed.

## Open questions

- None are required before creating the first website direction. Any new chromatic accent, alternate typeface, or major motion premise must be proposed and approved before becoming part of this canonical identity.
