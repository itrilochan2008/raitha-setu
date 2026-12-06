# Raitha Setu · ರೈತ ಸೇತು

A mobile-first platform that connects farmers with tractor, JCB, harvesting
machine owners, farm labour and livestock/seed sellers in **Mandya,
Ramanagara and Bengaluru Rural**. English first, with a full Kannada switch.

## What is inside

- **Opening** — a 3 second cinematic zoom into the rear wheel of a real
  tractor (`public/images/intro-tractor.jpg`), then login.
- **Login / signup** — name, mobile, optional email and a password the user
  creates; choose customer or operator. The **Owner** tab unlocks only for
  `itrilochan2008@gmail.com` / `8867565063`. Customers never see the operator
  or owner tabs.
- **Services** — tractor (rotavator, paddy cutting, harvesting, trailer, seed
  drill, tiller), JCB, labour (general, coconut and arecanut climbers, paddy
  cutters, weeding and transplanting groups), harvesters and other machines
  (drone, coconut picker, sprayer…). Every service has an hourly/acre/day
  price, 7:00–17:00 slots, a field map pin and GPS, and both instant and
  scheduled booking.
- **Dispatch** — instant bookings create a request that nearby operators can
  accept or decline; scheduled bookings appear in each operator's nearby work
  list. Jobs are limited by distance and service category.
- **OTP job flow** — customer receives a start OTP only after acceptance, the
  operator verifies it on arrival, then a completion OTP closes the job.
  Operator completed jobs and earnings come only from real completed orders.
- **Operator workspace** — online/offline switch, incoming instant request,
  nearby scheduled work, arrivals, OTP entry, job history and an 8% platform
  fee.
- **Owner console** — orders placed, operators online, registered operators,
  commission, live order list, editable prices for every service, live
  livestock/seed stock and trade order status.
- **Agri trade** — distinct photos per animal and seed/sapling, today's market
  price, live stock, quantity ordering, delivery address and order history.
- **Profile** — photo upload, editable details, language, offline queue and
  sync status, WhatsApp community link and logout.
- **Map** — Leaflet with OpenStreetMap tiles (no API key), district centres and
  GPS positioning.
- **Mobile shell** — bottom bar with 3D icons, a 2 second themed transition for
  each tab, tractor-wheel loading, and a floating WhatsApp community button.
- **Offline** — every action is written to `localStorage` first; while offline
  it also queues for sync and flushes automatically when the connection
  returns.

## Run it

```sh
bun install
bun run dev        # Vite + the Worker in workerd
bun run build      # dist/client + dist/product_analytics/index.js
bun run typecheck
```

## Where things live

- `src/lib/data.ts` — services, prices, packages, districts, partners,
  livestock/seeds and helpers.
- `src/lib/i18n.tsx` — English/Kannada strings and owner identifiers.
- `src/lib/store.tsx` — accounts, roles, orders, OTP states, operator
  profiles, prices, stock, offline queue and the local dispatch simulation.
- `src/pages/*` — one screen per tab plus service/category/tracking screens.
- `src/components/*` — shell, login, intro, map, bottom bar and UI atoms.

All data lives in the browser for this build; there is no account server, so
passwords are hashed for demo purposes only and payments happen directly
between farmer and operator.
