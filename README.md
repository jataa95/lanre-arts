# Lanre — Olanrewaju Oladapo

Portfolio site for Olanrewaju Oladapo (Lanre), Nigerian contemporary sculptor.
Built with Next.js 16 (App Router), Tailwind CSS 4, Framer Motion and Lenis.

## Develop

```bash
npm install
npm run dev
```

## Edit content

All copy, works, journal posts and the home collage live in `data/site.js`.
Media lives in `public/media/`. Fields marked `TODO` need details from the artist
(studio email, final domain, title/medium/year for "The Elder").

- **Add a work:** add an entry to `works` with its images in `public/media/`.
- **Add a journal post:** add an entry to `journal`.
- **Email:** set `site.email` to turn on the email links and “Enquire” buttons.

## Pages

`/` · `/works` · `/works/[slug]` · `/journal` · `/journal/[slug]` · `/about` · `/contact`

## Deploy

Static-friendly; deploys to Vercel as-is.
