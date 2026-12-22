# FairShare Landing Page

Marketing, hardware showcase, and interactive mobile/telemetry simulation website for **FairShare** (`https://fairshare.ng`).

## Features

- **Hardware Showcase & Official Datasheets**: Dedicated showcase, interactive 3D-tilt/multi-angle inspection, side-by-side comparison, and inline preview/download of the official 8-page PDF specification sheets for both offered meters:
  - **FairShare EM114070** — Single-Phase 4G LTE Cat 4 DIN-Rail Smart Energy Meter (`5(100)A`, IEC Class 1, AES-128)
  - **FairShare EM114084-01** — Single-Phase WiFi DIN-Rail Smart Energy Meter (`0.25–5(60)A`, ultra-slim 36mm, Modbus-TCP)
- **Interactive FairShare Mobile App & Telemetry Simulator**: Live interactive preview modeled directly on the production `mobile/` application—supporting Tenant view (`Resident`, `Common Area`, `Financing`, `Usage`), read-only Landlord oversight (`Building`, `My Unit`, `Payouts`), and live BR-2/BR-4 Guaranteed Quote & Paystack at-source split simulation.
- **Complete Multi-Page Structure**:
  - `/` — Homepage (Hero, Problem/Why FairShare, Hardware Chapters, Live Mobile Simulator, Stakeholder Solutions, Downstream Topology)
  - `/products`, `/products/em114070`, `/products/em114084-01` — Filterable catalogue, comparison matrix, expandable PDF drawers, full technical parameters
  - `/solutions/landlords`, `/solutions/tenants`, `/solutions/installers`, `/solutions/financing` — `/solutions` redirects to the landlord page
  - `/how-it-works` — Downstream topology, office pre-provisioning vs. field QR commissioning, BR-2 recharge deduction order
  - `/about` — Mission, principles, and governance safeguards
  - `/faq` — Searchable 6-category knowledge base
  - `/contact` — Lagos property deployment survey form & WhatsApp handoff

## Local Development

```powershell
Set-Location .\landing-page
npm install
npm run dev
```

Default dev server runs at `http://localhost:5175`.

## Production Build

```powershell
Set-Location .\landing-page
npm run build
```

The production build generates route-specific SEO metadata and static HTML entry points for the canonical pages, plus the sitemap, in `dist/`. Deploy the complete `dist/` directory so direct visits to nested routes resolve correctly.
