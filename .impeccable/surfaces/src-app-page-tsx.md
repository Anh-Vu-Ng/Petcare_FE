---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

# Surface Brief: Petcare Care Workspace (`src/app/page.tsx`)

- **Scope:** Primary web workspace covering AI Consultation (*Tư Vấn AI*), Appointment Booking (*Đặt Lịch Hẹn*), Booking Lookup (*Tra Cứu*), QR Confirmation Pass, and Error state.
- **Visitor Mode:** Operate (code-led)
- **Audience & Job:** Vietnamese pet owners asking care/pricing questions, booking Spa/Vet/Boarding slots with transparent weight-tiered pricing, and checking existing `BK-` passes.
- **Constraints:** Preserve all `/api/chat/*` and `/api/v1/bookings/*` contracts, offline fallbacks, Zod validation, `#printable-ticket` print support, Vietnamese copy, and zero fabricated clinic addresses/testimonials. Keep RAG debug metadata tucked behind an optional toggle. Strict `ui-ux-pro-max` Claymorphism + Bento Box Modular Grid with theme-aware dog/cat SVG companions.

## Direction contract

THESIS: Petcare is a cheerful, tactile Vietnamese pet-care workspace (*Joyful Claymorphic Bento Petcare*) pairing **Sunlit Clinic Mint-Teal** in Light Mode (`#0F766E` / `#C84B1D` / `#F6FAF9`) with **Midnight Slate-Navy Claymorphism** in Dark Mode (`#0D1321` / `#2563EB` / `#CC4B0B`), centered AI Consultation Studio, sticky pill navigation dock, and synchronized theme-aware dog/cat SVG companions across consultation, booking, and lookup.

OWN-WORLD: Mint-Mist light ground (`#F6FAF9`), buoyant `.clay-card` frames (`#FFFFFF`, `rounded-[28px]`), soft mint trays (`#EDF5F3`), Botanical Teal primary (`#0F766E`), Terracotta-Orange CTAs (`#C84B1D`), deep clinic teal ink (`#132A2E`), Midnight Slate-Navy dark-mode parity (`#0D1321` / `#151D30` / `#2563EB` / `#CC4B0B`), `Nunito` rounded headings + `Be Vietnam Pro` UI body + `JetBrains Mono` tabular ledgers, chunky clay `rounded-full` buttons, and synchronized dog/cat SVG companions.

STORY: Pet owners arrive at a buoyant floating navigation dock, converse seamlessly inside a focused Claymorphic consultation studio featuring the Shiba & Calico hero and 2×2 pastel topic tiles, transition smoothly into weight-tiered booking with clay species cards and live pricing, and manage or print crisp QR check-in tickets.

FIRST VIEWPORT: Sticky floating Claymorphic Navigation Dock (`top-3`, `rounded-[28px]`) with chunky clay emblem, 3-tab WAI-ARIA navigation (`Tư Vấn AI`, `Đặt Lịch Hẹn`, `Tra Cứu`), and theme toggle pill; directly below, the centered `max-w-5xl` Lilac-headed `Bàn Tư Vấn Petcare` card with 2×2 pastel topic tiles, compact quick-book strip, and clay composer.

FORM: Joyful Claymorphic Bento Petcare (`ui-ux-pro-max` Claymorphism + Bento Box Layout + Playful Trustworthy Veterinary palette + Nunito & Be Vietnam Pro Vietnamese typography), seed:claymorphic-bento-v2.

FINISH: verified via `npx eslint src/`, `npm run build`, `impeccable detect` (source & live viewports `1280x800`, `390x844`), and live screenshot visual inspection.
