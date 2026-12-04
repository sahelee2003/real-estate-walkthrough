<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Architectural Design System & Typography Rules

Preserve this calm, editorial architectural design system across all future UI and 3D scene edits:

### 1. Strict Typography Pairing
- **Headings (`h1`–`h6`, display titles, section headlines):** **Cormorant Garamond** (`weights: 400, 500, 600`, normal + `italic`) via `next/font/google`, bound to `--font-heading`, with tight editorial line-height (`1.1`–`1.2`).
- **Body & UI (`p`, body copy, navigation links, labels, buttons, controls):** **Open Sans** (`weights: 400, 500, 600`) via `next/font/google`, bound to `--font-body`, with comfortable reading line-height (`1.6`–`1.7`).
- Always consume `--font-heading` and `--font-body` defined in `src/app/globals.css` rather than introducing extra font families.

### 2. Visual & Editorial Aesthetic
- **Color Palette:** Warm alabaster/ivory canvas (`#F3EFEA`), soft warm stone surface (`#EAE4DC`), deep walnut/charcoal ink (`#181818` / `#2E2823`), muted slate metadata (`#5C5852`), and subtle `1px` hairline borders (`#D8D1C7`).
- **Anti-Slop Constraints:** Avoid pill-shaped docks, heavy drop shadows, neon glows, gradients, or bouncy scale animations. Keep geometry sharp (`rounded-none`, except circular `RoomNodeNav` waypoint nodes), tactile, and generously spaced.
- **3D Stage Separation:** Keep the 3D canvas (`ArchitecturalStage`), single-line behind-model hero title (`MONOLITH`), right-rail icon navigation (`RoomNodeNav`), and solar switcher (`ColorPatchesBar`) unobstructed. Place editorial bands (`WebsiteSections`) cleanly below the 800vh scroll walkthrough track.
- **Assets:** Reference local assets under `public/images/` or procedural textures; never embed external Framer or third-party hotlinks.

