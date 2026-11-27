# Illia Afanasenco — CV & Portfolio

Personal website: life story, selected projects with case studies, future plans,
skills, a 365-day building-in-public calendar, a personal manifesto and contact.
Languages: English (`/en`) and German (`/de`). It runs on any Node.js host.

## Technology

| Package                                   | Why it is here                                          |
| ----------------------------------------- | ------------------------------------------------------- |
| `next` 16 (App Router)                    | Routing, static generation, image and font optimisation |
| `react`, `react-dom` 19                   | UI components                                           |
| `typescript` (strict)                     | Types for content, translations and logic               |
| `tailwindcss` 4 + `@tailwindcss/postcss`  | The only styling system; tokens live in one CSS file    |
| `gsap`                                    | Scroll animations and the calendar fill                 |
| `@gsap/react`                             | `useGSAP`: automatic animation clean-up in React        |
| `eslint`, `eslint-config-next`            | Code checks                                             |
| `prettier`, `prettier-plugin-tailwindcss` | Formatting and class order                              |
| `@types/*`                                | Type definitions                                        |

Tests use the test runner built into Node.js, so there is no test library.

## Install and run

Requires Node.js 22.18 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. `/` redirects to `/en`.

| Command                           | What it does                                         |
| --------------------------------- | ---------------------------------------------------- |
| `npm run typecheck`               | Generates route types and checks TypeScript          |
| `npm run lint`                    | ESLint; warnings fail the run                        |
| `npm run format` / `format:check` | Prettier                                             |
| `npm test`                        | Tests for the calendar, statistics and revenue logic |
| `npm run build` / `npm start`     | Production build and server                          |
| `npm run verify`                  | All checks above plus the build                      |

## Architecture

Content, logic, animation and presentation are separate:

```text
content/ + config/ + i18n/   what the site says
        │
lib/                         pure functions (dates, statistics, formatting)
        │
components/                  how it looks
        │
animations/ + hooks/         how it moves and reacts
        │
app/                         which URL shows which sections
```

```text
src/
  app/                 routes: home, case studies, CV, sitemap, robots, icon
  components/
    layout/            header, mobile menu, language switch, footer, Container
    ui/                buttons, headings, tags, device frames, icons
    motion/            ScrollAnimations (attaches animations to data attributes)
    sections/          one folder per section of the site
  animations/          GSAP registration, shared timing, effects
  hooks/               active section, scroll state, today's date, tab indicator
  content/             biography, projects, plans, skills, vision, publication log
  config/              site, social links, navigation, publishing
  i18n/                languages, dictionaries, localisation helpers
  lib/                 logic without UI
  styles/globals.css   design tokens and global rules
  types/               shared TypeScript types
public/                images, video, optional CV PDF (sources: public/ASSETS.md)
tests/                 node:test files
```

## Working with components

- Components are **Server Components** unless the file starts with `"use client"`.
  Client files exist only for interaction: header state, mobile menu, tabs,
  calculator, calendar, gallery filter, contact form, video loop, animations.
- A section receives `{ locale, t }`, reads its content, calls `resolve(content, locale)`
  and passes plain strings to smaller components.
- To animate an element, add an attribute — no client code needed:
  `data-reveal` (rises in), `data-reveal-group` (children one by one),
  `data-parallax` (image drifts), `data-drift`, `data-strike`.

## Add a new section

1. Add its id to `src/config/navigation.ts`.
2. Add `nav.<id>` and the section's texts to `en.ts` and `de.ts`.
3. Create `src/components/sections/<id>/<Name>Section.tsx`; give the `<section>`
   the same `id` and wrap content in `Container`.
4. Place it in `src/app/[locale]/page.tsx`.

## Add a project

1. Put screenshots in `public/images/projects/<slug>/` as `desktop-01.webp`
   (2160×1350) and `mobile-01.webp` (780×1688), `-02`, `-03` and so on, plus a logo.
2. Copy `src/content/projects/petra.ts`, rename it and edit the values.
3. Add it to the list in `src/content/projects/index.ts`.

The home page, case-study page, CV and sitemap update by themselves.
To change a description, edit that project's file.

## Edit content

| What                                       | File                                      |
| ------------------------------------------ | ----------------------------------------- |
| Life story, positions and employment dates | `src/content/story.ts`                    |
| Hero, headings, calculator and form texts  | `src/i18n/dictionaries/en.ts` and `de.ts` |
| Skills, languages, roadmap                 | `src/content/skills.ts`                   |
| Future projects and calculator limits      | `src/content/initiatives.ts`              |
| Vision and principles                      | `src/content/vision.ts`                   |
| "Available for" tags                       | `src/content/contact.ts`                  |
| Email and social links                     | `src/config/social.ts`                    |
| Name, location, CV file                    | `src/config/site.ts`                      |
| Portrait                                   | `src/content/profile.ts`                  |

**Contact details.** Missing links are `null` and show "Link to be added". Once
`social.email` is set, the contact form opens the visitor's mail app with the
message prepared; no server receives the data.

