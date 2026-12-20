# Ledger (frontend)

Business management app for **CAV**, a building-materials wholesale business in Ehimiri, Nigeria. Ledger replaces paper books (stock, sales, expenses, debtors) with one system and removes the daily phone call to the director to check whether a customer has actually paid.

This repo is the React frontend. The Spring Boot backend lives in [Chibuzo360/Ledger](https://github.com/Chibuzo360/Ledger).

**Live demo:** https://ledger-rho-dun.vercel.app

> The backend runs on a free tier that sleeps when idle. If the demo hangs on first load or login, give it up to 2 minutes to wake up, then try again. After that it is fast.

**Demo logins** (fake data only)

| Role | Login | Password |
| --- | --- | --- |
| Director | _add demo login_ | _add demo password_ |
| Worker | _add demo login_ | _add demo password_ |

## Why this exists

Ledger is built for a real business, not a hypothetical one. Workers used to phone the director to check his bank app before confirming a customer's payment. The headline feature is a proof-of-payment workflow: a worker records a sale, and the director confirms the payment from the app.

## Features

- **Auth and roles:** JWT login with email or phone, director and worker roles, role checks enforced on the server
- **Invite-code registration:** directors generate invite links; the role and branch come from the code, never from the client
- **Transactions:** multi-item sales with per-item partial delivery, server-computed totals, a director-set discount cap, and director payment confirmation
- **Products:** categories, products and size/producer variants with per-variant price and stock
- **Retailers:** running credit accounts with credit limit, amount owed and what each retailer still owes by product
- **Expenses:** record and review business expenses
- **Dashboard:** role-aware stats and charts

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | React 19 + Vite |
| UI | Ant Design 5 |
| Charts | recharts |
| HTTP | Axios (token attached by interceptor) |
| Routing | react-router-dom v6 |
| Hosting | Vercel (this repo), Render (backend), Neon (PostgreSQL) |

## Architecture

```
Browser (Vercel) -> Spring Boot API (Render) -> PostgreSQL (Neon)
```

Pricing, totals, stock movement and discount limits are all computed and validated on the server. The frontend never decides what a sale is worth.

## Run it locally

You need Node 20+ and the backend running (see the backend repo).

```bash
npm install
```

Create `.env.local`:

```
VITE_API_URL=http://localhost:8080/api
```

```bash
npm run dev
```

The app runs at http://localhost:5173.

## Deployment notes

- Set `VITE_API_URL` on Vercel to the backend URL ending in `/api`. Vite bakes it in at build time, so **redeploy after changing it**.
- `vercel.json` rewrites every path to `index.html` so page refreshes and invite links work.
- The backend must list the frontend's exact origin in its `CORS_ALLOWED_ORIGINS`.

## Roadmap

- Stock-in screen for recording goods received
- Truck loading and outgoing delivery logs
- Customer returns tracking
- Per-branch stock


## Status

Version 0.1.0, first public demo.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
