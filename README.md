# Spec Ledger

Interactive phone comparison demo UI from Amienigma Studios.

**Live:** [ui-demo-interactive.vercel.app](https://ui-demo-interactive.vercel.app)

78 phones in the catalog — search, brand filters, full specs, and
side-by-side compare — plus sourced deep dives on four phones
(iPhone 17 Pro, Galaxy S26, Nothing Phone (3), Huawei Pura 80 Pro),
with unverified specs explicitly labeled.

## Data

- `src/data/catalog.ts` — 76-phone dataset supplied by amienigma on
  1 Jan 2027 (Xiaomi, Samsung, Huawei, Tecno, OPPO, Vivo, Nothing,
  HONOR, Apple, Sony), transcribed exactly and labeled in-app as
  supplied, not independently verified. Approximate values (~, ranges)
  and 2026 models are flagged unverified. Nothing Phone (3) and
  Huawei Pura 80 Pro are kept from the sourced records, for 78 total.
- `src/data/phones.ts` — the four sourced deep-dive records, every fact
  carrying a source, source type, check date, and confidence label.

## Stack

React 19 · TanStack Start · Tailwind · Vite · Vercel

```bash
npm install
npm run dev
```

## Related

- [Amienigma AI](https://amienigma-llm.vercel.app) · [repo](https://github.com/Amienigma/amienigma-llm)
- [108 LOCK](https://108-lock.vercel.app) · [repo](https://github.com/Amienigma/108-lock)
