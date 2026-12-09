---
name: Petcare — Joyful Claymorphic Bento Petcare
description: Sunlit Clinic Mint-Teal Light Mode (`#0F766E` / `#C84B1D` / `#F6FAF9`) paired with Midnight Slate-Navy Claymorphic Dark Mode (`#0D1321` / `#2563EB` / `#CC4B0B`), `Nunito` / `Be Vietnam Pro` typography, centered ChatBox studio, and synchronized dog/cat SVG companions.
colors:
  brand-teal: "#0F766E"
  brand-teal-hover: "#115E59"
  brand-teal-soft: "#E6F7F5"
  accent-collar: "#C84B1D"
  accent-collar-hover: "#A93D15"
  accent-collar-soft: "#FFF2EB"
  lilac-soft: "#EDF5F3"
  lilac-ink: "#0F766E"
  botanical-success: "#157347"
  clay-ground: "#F6FAF9"
  clay-card: "#FFFFFF"
  periwinkle-tray: "#EDF5F3"
  pine-indigo-ink: "#132A2E"
  slate-indigo-ink: "#3E5A5E"
  muted-indigo-ink: "#516B6F"
  dark-ground: "#0D1321"
  dark-card: "#151D30"
  dark-subtle: "#1C2740"
  dark-cobalt: "#2563EB"
  dark-cobalt-hover: "#1D4ED8"
  dark-cobalt-text: "#85BFFF"
  dark-tangerine: "#CC4B0B"
  dark-tangerine-hover: "#B23E06"
  dark-tangerine-text: "#FFA070"
  dark-ink: "#F1F5FF"
  dark-ink-secondary: "#BDCBE3"
  dark-ink-muted: "#93A4C6"
typography:
  display:
    fontFamily: 'Nunito, Be Vietnam Pro, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  headline:
    fontFamily: 'Nunito, Be Vietnam Pro, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  subhead:
    fontFamily: 'Nunito, Be Vietnam Pro, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "0em"
  title:
    fontFamily: 'Nunito, Be Vietnam Pro, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0em"
  body:
    fontFamily: 'Be Vietnam Pro, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: 'Be Vietnam Pro, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0.01em"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0em"
    fontFeature: "tnum"
rounded:
  tail: "6px"
  chip: "10px"
  slot: "12px"
  control: "14px"
  input: "16px"
  tray: "18px"
  tile: "20px"
  banner: "22px"
  dock: "26px"
  card: "28px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
  section: "32px"
components:
  button-primary:
    backgroundColor: "{colors.accent-collar}"
    textColor: "{colors.clay-card}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.accent-collar-hover}"
  button-secondary:
    backgroundColor: "{colors.brand-teal}"
    textColor: "{colors.clay-card}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.brand-teal-hover}"
  button-outline:
    backgroundColor: "{colors.clay-card}"
    textColor: "{colors.pine-indigo-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
    height: "40px"
  button-outline-hover:
    backgroundColor: "{colors.periwinkle-tray}"
  species-card:
    backgroundColor: "{colors.clay-card}"
    textColor: "{colors.pine-indigo-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.tile}"
    padding: "12px"
    height: "56px"
  species-card-active:
    backgroundColor: "{colors.brand-teal}"
    textColor: "{colors.clay-card}"
  weight-pill-active:
    backgroundColor: "{colors.accent-collar}"
    textColor: "{colors.clay-card}"
  input-field:
    backgroundColor: "{colors.clay-card}"
    textColor: "{colors.pine-indigo-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.input}"
    padding: "10px 16px"
  clay-card:
    backgroundColor: "{colors.clay-card}"
    textColor: "{colors.pine-indigo-ink}"
    rounded: "{rounded.card}"
    padding: "20px 24px"
  nav-dock:
    backgroundColor: "{colors.clay-card}"
    textColor: "{colors.pine-indigo-ink}"
    rounded: "{rounded.card}"
    padding: "10px 16px"
  nav-tab:
    backgroundColor: "{colors.periwinkle-tray}"
    textColor: "{colors.slate-indigo-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 20px"
    height: "40px"
  nav-tab-active:
    backgroundColor: "{colors.brand-teal}"
    textColor: "{colors.clay-card}"
  service-tile:
    backgroundColor: "{colors.clay-card}"
    textColor: "{colors.pine-indigo-ink}"
    rounded: "{rounded.tile}"
    padding: "16px"
  ledger-header:
    backgroundColor: "{colors.brand-teal}"
    textColor: "{colors.clay-card}"
    padding: "16px 20px"
---

# Design System: Petcare — Joyful Claymorphic Bento Petcare

