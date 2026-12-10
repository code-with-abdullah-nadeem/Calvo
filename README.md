# Calvo — getcalvo.com

Marketing site for Calvo, the AI receptionist custom-trained per business.

Built with Next.js 16 (App Router), Tailwind CSS 4 and Motion.

## Develop

```bash
npm install
npm run dev
```

## Structure

- `src/lib/site.ts` — all copy: phones, industries, pricing, FAQ. Edit content here.
- `src/app/page.tsx` — home page
- `src/app/[industry]/page.tsx` — `/for-cpa-firms`, `/for-restaurants`, `/for-cafes`, `/for-businesses`
- `src/app/privacy`, `src/app/terms` — legal pages
- `src/app/sitemap.ts`, `robots.ts`, `opengraph-image.tsx` — SEO

Deployed on Vercel.
