# Project rules (mandatory for every AI session)

Personal CV and portfolio of Illia Afanasenco. The owner is learning web
development and must be able to understand and continue every file without AI.
Read `README.md` before changing anything.

## Never

- Invent facts: no made-up clients, dates, results, metrics, followers, testimonials
  or links. Unknown values stay `null` and the UI says so.
- Mark a publishing day as published without an entry in the publication log.
- Modify other projects on this machine. Only this folder.
- Commit or push without the owner's explicit permission.
- Add a dependency without a written reason in the README table.
- Hide problems with `any`, `@ts-ignore`, disabled lint rules or weaker strict mode.

## Architecture

- `src/app` routes only. Pages compose sections; they hold no markup of substance.
- `src/components/sections/<section>` one folder per section, small components.
- `src/components/ui` and `layout` reusable pieces. `Container` is the only
  horizontal measure.
- `src/content` biography, projects, skills, plans (typed, bilingual with `l(en, de)`).
- `src/i18n/dictionaries` interface copy. `de.ts` must match the type of `en.ts`.
- `src/config` settings and links. `src/lib` pure logic (tested in `tests/`).
- `src/animations` GSAP code. `src/hooks` React hooks. `src/types` shared types.
- No text, links or data hard-coded in components.

## Code

- Server Components by default; `"use client"` only for state, effects or browser APIs,
  in the smallest possible component. Pass serializable props.
- Tailwind only. Colours, type sizes, spacing, z-index and easing come from the tokens
  in `src/styles/globals.css`. Arbitrary values only for one-off layout ratios.
- Never name a colour token and a text size token the same (`text-x` would collide).
- Use GSAP through `src/animations/gsap.ts`, inside `useGSAP` / `gsap.matchMedia`, so it
  is cleaned up and respects `prefers-reduced-motion`. Content must be visible without JS.
- Comments explain why, not what.

## Design

- The visual reference is the owner's prototype recording: dark editorial layout, huge
  Space Grotesk headlines, cream text, blue accent, dot texture, asymmetric grids.
  Do not turn sections into generic card grids or a dashboard.

## Before saying "done"

- `npm run verify` (typecheck, lint, format, tests, build) passes.
- Check the page in a browser at 320, 390, 768, 1024, 1440 and 2560 px, in EN and DE.
- No horizontal scrolling, no console errors.
