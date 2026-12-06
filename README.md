# SuDiMaKaVeLi — Official Artist Site

**Gospel. Ghetto. Grace.**

A fast, modern one-page website for Kenyan gospel & hip-hop artist
**SuDiMaKaVeLi** (@sudi_makaveli). Built to showcase his music, tell his story,
and connect with his audience.

> **Production:** <https://sudi-makaveli.vercel.app>
>
> Latest: [Siwachochi feat. Mr. Whosaid](https://www.youtube.com/watch?v=eus9fICjDvg) ·
> [Ghetto Gospel](https://www.youtube.com/watch?v=XKOY3UIZDKY) ·
> [Kijana Ya God](https://www.youtube.com/watch?v=IzXnS-5sob8) ·
> [Sweet Sana feat. Biggy](https://www.youtube.com/watch?v=EpMPHAzR-hI) ·
> [In Christ Alone](https://www.youtube.com/watch?v=TvYeZ_10J_8)
>
> The full catalogue (8 releases) is managed in [`lib/site.ts`](lib/site.ts).

---

## Features

- **Hero + latest release** — featured video, quick stats and primary calls to action
- **Music & videos** — embedded featured player plus a full discography grid, each linked to YouTube
- **About** — artist story, genre, facts and collaborations
- **Contact & socials** — email, YouTube, TikTok and Instagram in the navbar and footer
- **Responsive & accessible** — mobile menu, keyboard focus states, semantic sections
- **SEO** — `sitemap.xml`, `robots.txt`, canonical URL, Open Graph + Twitter cards, JSON-LD `MusicGroup` structured data and Google site verification
- **PWA-ready** — web app manifest, theme color, 192/512 app icons and an Apple touch icon

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 3](https://tailwindcss.com/)

## Getting Started

Requires **Node.js 18.17+** (Node 20+ recommended).

```bash
# install dependencies
npm install

# start the dev server (http://localhost:3000)
npm run dev

# create an optimized production build
npm run build

# serve the production build
npm start

# lint
npm run lint
```

## Project Structure

```text
.
├── app/
│   ├── apple-icon.png    # iOS home-screen icon
│   ├── favicon.ico       # Multi-size favicon
│   ├── globals.css       # Tailwind layers + base styles
│   ├── icon.png          # App icon
│   ├── layout.tsx        # Root layout, metadata & viewport
│   ├── manifest.ts       # PWA web manifest
│   ├── page.tsx          # Page composition
│   ├── robots.ts         # robots.txt
│   └── sitemap.ts        # sitemap.xml
├── components/
│   ├── Navbar.tsx        # Sticky nav + mobile menu
│   ├── Hero.tsx          # Intro + latest release
│   ├── Music.tsx         # Featured embed + discography grid
│   ├── About.tsx         # Bio, facts, quote
│   ├── Booking.tsx       # Contact form (not rendered on the homepage)
│   ├── Footer.tsx        # Social links + copyright
│   └── StructuredData.tsx # JSON-LD MusicGroup schema
├── lib/
│   └── site.ts           # Artist info, videos, social links (edit here)
├── public/
│   ├── og.png            # 1200x630 social share image
│   ├── icon-192.png
│   └── icon-512.png
└── tailwind.config.ts    # Theme (colors, fonts, animations)
```

## Customization

Almost all content lives in **`lib/site.ts`**:

- `site` — name, tagline, description, email, location, genre, social URLs and `url` (base for canonical links, sitemap, robots and Open Graph)
- `videos` — track list (`id` is the YouTube video ID, plus title, feature, date, description)

To add a new release, append an entry to `videos` with its YouTube ID. The hero,
featured player and grid all read from this list automatically.

### Placeholders to replace before launch

This build ships with placeholders so it can go live immediately:

| Item | Location | Note |
| --- | --- | --- |
| Booking email | `lib/site.ts` → `site.email` | Currently `booking@sudimakaveli.com` |
| Instagram URL | `lib/site.ts` → `site.links.instagram` | Currently points to the Instagram homepage |
| About bio | `components/About.tsx` | Drafted from song themes — replace with the artist's own words |
| Artist photos | `components/Hero.tsx`, `components/About.tsx` | Uses YouTube thumbnails — swap for real shoot photos |
| Icons | `app/icon.png`, `app/favicon.ico`, `app/apple-icon.png`, `public/icon-*.png` | Generated from the *Kijana Ya God* artwork |
| Social share image | `public/og.png` | Generated 1200×630 card — replace with a designed version |

> Fonts are loaded from Google Fonts at runtime. YouTube thumbnails are loaded
> from `i.ytimg.com` (allowed in `next.config.mjs`).

## Deployment

The site builds to static output and works on any Node host.

> Live on Vercel: <https://sudi-makaveli.vercel.app> — deploys automatically
> from the `master` branch.

**Vercel (recommended):**

```bash
npm i -g vercel
vercel
```

**Netlify / other:** run `npm run build` and serve with `npm start`, or use the
platform's Next.js preset.

## Notes

- The booking form (`components/Booking.tsx`) is not currently rendered on the
  homepage; add it back to `app/page.tsx` when booking reopens. It composes a
  `mailto:` and stores no data — connect a form service (e.g. Formspree, Resend)
  if you want submissions handled server-side.
- Next.js is pinned to `14.2.35` to include the latest security patches for the
  14.x line.

---

© SuDiMaKaVeLi. All rights reserved.
