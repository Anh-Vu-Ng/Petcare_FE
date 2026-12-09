# Petcare — Full Design System Specification (Joyful Claymorphic Bento Petcare)

Derived from `ui-ux-pro-max` (**Claymorphism** + **Bento Box Modular Grid** + **Playful Trustworthy Veterinary** palette + **Nunito / Be Vietnam Pro** Vietnamese typography) fused with `DESIGN.md` Operate-mode structure.

## 1. Visual Identity & Claymorphism Tokens

- **Light Ground (`--surface-ground`):** `#F6FAF9` (Mint-Mist) accented by subtle mint/peach ambient radial washes (`body::before`).
- **Dark Ground (`--surface-ground`):** `#0D1321` (Midnight Slate-Navy) accented by soft cobalt/tangerine ambient radial washes (`body::before`).
- **Card Surface (`.clay-card`):** `#FFFFFF` (Light) / `#151D30` (Dark), `rounded-[28px]`, top inner sheen + subtle outer shadow (`--shadow-clay-card`).
- **Tile Surface (`.clay-tile`):** `rounded-[20px]` borderless pastel or neutral surface with `--shadow-clay-tile` so child cards inside `.clay-card` avoid double-border clutter.
- **Subtle Tray (`--surface-subtle`):** `#EDF5F3` (Light) / `#1C2740` (Dark, lifted `#202D49`), used cleanly without heavy borders inside `.clay-card` panels for weight trays and lookup progress tracks.
- **Primary (`--brand-teal`):** Botanical Teal `#0F766E` (hover `#115E59`) Light; Trust Cobalt `#2563EB` (hover `#1D4ED8`, ink `#85BFFF`) Dark.
- **Accent CTA (`--accent-collar`):** Terracotta-Orange `#C84B1D` (hover `#A93D15`) Light; Tangerine-Coral `#CC4B0B` (hover `#B23E06`, ink `#FFA070`) Dark.
- **Studio Header & 4th Accent (`--lilac-soft` / `--lilac-soft-ink`):** Airy Mint `#EDF5F3` / `#0F766E` Light; Twilight Lilac `#231F44` / `#CAB0FF` Dark.
- **Success (`--state-success`):** `#157347` Light / `#157A4B` (ink `#5FE3A6`) Dark.
- **Pet Companions (`--pet-ink`, `--pet-outline`, `--pet-stage-*`):** Facial features (`--pet-ink: #132A2E` light / `#1E1B2E` dark) and outlines (`--pet-outline`) stay dark over pastel fur across Light & Dark themes while stage cushions (`#E1EFEA`/`#1B2742`), domes (`#E6F7F5`/`#213257`), and floating bubbles adapt to theme polarity.

## 2. Floating Dock & Centered AI Consultation Studio

- `src/app/page.tsx` renders the Floating Navigation Dock (`sticky top-3 rounded-[28px] clay-card bg-shell-bg/95 backdrop-blur-md`) housing `PetcareBrandMark`, 3 WAI-ARIA `tablist` pills, and `ThemeToggle` pill.
- Consultation tab centers a clean single-card `max-w-5xl` AI Desk (`ChatBox`) with Lilac gradient banner, `DogCatWelcomeHero`, 2×2 pastel `.clay-tile` topic prompts, quick-book strip, `role="log"` streaming feed (`MessageBubble`, `StatusPuppy`), and pill composer (`MessageInput`).

## 3. Booking Flow & Clay Check-In Lookup

- `BookingContainer`: Live step completion clay pills (`isStep1Done`, `isStep2Done`, `isStep3Done`), focusable `role="alert"` error banner, and dynamic `BookingConfirmationModal`.
- `CustomerPetInfoCard`: 3 pastel clay species cards (`Cún Cưng`, `Mèo Cưng`, `Thú Nhỏ`), `.clay-inset` weight tray with `24px` `.petcare-range` slider + orange preset pills.
- `ServiceSelectorGrid`: Corridor pastel `.clay-tile` service cards, `w-10 h-10` clay `−`/`+` duration steppers, `.collapse-grid` discount drawer.
- `DateTimeSlotPicker`: Squishy quick-date pills + `rounded-[14px]` shift slot cells.
- `LivePriceSummaryCard`: Trust Cobalt clay header, `.clay-inset` snapshot, `.collapse-grid` promotions, `min-h-12` Tangerine confirm CTA.
- `BookingLookupTab`: `.clay-card` search hero (`LookupCompanionSvg`), Clay Check-in Tickets with copyable `BK-` codes and fluid 3-station timeline.

## 4. Verification Gates

- `npx eslint src/` — 0 errors, 0 warnings.
- `npm run build` — clean production build.
- `impeccable detect --json .` and live `1280×800` / `390×844` DOM + visual inspection.
