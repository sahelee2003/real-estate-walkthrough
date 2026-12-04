---
name: architectural-walkthrough
description: Design system, typography pairing, 3D automatic assembly choreography, scroll-driven room walkthrough, and editorial layout guidelines for Residence 04 in Next.js.
---

# Architectural Property Walkthrough — Design & Engineering Skill

## 1. Visual Identity & Strict Anti-Slop Rules
This project pairs a photorealistic interactive 3D walkthrough with calm, architectural studio editorial bands (inspired by understated architectural showcases).
- **STRICTLY FORBIDDEN:**
  - Do NOT use pill-shaped capsule buttons or floating glassmorphism dock bars.
  - Do NOT use gradients, drop-shadow glows, neon accents, or dark-mode cyber aesthetics.
  - Do NOT use bouncy, springy, or playful hover animations (no `scale-105` card jumps).
  - Do NOT pull external Framer URLs; always use verified local assets in `public/images/` or procedural `<canvas>` PBR textures.
- **REQUIRED AESTHETIC:**
  - Flat, matte, tactile surfaces with `1px` hairline borders (`#D8D1C7` / `#DCD6CE`) and generous vertical whitespace (`py-24 md:py-32`).
  - Sharp corners (`rounded-none`) on editorial cards, comparison sliders, FAQ accordions, buttons, and tooltips.

## 2. Color Palette (Exact Tokens)
Configure in `src/app/globals.css`:
- **Primary Canvas Background:** `#F3EFEA` (Warm Ivory / Alabaster Paper)
- **Secondary Surface / Panels:** `#EAE4DC` (Soft Warm Stone)
- **Primary Ink / Headings / CTAs:** `#181818` (Deep Charcoal) / `#2E2823` (Deep Walnut Accent)
- **Secondary Body / Muted Metadata:** `#5C5852` (Muted Slate)
- **Hairline Dividers & Grid Lines:** `#D8D1C7` (Travertine Border)

## 3. Typography (Strict Pairing)
Load both fonts via `next/font/google` in `src/app/layout.tsx` and bind CSS variables in `src/app/globals.css`:
- **`--font-heading` (`Cormorant Garamond`):** Weights `400`, `500`, `600` (normal + `italic`). Applied strictly to all `h1`–`h6`, display titles (`MONOLITH`), editorial section headlines, and room titles with tight line-height (`1.1`–`1.2`).
- **`--font-body` (`Open Sans`):** Weights `400`, `500`, `600`. Applied to all `<p>`, body copy, navigation links, labels, buttons, FAQ answers, and 3D HUD controls with comfortable line-height (`1.6`–`1.7`).

## 4. Two-Phase 3D Hero & Scroll Architecture
1. **Single-Run Automatic Assembly (~4.2s):** Plays once directly on initial mount with no loading splash screen, accompanied by only a subtle `SKIP →` button.
2. **Behind-Model Single-Line Hero (`MONOLITH`):** `Cormorant Garamond` headline layered at `z-0` inside a Tailwind `container` behind the transparent WebGL `<Canvas>` (`z-10`), tucked subtly behind the roofline at start (`WAYPOINTS[0]`) and fading out when scrolling into interior spaces.
3. **800vh Pinned 7-Space Walkthrough + Exterior Return:**
   - `0.0 → 6.0`: Tours all 7 spaces (`01 Exterior` → `07 Rear Rock Garden`), synced 1-by-1 with the circular icon rail (`RoomNodeNav`).
   - `6.0 → 7.0`: Orbits along a wide exterior arc back to the Front Hero exterior before smoothly scrolling down into the editorial sections below.

## 5. Editorial Website Sections (`WebsiteSections.tsx`)
Structured below the 800vh 3D walkthrough track in calm, breathable horizontal bands:
1. Hero editorial statement + primary CTAs & residence metrics.
2. Shell-to-Staged interactive before/after comparison using local assets.
3. Core Spaces showcase + clickable 7-space interactive 3D directory.
4. Numbered Pillars (`01 / ...`, `02 / ...`, `03 / ...`).
5. 3-Step Walkthrough & Acquisition Process.
6. Hairline FAQ accordion.
7. Calm closing CTA + Private Viewing form & minimal studio footer.
