# Active Context: AgriChain Rwanda — Smart Food Supply Chain MVP

## Current State

**Project Status**: ✅ MVP Complete — Smart Food Supply Chain Management System for Rwanda

The template has been fully transformed into a comprehensive agricultural supply chain platform called **AgriChain Rwanda**, featuring IoT monitoring, mobile money payments, and role-based dashboards.

## Recently Completed

- [x] Rwanda agriculture theme (green/yellow color scheme, Rwanda flag accents)
- [x] Landing page with hero, features, IoT preview, role cards, Rwanda districts
- [x] Auth: Phone-based login with SMS OTP + 3-step registration with role selection
- [x] Farmer Dashboard: product management, harvest tracking, warehouse temperature view
- [x] Warehouse Dashboard: inventory table, capacity bar, waste logging modal
- [x] IoT Monitor Page: live sensor gauges (temp/humidity/weight), charts, alert config
- [x] Seller Dashboard: stock management, traceability, reorder modal, revenue chart
- [x] Marketplace: product grid, filters, cart sidebar, MTN/Airtel MoMo checkout
- [x] Admin Panel: 5-tab panel (overview, users, products, waste, IoT alerts)
- [x] API Routes: /products, /orders, /iot/data, /dashboard/summary
- [x] Shared components: Navbar (role-aware), StatCard, ProductCard
- [x] TypeScript types for all entities
- [x] Mock data: Rwanda districts, crop types, warehouses, IoT readings

## Current Structure

| File/Directory | Purpose | Status |
|----------------|---------|--------|
| `src/app/page.tsx` | Landing page | ✅ Complete |
| `src/app/auth/login/page.tsx` | Phone OTP + email login | ✅ Complete |
| `src/app/auth/register/page.tsx` | 3-step role-based registration | ✅ Complete |
| `src/app/farmer/page.tsx` | Farmer dashboard | ✅ Complete |
| `src/app/warehouse/page.tsx` | Warehouse manager dashboard | ✅ Complete |
| `src/app/warehouse/iot/page.tsx` | Live IoT monitoring | ✅ Complete |
| `src/app/seller/page.tsx` | Seller/vendor dashboard | ✅ Complete |
| `src/app/marketplace/page.tsx` | Buyer marketplace + checkout | ✅ Complete |
| `src/app/admin/page.tsx` | Admin control panel | ✅ Complete |
| `src/app/api/products/route.ts` | Products API | ✅ Complete |
| `src/app/api/orders/route.ts` | Orders API | ✅ Complete |
| `src/app/api/iot/data/route.ts` | IoT data ingestion API | ✅ Complete |
| `src/app/api/dashboard/summary/route.ts` | Dashboard stats API | ✅ Complete |
| `src/components/layout/Navbar.tsx` | Role-aware navigation | ✅ Complete |
| `src/components/ui/StatCard.tsx` | Reusable stat card | ✅ Complete |
| `src/components/ui/ProductCard.tsx` | Product display card | ✅ Complete |
| `src/lib/types.ts` | TypeScript type definitions | ✅ Complete |
| `src/lib/mockData.ts` | Demo data for all entities | ✅ Complete |

## User Roles Implemented

| Role | Dashboard | Key Features |
|------|-----------|-------------|
| 👨‍🌾 Farmer | `/farmer` | Add harvests, view warehouse temps, track orders |
| 🏭 Warehouse | `/warehouse` | Inventory, IoT monitoring, waste logging |
| 🛒 Seller | `/seller` | Stock management, traceability, reorder |
| 👤 Buyer | `/marketplace` | Browse, cart, MTN/Airtel MoMo payment |
| 🛠️ Admin | `/admin` | Users, analytics, waste logs, IoT alerts |

## IoT Integration

- **Devices**: DHT22 (temp/humidity), HX711 load cell, ESP32/Raspberry Pi, SIM800L GSM
- **Protocol**: MQTT / HTTP REST API
- **Alerts**: SMS via GSM when temp > 15°C or humidity > 80%
- **Live simulation**: `useLiveData` hook simulates real-time sensor updates

## Payment Integration

- MTN Mobile Money Rwanda
- Airtel Money Rwanda
- Payment flow: Buyer → MoMo prompt → webhook → order marked paid

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET/POST | `/api/products` | List/create products |
| GET/POST | `/api/orders` | List/create orders |
| GET/POST | `/api/iot/data` | IoT readings |
| GET | `/api/dashboard/summary` | Dashboard stats |

## Session History

| Date | Changes |
|------|---------|
| Initial | Template created with base setup |
| 2024-02-22 | Full AgriChain Rwanda MVP built — all dashboards, IoT, marketplace, admin |
