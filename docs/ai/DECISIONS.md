# Frontend Decisions

This file records decisions evidenced by the current frontend; it does not prescribe unverified backend behavior.

| Decision | Evidence / rationale |
|---|---|
| Use the Next.js App Router in the existing `src/` directory. | Routes and root layout are under `src/app/`; TypeScript aliases resolve `@/*` to `src/*`. |
| Organize auth, user, and admin page files with route groups in the same application. | `(auth)`, `(user)`, and `(admin)` route folders currently contain login, account, and dashboard pages. Group names do not form URL segments. |
| Keep the shared header in the root layout. | `src/app/layout.tsx` imports and renders `Navbar` around route children. |
| Use Tailwind CSS 4 with CSS-first theme variables. | `globals.css` imports Tailwind and declares `@theme inline`, theme variables, and responsive utility use. |
| Use Inter (sans/heading) with Geist Mono and the Base UI button wrapper. | Root layout loads Inter and Geist Mono via `next/font/google`; `src/components/ui/button.tsx` wraps `@base-ui/react/button`. |
| Keep current UI pages server-rendered unless client interaction is needed. | Inspected pages/components contain no `"use client"` directives or client state. |
| Frontend API and auth behavior remain undocumented until implemented and verified. | No request client, auth flow, endpoint, or credential handling was found in `src/`. |
| Use the approved teal-and-emerald Gadget Grove palette consistently across customer and admin UI in light and dark themes. | The product owner supplied the palette and component/accessibility rules on 2026-11-14. Global design tokens now implement the palette in `src/app/globals.css`; component migration and theme controls remain future work. |
| Keep theme selection as a small Navbar Client Component, persist explicit choices in local storage, and otherwise follow the system preference. | The root layout applies the preference before paint to avoid a theme flash while preserving Server Component rendering elsewhere. |
| Build authentication routes as linked, theme-aware UI previews without fake submission behavior until a real authentication/API contract exists. | No frontend auth integration or verified endpoint is present; disabled submit buttons make the scope explicit while all screens remain directly visitable. |

Update this log when a significant frontend architecture or design decision is made, including the evidence and trade-offs.
