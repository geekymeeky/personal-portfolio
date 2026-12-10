# Srijan Kumar Gupta — Portfolio

Personal site for Srijan Kumar Gupta, Salesforce Developer (Q2 Lending, Experience Cloud, LWC).

A single-page site built with **Vite + React 19 + TypeScript + Tailwind CSS v4**. Uses a self-hosted Inter Tight font and `lucide-react` for icons.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run lint
```

## Editing content

All copy lives in [`src/data.ts`](src/data.ts): profile links, experience, skills, certifications and education. Page sections are in `src/sections/`, and the photo is `src/assets/srijan-portrait.webp`.

The downloadable résumé is served from `public/Srijan-Kumar-Gupta-Resume.pdf`. Replace that file to update it.

## Deploy

Deployed on Vercel. `vercel.json` (and `public/_redirects` for Netlify-style hosts) rewrite all paths to `index.html`.
