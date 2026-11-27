# Saurav Saha — Portfolio

A personal portfolio built with Next.js, React, TypeScript, and Tailwind CSS.

## Run locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Portfolio content is
maintained in [`src/data/resume.tsx`](./src/data/resume.tsx).

## Deploy

1. In Vercel, choose **Add New → Project** and import
   [`legendsaurav/portfolio-`](https://github.com/legendsaurav/portfolio-).
2. Keep the root directory as `./` and let Vercel detect Next.js and the
   included `pnpm-lock.yaml`. The default build command is `pnpm run build`.
3. Deploy. No environment variables are required; Vercel's `VERCEL_URL` is used
   for deployment metadata. If you connect a custom domain, set
   `NEXT_PUBLIC_SITE_URL` to its full production URL (for example,
   `https://your-domain.com`) in the Vercel project settings.

The project requires Node.js 20.9.0 or newer.
