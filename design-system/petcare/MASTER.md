# Design System Master File: Petcare

> **LOGIC:** *Joyful Claymorphic Bento Petcare* is driven by `ui-ux-pro-max` (**Claymorphism** tactile 3D surfaces + **Bento Box** 12-column modular layout + **Playful Trustworthy Veterinary** palette + **Nunito / Be Vietnam Pro** Vietnamese rounded typography).

---

**Project:** Petcare (*Phòng Khám & Spa Thú Cưng*)
**North Star:** Joyful Claymorphic Bento Petcare
**Platform:** Next.js 16 + React 19 + Tailwind CSS v4 (`lang="vi"`)

---

## 1. Color Palette (Light & Dark Mode — WCAG 2.1 AA Verified `>= 4.82:1`)

| Role | Light Hex | Dark Hex | CSS Variable | Usage |
|---|---|---|---|---|
| **Ground** | `#F2F5FC` | `#12101C` | `--surface-ground` | Sky-Frost Periwinkle / twilight ambient backdrop |
| **Card (Clay)** | `#FFFFFF` | `#1C192B` | `--surface-card` | `.clay-card` floating 3D outer containers |
| **Subtle Tray** | `#EAEFFA` | `#26223A` | `--surface-subtle` | Nav track, flat weight tray, timeline container |
| **Primary (Trust Cobalt)** | `#1D5FD6` *(hover `#174EB3`)* | `#2262D6` *(hover `#1A50B5`, ink `#7DB4FF`)* | `--brand-teal` | Floating nav active pill, step badges, ticket headers, user bubbles, Boarding corridor |
| **Accent CTA (Joyful Tangerine)** | `#C94607` *(hover `#AA3904`)* | `#C94607` *(hover `#AA3904`, ink `#FF9F6E`)* | `--accent-collar` | Primary CTAs, active weight tags, slider thumb, price total, Spa corridor |
| **Lilac Soft** | `#F3EEFF` *(ink `#6236B5`)* | `#292144` *(ink `#C8B6FF`)* | `--lilac-soft` / `--lilac-ink` | AI Consultation header gradient & soft highlight tags |
| **Success (Botanical)** | `#137347` | `#167A4B` | `--status-success` | Medical corridor, confirmed status, free gifts, valid phone checkmarks |
| **Ink Hierarchy** | `#1E1B2E` / `#4B4663` / `#5F5978` | `#F7F5FF` / `#C4BEDB` / `#9D96BA` | `--ink-primary` / `--ink-secondary` / `--ink-muted` | Headings, UI labels, captions |

---

## 2. Typography

- **Display / Headings (`--font-display-ui`):** `Nunito` (`600`, `700`, `800`, `vietnamese` + `latin`)
- **UI Body (`--font-sans-ui`):** `Be Vietnam Pro` (`400`, `500`, `600`, `700`, `vietnamese` + `latin`)
- **Numeric / Code (`--font-mono-ui`):** `JetBrains Mono` (`tabular-nums` for prices, slots, `BK-` codes)
- **Minimum Size Floor:** `12px` (`0.75rem` / `text-xs`). No UI copy below `12px`.

---

## 3. Claymorphism & Bento Architecture

- **Floating Navigation Dock:** Sticky (`top-3`) pill-docked bar (`rounded-[28px]`, `.clay-card bg-shell-bg/95 backdrop-blur-md`) with `tablist`/`tabpanel` keyboard navigation and `ThemeToggle` pill.
- **Tactile Clay Pills (`rounded-full`, `min-h-10 sm:min-h-11`):** Chunky `border-2`, top inner white highlight, colored clay outer shadow (`--shadow-clay-pill`, `--shadow-clay-blue`, `--shadow-clay-soft`), bouncy press (`active:translate-y-[1.5px] active:scale-[0.98]`).
- **Centered AI Consultation Studio (`Tư Vấn AI`):** Centered `max-w-5xl` Claymorphic Consultation Desk (`ChatBox`) with Lilac header, unboxed `DogCatWelcomeHero`, 2×2 borderless pastel `.clay-tile` topic prompts, compact quick-book strip, `role="log"` message stream, and clay composer.
- **Double-Border Avoidance:** Borderless pastel `.clay-tile` / `.clay-inset` blocks live inside `.clay-card` frames so surfaces stay airy without heavy nested borders.

---

## 4. Theme-Aware Dog & Cat SVG Companions (`src/components/pet/PetIllustrations.tsx`)

- **`PetcareBrandMark`:** Chunky orange clay squircle emblem + cobalt collar badge.
- **`DogCatWelcomeHero`:** Floating spa bubbles + glossy forehead highlight + happy Shiba & Calico kitty.
- **`PetSpeciesAvatar`:** Dog, cat, and bunny avatars inside species selection clay tiles.
- **`StatusPuppy`:** Theme-aware Shiba companion (`--pet-*` vars) inside `.clay-tile` status badge (`role="status" aria-live="polite"`).
- **`LookupCompanionSvg`:** Curious cat + magnifier inside `Tra Cứu` search card.
- **`PassSuccessPawBadge`:** Celebratory paw badge on QR confirmation modal header.

---

## 5. Quality & Accessibility Bar

- Preserve all `/api/chat/*` and `/api/v1/bookings/*` contracts, offline fallbacks, Zod validation, and `#printable-ticket` print styling.
- Preserve `MotionConfig reducedMotion="user"`, `.collapse-grid` disclosures, `focus-visible` outlines, and WAI-ARIA dialog focus trap (`BookingConfirmationModal`).
- Zero fabricated physical addresses, phone hotlines, vet names, or fake reviews (`PRODUCT.md`).
