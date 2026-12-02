# Parsa Mohammadi Heragh — Portfolio

Minimalist, dark-mode portfolio/resume for **Parsa Mohammadi Heragh** (پارسا محمدی هراغ), Go backend engineer.

Built with [Next.js](https://nextjs.org) (App Router), TypeScript and [Tailwind CSS](https://tailwindcss.com) v4. The page is fully static (prerendered at build time).

## Editing content

All content lives in [`src/data/profile.ts`](src/data/profile.ts): name, role, contact links, skills, projects and education. The page layout is in [`src/app/page.tsx`](src/app/page.tsx).

The Persian name is rendered inside `<bdi lang="fa" dir="rtl">` with the Vazirmatn font, so it shapes and orders correctly right-to-left without affecting the surrounding left-to-right layout.

## Local development

Requires Node.js 20 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # production build
npm start        # serve the production build
```

## Deploying to Vercel

The project ships a [`vercel.json`](vercel.json) that pins the build settings, so no manual configuration is needed:

| Setting          | Value           |
| ---------------- | --------------- |
| Framework preset | Next.js         |
| Install command  | `npm ci`        |
| Build command    | `npm run build` |
| Output directory | `.next`         |

### Option 1: Vercel dashboard (Git integration)

1. Push this repository to GitHub.
2. In Vercel, click **Add New… → Project** and import the repository.
3. Leave the detected settings as they are (they come from `vercel.json`) and click **Deploy**.

Every push to the default branch then deploys to production, and every pull request gets a preview URL.

### Option 2: Vercel CLI

```bash
npm i -g vercel
vercel          # first run links the project and creates a preview deployment
vercel --prod   # production deployment
```

No environment variables are required.