<!-- impeccable:design-map -->
Name: Petcare — Joyful Claymorphic Bento Petcare
Colors: primary: brand-teal #0F766E; accent: accent-collar #C84B1D; lilac: lilac-soft #EDF5F3; neutral: clay-ground #F6FAF9; dark-ground: #0D1321
Fonts: Nunito (display, headline, subhead, title); Be Vietnam Pro (body, label); JetBrains Mono (mono)
Spacing: xs 4px, sm 8px, md 12px, lg 16px, xl 20px, 2xl 24px, section 32px
Radius: tail 6px, chip 10px, slot 12px, control 14px, input 16px, tray 18px, tile 20px, banner 22px, dock 26px, card 28px, pill 9999px
North Star: "Joyful Claymorphic Bento Petcare"
Full: .impeccable/design-full.md

## Overview

**Creative North Star: "Joyful Claymorphic Bento Petcare"**

Guided by `ui-ux-pro-max`, Petcare pairs playful **Claymorphism** (soft 3D surfaces with crisp top inner sheen and subtle depth shadows) and rounded Vietnamese typography across **Sunlit Clinic Mint-Teal** (Light Mode) and **Midnight Slate-Navy** (Dark Mode). Crisp Mint-Mist (`#F6FAF9`) & Midnight Slate-Navy (`#0D1321`) grounds, buoyant `.clay-card` shells (`#FFFFFF` / `#151D30`), Fresh Botanical Teal (`#0F766E` light) & Trust Cobalt (`#2563EB` dark) structural controls, and Terracotta / Tangerine-Orange (`#C84B1D` light / `#CC4B0B` dark) primary CTAs give pet owners a cheerful, trustworthy workspace.

**Key Characteristics:**
- Tactile pill-shaped clay buttons (`rounded-full`, `min-h-11`, `border-2`) with top sheen + bouncy press feedback (`active:translate-y-[1.5px] active:scale-[0.98]`).
- `.clay-card` outer shells (`rounded-[28px]`), `.clay-tile` borderless pastel cards (`rounded-[20px]`), and flat `.bg-surface-subtle` / `.clay-inset` recessed weight/timeline trays.
- Full Light & Dark WCAG 2.1 AA contrast (`>= 4.69:1` on light primary CTAs `#C84B1D`, `>= 4.59:1` on dark `#CC4B0B`, `>= 5.15:1` for muted inks on trays).
- Theme-aware dog and cat SVG companions (`PetcareBrandMark`, `DogCatWelcomeHero`, `PetSpeciesAvatar`, `StatusPuppy`, `LookupCompanionSvg`, `PassSuccessPawBadge`) preserving dark `--pet-ink` / `--pet-outline` across both themes so facial features remain crisp over pastel fur while adapting stage/bubble hues.

## Colors

### Primary
- **Botanical Teal Light / Trust Cobalt Dark (`--brand-teal`)** (`#0F766E` light, hover `#115E59` / `#2563EB` dark, hover `#1D4ED8`): Active floating-dock navigation pill, numbered step badges (`01–03`), ticket & confirmation modal headers, selected species cards, selected time slots, user chat bubbles (`--shadow-clay-blue`), and the **Boarding (24h)** corridor.
- **Terracotta / Tangerine-Orange (`--accent-collar`)** (`#C84B1D` light, hover `#A93D15` / `#CC4B0B` dark, hover `#B23E06`): Primary conversion CTAs (chat send, quick-book CTA, confirm booking button, lookup search CTA), active weight presets, `24px` clay range slider thumb, estimated total figure, and the **Spa** corridor.

### Secondary & Tertiary
- **Studio Header & Accent (`--lilac-soft` / `--lilac-soft-ink`)** (`#EDF5F3` / `#0F766E` light; `#231F44` / `#CAB0FF` dark): AI Consultation desk header wash and 4th suggestion tile.
- **Botanical Success (`#157347` light / `#157A4B` dark):** **Medical** corridor, doctor-quote pricing, valid phone checkmarks, `CONFIRMED` badges, free Spa gift banners, and completed timeline stations.
- **Warm Amber & Crimson Error:** Status indicators (`PENDING`, `CANCELLED`), validation alerts, and RAG badge highlights.

### Neutral
- **Mint-Mist Light / Midnight Slate-Navy Dark Ground** (`#F6FAF9` / `#0D1321`): Root canvas accented by soft ambient radial glows.
- **Clay Card (`#FFFFFF` / `#151D30`):** Elevated `.clay-card` frames and floating sticky navigation dock (`rounded-[28px]`).
- **Soft Mint Light / Slate-Navy Dark Tray (`#EDF5F3` / `#1C2740`, lifted `#202D49`):** Navigation track, flat pastel trays, lookup timeline container, and assistant table headers.
- **Ink Hierarchy:** `#132A2E` / `#3E5A5E` / `#516B6F` light; `#F1F5FF` / `#BDCBE3` / `#93A4C6` dark.

