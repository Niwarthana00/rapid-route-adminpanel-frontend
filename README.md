# Rapid Route Enterprise Transit Admin Dashboard

A production-ready Enterprise Transit Management Web Application built with **React 18**, **TypeScript**, **Tailwind CSS**, and **Vite**.

Designed with clean, razor-sharp Enterprise Flat UI principles: crisp 1px borders, solid colors, responsive collapsible layout, and zero gradients.

---

## 🚀 Tech Stack

- **Framework**: React 18 + Vite (TypeScript)
- **Styling**: Tailwind CSS (Flat enterprise design system, dark mode support)
- **Icons**: Lucide React (`lucide-react`)
- **Routing**: React Router v6 (`react-router-dom`)
- **API Client**: Axios (`axios`) with automatic JWT interceptors & mock fallback
- **Maps & Charts**: Leaflet (`react-leaflet`) & Recharts (`recharts`)
- **Animations**: Framer Motion (`framer-motion`)

---

## 📂 Project Architecture

```text
src/
├── components/          # Reusable UI components
│   ├── layout/          # AppLayout, Sidebar, Header, CommandPalette, navItems
│   ├── common/          # Button, Modal, Table, Badge, SearchInput, StatCard, Panel, Tabs, Field
│   ├── dashboard/       # LiveFleetMap
│   ├── drivers/         # DriverFormModal, DocumentReviewModal
│   ├── fleet/           # ComplianceMatrix, ServiceLogModal, AssignmentModal
│   ├── routes/          # RouteFormModal, HaltFormModal, HaltSequenceInspector
│   ├── schedules/       # ScheduleFormModal, DelayReasonModal, HaltLogInspector
│   ├── bookings/        # SeatMap, BookingModals
│   ├── finance/         # FareRuleModal, RevenueAnalytics
│   └── system/          # AuditDiffModal, BroadcastModal
├── pages/               # 8 Core Dashboard Pages
│   ├── DashboardPage.tsx       # Live Operations & Fleet KPIs
│   ├── DriversPage.tsx         # Driver Management & Document Verification
│   ├── FleetPage.tsx           # Vehicle Master & Maintenance Logs
│   ├── RoutesPage.tsx          # Routes & Geographic Halts Management
│   ├── SchedulesPage.tsx       # Timetable Dispatcher & Live Trips
│   ├── BookingsPage.tsx        # Bookings, Seat Maps & Passenger Loyalty
│   ├── FinancePage.tsx         # Fare Rules, Payments & Revenue Reports
│   └── SystemPage.tsx          # Audit Logs & Notification Broadcasts
├── services/            # Axios API client & Endpoint modules
│   └── api.ts                  # Typed Axios endpoints + PostgreSQL Express backend integration
├── types/               # TypeScript models & enums matching PostgreSQL schema
│   ├── core.ts                 # Drivers, Vehicles, Maintenance, Halts, Routes
│   ├── biz.ts                  # Schedules, Trips, Bookings, Passengers
│   ├── fin.ts                  # Fare Rules, Payments, Revenue analytics
│   ├── system.ts               # Audit Logs, Notifications, Users
│   └── index.ts                # Central barrel export
├── data/                # Seed data & telemetry feeds
├── utils/               # Formatting (LKR currency, dates, numbers), motion, status styling
├── contexts/            # ThemeContext (Light / Dark mode)
├── App.tsx              # App Router setup
└── main.tsx             # Application Entry point
```

---

## 🔌 API Integration

The API client is located in `src/services/api.ts` and configured to connect to:
```text
http://localhost:5000/api/v1
```

You can configure the base URL via `.env`:
```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

> **Note**: If the backend is offline during local UI development or testing, the API service automatically falls back to rich mock data to provide an interactive experience.

---

## 🛠️ Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```
