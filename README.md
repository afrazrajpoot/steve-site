# stevetout.com (redesign, first version)

Next.js 16 (App Router) + Tailwind CSS v4 + shadcn/ui, built as a **static export** and deployed on **Vercel**.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # writes the static site to ./out
```

## Environment variables (build time)

| Name | What |
| --- | --- |
| `NEXT_PUBLIC_STEVEBOT_URL` | Steve Bot app URL (Vercel or the planned subdomain). Embedded on /stevebot. |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Web3Forms access key; contact form emails go to the address tied to the key. |

## Hosting

Vercel builds this with zero config (import the repo, add the env vars above). Static export keeps
the site fast and cheap; drop `output: 'export'` later if server features are needed.

## Where things live

- `src/content/site.ts`: **all copy and links**. Lines marked DRAFT need Steve's approval; TODO marks
  missing assets/links; GUESS marks copy I wrote that isn't in the doc.
- `src/components/sections/*`: the seven Home sections.
- `src/components/consent`, `src/lib/consent`: consent banner module. Analytics/marketing tags must
  only be added through `<ConsentScript>` or `<GoogleAnalytics>`, never directly in `layout.tsx`.
- `src/components/ui/*`: shadcn/ui components (new-york style), `components.json` is set up for
  `npx shadcn add`.
- `public/og.png`: 1200x630 sharing image (generated from the keynote photo + headline).
