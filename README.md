# Girgres — Product Catalog Website

A responsive business website for Girgres, a surfaces company offering porcelain tiles, pavers, slabs and quartz. Built with Next.js and TypeScript to organize product collections and support customer inquiries.

**Website:** [girgres.com](https://girgres.com)

## Features

- Multi-page product catalog with region-specific collections.
- Reusable collection, navigation and layout components.
- Filesystem-driven image galleries for product catalogs.
- Contact form backed by a server-side API route and Resend email integration.
- Search engine metadata, Open Graph tags, sitemap and robots configuration.
- Responsive styling and motion effects.

## Technical stack

Next.js App Router · React · TypeScript · Tailwind CSS · Framer Motion · Resend

## Architecture

```text
src/app/                  Pages, layouts, metadata and routes
src/app/api/contact/      Server-side inquiry endpoint
src/components/           Shared interface components
src/lib/collections.ts    Product image discovery
public/collections/       Catalog images
```

The collection helper reads local image directories on the server. The contact form submits to a Next.js route, which sends an email through Resend. The API key is kept on the server.

## Local development

Requires Node.js 22 and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. To test contact delivery, configure `RESEND_API_KEY` in an untracked `.env.local` file and use a verified sending domain. Do not commit credentials or send test inquiries to the live business without permission.

```bash
npm run lint
npm run build
```

Some large video and catalog assets are intentionally excluded from Git and supplied separately for deployment. A fresh clone may not contain all production media.

## Engineering notes

This repository demonstrates a business-facing web application, reusable catalog components, routing, metadata and a server-side email integration. Further work includes input validation, email error handling, abuse prevention, accessibility testing and asset performance measurement.
