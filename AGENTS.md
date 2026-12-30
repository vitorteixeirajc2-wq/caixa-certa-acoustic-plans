# Architecture
- Use TanStack Start file routes with the landing page at `src/routes/index.tsx`; keep landing sections in `src/components/landing` to maintain small components.
- Keep checkout amounts in integer cents and pure selection functions for deterministic totals and testability.
- Checkout is a local demonstration only; never transmit personal information or collect card details until a payment provider is explicitly integrated.
- Keep tracking insertion points inert until real identifiers and consent requirements are configured.