## Typography

- **Display / Headings:** `Nunito` (`600`, `700`, `800`) — rounded letterforms matching Claymorphism warmth with clear Vietnamese diacritics.
- **Body / UI Labels:** `Be Vietnam Pro` (`400`, `500`, `600`, `700`) — `12px` (`0.75rem`) strict minimum floor everywhere.
- **Mono / Tabular:** `JetBrains Mono` (`500`, `600`, `700`, `tabular-nums`) — VND amounts, kg presets, slots, dates, and `BK-` reservation codes.

## Layout

- Centered `max-w-7xl` workspace beneath a **Floating Claymorphic Navigation Dock** (`sticky top-3 z-40 rounded-[28px]`) with WAI-ARIA `tablist` / `tabpanel` keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`).
- **AI Consultation (`Tư Vấn AI`) — Centered Claymorphic ChatBox (`max-w-5xl`):** Full focus on the Consultation Desk pairing `DogCatWelcomeHero` and 2×2 borderless pastel `.clay-tile` prompts with a bottom quick-booking strip, `role="log"` streaming messages, and a chunky clay composer (no right-hand sidebar clutter).
- **Appointment Booking (`Đặt Lịch Hẹn`):** Two-column desktop layout (`1fr` + `380px` sticky `LivePriceSummaryCard`) with live interactive completion pills, focusable `role="alert"` error summary, and lazy-loaded `BookingConfirmationModal`.
- **Booking Lookup (`Tra Cứu`):** Centered `max-w-4xl` workspace with `.clay-card` search hero (`LookupCompanionSvg`), Clay Check-in Tickets, and fluid `grid-cols-3` station timeline.

## Elevation & Depth

- Multi-layered Claymorphic shadow tokens (`--shadow-clay-card`, `--shadow-clay-tile`, `--shadow-clay-pill`, `--shadow-clay-blue`, `--shadow-clay-soft`, `--shadow-clay-inset`, `--shadow-ledger`, `--shadow-modal`) pairing crisp top inner highlights with tinted outer shadows.

## Shapes

- **Pill Controls (`9999px`):** All primary/secondary/soft/outline buttons, nav tabs, weight presets, date chips, category/status badges, and copy icon buttons.
- **Clay Containers (`12px`–`28px`):** `28px` outer `.clay-card` containers & floating dock; `26px` modal shells; `22px` chat bubbles (`6px` tail corner); `20px` `.clay-tile` species/topic/service tiles; `18px` `.clay-inset` trays; `16px` rounded text inputs; `14px` slot tiles & accordions; `12px` subtle inner tags.

## Components

- **`Button` (`src/components/ui/Button.tsx`):** Claymorphic pill (`rounded-full border-2 min-h-10 sm:min-h-11`) variants (`default`, `secondary`, `soft`, `outline`, `ghost`, `icon`) with `focus-visible:ring-2` and `active:translate-y-[1.5px] active:scale-[0.98]`.
- **`PetIllustrations` (`src/components/pet/PetIllustrations.tsx`):** Synchronized theme-aware dog/cat SVG companions across header, Bento chat hero, species cards, status indicator, lookup, and confirmation modal.
- **`petcare-range` Slider:** `24px` clay tangerine circular thumb with white rim and visible `:focus-visible` ring.
- **`collapse-grid` Disclosures:** CSS Grid `0fr -> 1fr` transitions for RAG inspector, boarding discounts, and live ledger incentives without layout thrash.

## Do's and Don'ts

### Do:
- **Do** use borderless pastel `.clay-tile` and `.clay-inset` surfaces inside `.clay-card` parents to avoid heavy double-bordered nesting.
- **Do** keep all UI text at `12px` (`text-xs`) or larger with `tabular-nums` on every price, weight, slot, and `BK-` code.
- **Do** maintain full Light and Dark contrast parity (`>= 4.59:1` on primary CTAs) and keep `--pet-ink` / `--pet-outline` dark inside SVG companions so facial details stay crisp over pastel fur in both themes.
- **Do** preserve `MotionConfig reducedMotion="user"`, `.collapse-grid` transitions, focus-visible rings, and `#printable-ticket` print isolation.

### Don't:
- **Don't** drop below `12px` (`text-xs`) for Vietnamese captions, labels, or helper footnotes.
- **Don't** animate `height: 'auto'`, use `transition-all` on progress bars, or block chat requests with artificial delays.
- **Don't** invert pet facial lines (`--pet-ink`) to bright white in dark mode or fabricate clinic addresses, hotlines, or testimonials.
