# EcoCircle — From E-waste to a Responsible Future

EcoCircle is a digital e-waste management and recycling logistics platform that connects **households**, **collection partners**, **authorised recyclers**, and **platform administrators** through doorstep pickup scheduling, QR-based item traceability, community collection drives, and reward incentives.

> **Note:** This repository is a frontend-first implementation using simulated authentication and clearly marked demonstration data persisted in `localStorage`.

---

## Core Objectives

1. **Convenient Doorstep Disposal:** Multi-step e-waste pickup scheduling with category selection, approximate weights, and interactive map pinning.
2. **Verified Collector Matching:** Location-aware pickup requests, route maps, and step-by-step collection status updates.
3. **QR-Based E-Waste Passport:** Unique E-waste IDs and scannable QR codes tracking every batch across a 7-stage custody timeline.
4. **Community Collection Drives:** Neighbourhood pooling so multiple households can combine pickups into efficient collection runs.
5. **Reward Incentives (EcoPoints):** Customers earn EcoPoints only after verified collection and recycler intake confirmation, redeemable in a sample rewards marketplace.
6. **Recycler Intake & Processing:** B2B portal for confirming batch receipt, verifying intake weights, logging processing stages, and tracking material inventory.
7. **Central Operations Control:** Admin dashboard for user management, partner verification, pickup oversight, rewards configuration, and analytics.

---

## Four Role-Based Portals

| Role | Route | Key Capabilities |
| :--- | :--- | :--- |
| **Public Website & Auth** | `/`, `/signin` | Product overview, how it works, business partnerships, sample impact metrics, interactive demo role selector |
| **Household / Customer** | `/dashboard` | Overview, 5-step Schedule Pickup, My Pickups, 7-stage Track E-waste & QR Passport, Community Drives, EcoPoints Wallet, Collection History, Profile & Settings |
| **Collection Partner** | `/collector` | Overview, Available Requests (Accept/Reject), Assigned Pickups workflow, Interactive Route Map, QR Scanner with manual fallback, History, Earnings (Paid/Pending/Estimated) |
| **Recycler (B2B Demo)** | `/recycler` | Overview, Incoming Collections, Intake Weight Verification, QR Verification, Processing Records, Inventory, Recharts Reports, Subscription Plans |
| **Administrator** | `/admin` | Platform Overview, User Management, Collector & Recycler Verification, Pickup Filters, Community Drives, E-waste Tracking, Rewards Config, Payments, Analytics |

---

## Technology Stack

- **Framework:** React 19 + TypeScript + Vite 6
- **Styling:** Tailwind CSS v3 + custom design tokens (`#087A55`, `#064E3B`, `#F7F9F6`, `#17231E`)
- **Routing:** React Router DOM
- **Icons:** Lucide React
- **Charts:** Recharts
- **Maps:** Leaflet + OpenStreetMap
- **QR Codes:** `qrcode.react`

---

## Project Structure

```text
src/
├── components/
│   ├── layout/          # Logo, DashboardLayout (responsive sidebar + mobile drawer)
│   └── ui/              # Button, Card, Badge, Input, Dialog, DataTable, LeafletMap, QRCodeCard, Toast
├── context/
│   └── EcoCircleContext.tsx  # Shared cross-role state & localStorage persistence
├── data/
│   └── mockData.ts      # Indian-context demonstration data (Erode, Coimbatore, Tiruppur, Salem, Chennai)
├── lib/
│   └── utils.ts         # INR formatting, weight/date helpers, class merging
├── pages/
│   ├── LandingPage.tsx
│   ├── SignInPage.tsx
│   ├── household/       # Household portal pages
│   ├── collector/       # Collection partner portal pages
│   ├── recycler/        # Recycler B2B portal pages
│   └── admin/           # Platform admin portal pages
└── types/
    └── ecocircle.ts     # Strict TypeScript interfaces
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Typecheck and build for production
npm run build
```

### Testing End-to-End Workflows
1. Open the app and click **Sign In** (or use the **Demo Role Switcher** in any dashboard sidebar).
2. Create a pickup request in **Household → Schedule Pickup**.
3. Switch to **Collector → Available Requests**, accept the request, advance its status, and complete **QR Scanner** registration.
4. Switch to **Recycler → Incoming Collections** and confirm receipt with verified weight.
5. Switch back to **Household → EcoPoints Wallet** to see the credited points.
