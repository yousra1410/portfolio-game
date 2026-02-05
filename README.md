# Portfolio RPG — Yousra Fourati

Personal portfolio with a **video-game inspired RPG theme**.  
Skills, projects, experience and contact form.

## Stack

- **Next.js 16** (App Router), **React 19**, **TypeScript**
- **Tailwind CSS 4**, **shadcn/ui** (Button, Input, Card, Label, Textarea)
- **Backend**: API route `/api/contact` connected to **n8n** (webhook → email + Slack/WhatsApp)

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Backend & n8n

The contact form sends data to the Next.js API, which forwards it to your n8n webhook.  
**n8n is functional** once you set `N8N_WEBHOOK_URL` and create the workflow in n8n.  
Setup, suggested workflow and **demo video (2–3 min)** instructions: see **[BACKEND.md](./BACKEND.md)**.

## Structure

- `app/page.tsx` — Home
- `app/character/page.tsx` — Character / profile
- `app/skills/page.tsx` — Skills (skill tree)
- `app/quests/page.tsx` — Projects / quests
- `app/contact/page.tsx` — Contact form
- `app/api/contact/route.ts` — POST API → n8n webhook

## Deployment

After setting `N8N_WEBHOOK_URL` in your environment (e.g. Vercel), the contact form will work in production.
