# SuDiMaKaVeLi — Official Artist Site

**Gospel. Ghetto. Grace.**

A fast, modern one-page website for Kenyan gospel & hip-hop artist
**SuDiMaKaVeLi** (@sudi_makaveli). Built to showcase his music, tell his story,
and make it easy to book him.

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
- **Booking** — enquiry form that composes a ready-to-send email (`mailto:`), plus contact details
- **Social links** — YouTube, TikTok and Instagram in the navbar and footer
- **Responsive & accessible** — mobile menu, keyboard focus states, semantic sections
- **SEO-ready** — Open Graph and Twitter metadata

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
│   ├── globals.css      # Tailwind layers + base styles
│   ├── icon.svg         # Favicon / app icon
│   ├── layout.tsx       # Root layout & metadata
│   └── page.tsx         # Page composition
├── components/
│   ├── Navbar.tsx       # Sticky nav + mobile menu
│   ├── Hero.tsx         # Intro + latest release
│   ├── Music.tsx        # Featured embed + discography grid
│   ├── About.tsx        # Bio, facts, quote
│   ├── Booking.tsx      # Contact form (mailto)
│   └── Footer.tsx       # Social links + copyright
├── lib/
│   └── site.ts          # Artist info, videos, social links (edit here)
└── tailwind.config.ts   # Theme (colors, fonts, animations)
```

## Customization

Almost all content lives in **`lib/site.ts`**:

- `site` — name, tagline, description, email, location, genre and social URLs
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
| Favicon | `app/icon.svg` | Simple "SD" mark |

> Fonts are loaded from Google Fonts at runtime. YouTube thumbnails are loaded
> from `i.ytimg.com` (allowed in `next.config.mjs`).

## Deployment

The site builds to static output and works on any Node host.

**Vercel (recommended):**

```bash
npm i -g vercel
vercel
```

**Netlify / other:** run `npm run build` and serve with `npm start`, or use the
platform's Next.js preset.

## Notes

- The booking form does not store data — it opens the visitor's email client with
  a pre-filled message. Connect a form service (e.g. Formspree, Resend) if you
  want submissions handled server-side.
- Next.js is pinned to `14.2.35` to include the latest security patches for the
  14.x line.

---

© SuDiMaKaVeLi. All rights reserved.