**CV.** "Download CV" opens `/en/cv`, a printable page generated from the content
files (use "Save as PDF"). To offer your own PDF instead, copy it to `public/cv/`
and set `site.cvFile`.

**Employment dates.** Each entry in `positions` has `period: null`. Write for
example `period: "03/2023 – 08/2024"`; it then appears on the site and in the CV.

## Design tokens

All tokens are in `src/styles/globals.css` inside `@theme`: colours (`--color-*`),
type sizes (`--text-*`), spacing (`--spacing-gutter`, `--spacing-section`,
`--spacing-block`, `--spacing-header`), widths (`--container-*`), easing and
animations. Layers are `--z-index-*`. Breakpoints are Tailwind's defaults
(`sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536). Radii and shadows use the
default Tailwind scale. GSAP timing is in `src/animations/settings.ts`.

Change `--color-accent` once and the whole site follows.

## Localisation

- Interface copy: `src/i18n/dictionaries`. TypeScript fails if German misses a key.
- Content: write `l("English", "Deutsch")` next to the data.
- New language: add it to `locales` in `src/i18n/config.ts`, extend `Localized`
  values (the compiler lists every place), add a dictionary and register it in
  `getDictionary.ts`, `format.ts` and `metadata.ts`.

## Publishing calendar

1. Set the first day of the daily series in `src/config/publishing.ts`:

   ```ts
   startDate: "2026-08-20", // example: use your real date
   ```

2. Add one object per published video to
   `src/content/publishing/publications.json`:

   ```json
   [
     {
       "date": "2026-11-26",
       "title": { "en": "Building the calendar", "de": "Der Kalender entsteht" },
       "cover": "/images/videos/2026-11-26.webp",
       "posts": [
         { "platform": "instagram", "url": "https://www.instagram.com/reel/..." },
         { "platform": "tiktok", "url": "https://www.tiktok.com/@name/video/..." }
       ]
     }
   ]
   ```

   If TikTok shows different footage than Instagram on the same day, add
   `"version": { "title": …, "cover": …, "video": … }` to that platform's post;
   otherwise the post uses the entry's own title and media.

   `cover` is a 9:16 image and `video` a short loop, both files inside `public/`
   (remote addresses are rejected; see "Video previews" below). Only `date` and
   `posts` are required. Use `"posts": []` for a confirmed day whose
   platform and link are not recorded; the gallery shows only videos with a platform
   (`instagram` or `tiktok`).
   `date` is the day in **Europe/Berlin**. A typo stops the build with a message
   naming the entry.

3. Rebuild and deploy.

Rules: a day turns blue only through a log entry. Past days without one show
"No publication", so also log your history back to the start date. Today stays
open until midnight without breaking the streak. "Total posts" counts videos; one
video on two platforms is one entry. While `startDate` is `null` the statistics show
dashes. The date rolls over by itself in the browser.

### Video previews

The site never loads media from Instagram or TikTok: their file addresses expire
and need a login or API access. Export your original video and prepare two files
with [ffmpeg](https://ffmpeg.org) (a 5.5 s seamless loop and its poster):

```bash
ffmpeg -i original.mp4 -t 6 -an -filter_complex "scale=540:960:force_original_aspect_ratio=increase,crop=540:960,fps=30,split[a][b];[a]trim=0.5:6,setpts=PTS-STARTPTS[main];[b]trim=0:0.5,setpts=PTS-STARTPTS[head];[main][head]xfade=transition=fade:duration=0.5:offset=5,format=yuv420p" -c:v libx264 -crf 28 -movflags +faststart public/videos/reels/2026-11-25.mp4
ffmpeg -ss 0.5 -i original.mp4 -frames:v 1 -vf "scale=540:960:force_original_aspect_ratio=increase,crop=540:960" public/images/reels/2026-11-25.webp
```

Then set `"cover": "/images/reels/2026-11-25.webp"` and
`"video": "/videos/reels/2026-11-25.mp4"` in the log entry. A cover alone shows a
still image. Loops play muted, only while on screen, and not for visitors who
prefer reduced motion.

Preview the design with generated, clearly labelled data:

```bash
NEXT_PUBLIC_ACTIVITY_DEMO=1 npm run dev
```

**Later: API, CMS or admin panel.** Replace the body of `getPublications()` in
`src/lib/publishing/source.ts`; keep its return type. Whether Instagram and TikTok
APIs provide the needed data depends on account type, app review and permissions —
check their current documentation first. Never put API tokens in `NEXT_PUBLIC_*`.
The same approach works for other content: replace the imports from `src/content`
with a loader that returns the types in `src/types/content.ts`.

## Deployment

```bash
npm run verify
npm start
```

- Set `NEXT_PUBLIC_SITE_URL=https://your-domain` **at build time**. Without it the
  site is `noindex`, `robots.txt` blocks crawlers and the sitemap is empty.
- Vercel: import the repository. Render or a VPS: build command `npm ci && npm run build`,
  start command `npm start`.
- The home page is regenerated hourly, so a static-only export is not enough.
- Before going public: add legal pages (a German website normally needs an
  Impressum and a privacy notice), replace the temporary images and fill in contacts.

# a-illia-cv
