---
name: architectural-walkthrough
description: Design system, 3D automatic assembly choreography, scroll-driven room walkthrough, and circular icon navigation guidelines for a minimalist architectural property showcase in Next.js.
---

# Architectural Property Walkthrough — Design & Engineering Skill

## 1. Visual Identity & Strict Anti-Slop Rules
This project replicates high-end architectural studio editorial design (inspired by Atelier Form).
- **STRICTLY FORBIDDEN:**
  - Do NOT use pill-shaped capsule buttons or floating glassmorphism dock bars.
  - Do NOT use gradients, drop-shadow glows, neon accents, or dark-mode cyber aesthetics.
  - Do NOT use bouncy, springy, or playful hover animations (no `scale-105` card jumps or color flashes).
  - Do NOT use generic SaaS grids or badge tags.
- **REQUIRED AESTHETIC:**
  - Flat, matte, tactile surfaces with hairline `1px` borders (`#D8D1C7` / `#DCD6CE`).
  - Sharp corners (`rounded-none` or max `2px` radius) on cards, tooltips, and badges.
  - Minimalist top navigation bar with uppercase studio wordmark on the left and clean text links on the right (`underline-offset-4` hairline hover only).

## 2. Color Palette (Exact Tokens)
Configure these in `tailwind.config.ts` and `globals.css`:
- **Primary Canvas Background:** `#F3EFEA` (Warm Alabaster / Architectural Paper)
- **Secondary Surface / Panels:** `#EAE4DC` (Soft Limestone)
- **Primary Ink / Headings / CTAs:** `#181818` (Deep Charcoal)
- **Secondary Body / Muted Metadata:** `#5C5852` (Warm Slate Grey)
- **Hairline Dividers & Grid Lines:** `#D8D1C7` (Travertine Border)
- **3D Material Accents:**
  - Exposed Concrete: `#C5C0B8`
  - Warm Cedar Timber Louvers: `#9A6847`
  - Architectural Glass: `#DCE3E6` (low opacity, crisp specular reflection)
  - Daylight / Sunlit Interior Warmth: `#FFF3E0` (Directional warm sunlight)
  - Basalt Gravel & Rockery: `#222426`
  - Architectural Lawn Turf: `#4E6537`
  - Limestone Edging: `#DCD5CB`

## 3. Typography (`DM Sans` Only)
- Load `DM_Sans` via `next/font/google` (`weights: ['300', '400', '500', '700']`) and bind to `--font-dm-sans`.
- **Hero / Stage Headlines during Assembly:** Uppercase, `font-bold`, tight tracking (`tracking-[-0.03em]`), size `clamp(2.75rem, 6.5vw, 5.5rem)`, color `#181818`.
- **Top Header Room Title during Scroll:** Uppercase, `font-medium`, tracking `0.12em`, size `13px` to `15px`, color `#181818` with subtle subline (`11px` in `#5C5852`).
- **Navigation & Tooltip Labels:** `11px`, `font-medium`, tracking `0.08em`, sharp zero-radius hairline bordered flyouts.
- **Architectural Specs / Dimensions:** `10px`–`12px`, tabular numbers (`tabular-nums`), color `#5C5852`.

## 4. Two-Phase Experience Architecture

### Phase A: Automatic Structural Assembly on Initial Page Load
On initial site load, the complete architectural assembly plays automatically using a smooth `GSAP` timeline (~4.5s total) without requiring user scroll:
1. **0.0s – 0.9s: 2D Blueprint Plan** (`DRAWN TO BECOME REAL.`): Precision orthographic lines appear on `#F3EFEA`.
2. **0.9s – 1.9s: Structural Concrete Frame** (`FORM TAKES SHAPE.`): Plinth, monolithic columns, floor slabs, and stairs rise.
3. **1.9s – 2.9s: Thermal Envelope & Glass** (`FORM MEETS MATERIAL.`): Cedar louvers, bronze frames, and curtain glass slide into place.
4. **2.9s – 3.8s: Furnished Interior Program** (`SPACE WITHIN FORM.`): Double-height living room, kitchen island, and master suite assemble.
5. **3.8s – 4.5s: Landscape & Finished Residence** (`FROM LINE TO LIFE.`): Reflecting pool, basalt gravel rockery, lawn turf, boulders, agaves, and sculpted trees emerge.
- Include a subtle hairline `SKIP` button (`[SKIP →]`) so users can instantly advance to the completed villa.
- When assembly finishes, scroll is automatically unlocked for the continuous walkthrough.

### Phase B: Scroll-Driven Room-by-Room & Garden Walkthrough
Vertical page scroll (`Lenis` smooth scroll + `GSAP ScrollTrigger`) directly drives the 3D camera along a curated spatial walkthrough path through 7 consecutive spaces:
1. `01 / EXTERIOR & FRONT GARDEN` — Full site, reflecting pool, basalt rockery, and entrance facade. (Cutaway: CLOSED)
2. `02 / LIVING PAVILION` — Eye-level interior framing the linen sectional, coffee table, and hearth. (Cutaway: OPEN)
3. `03 / KITCHEN & DINING` — Ground floor entertaining space centered on the 3.8m quartz island. (Cutaway: OPEN)
4. `04 / STAIRCASE GALLERY` — Double-height transition framing the floating oak treads and black steel stringers. (Cutaway: OPEN)
5. `05 / MASTER SUITE` — Upper floor retreat with Japanese platform bed, acoustic slatting, and terrace. (Cutaway: OPEN)
6. `06 / UPPER STUDY` — Upper east reading salon with oak shelving, modernist lounge chair, and art. (Cutaway: OPEN)
7. `07 / REAR ROCK GARDEN` — Full-width backyard garden with basalt gravel, lawn insets, stepping stones, cypresses, and boulders. (Cutaway: CLOSED)
- **Automatic Section Cutaway:** The front facade wall retracts cleanly when entering interior spaces (`02` through `06`) and closes when viewing exterior gardens (`01` and `07`), with a manual `CUTAWAY: OPEN/CLOSED` toggle always available.
- **Minimal Room Header:** The top of the viewport displays the active space name (e.g., `02 / LIVING PAVILION`) without blocking the 3D scene.

## 5. Right-Side Vertical Circular Icon Navigation Rail
- A vertical column of `36px` circular icon buttons (`rounded-full`, `1px solid #D8D1C7`, `#F3EFEA` background, thin `1.5px` stroke icons from `lucide-react`) connected by a continuous vertical `1px` track line:
  - `01 EXTERIOR`: `Compass`
  - `02 LIVING`: `Sofa`
  - `03 KITCHEN`: `Utensils`
  - `04 STAIRCASE`: `Layers`
  - `05 SUITE`: `BedDouble`
  - `06 STUDY`: `BookOpen`
  - `07 REAR GARDEN`: `Trees`
- **Active State:** `#181818` solid background with `#F3EFEA` icon.
- **Hover Tooltip:** Sharp-cornered (`rounded-none`), hairline-bordered (`1px solid #D8D1C7`), alabaster surface (`#F3EFEA`) flyout to the left showing room index, name, dimensions, and subtitle. Zero drop-shadow glow, zero gradients, zero bounce.
- **Synchronized Navigation:** Clicking any circle triggers smooth scrolling (`lenis.scrollTo`) to that exact space's scroll progress point.
