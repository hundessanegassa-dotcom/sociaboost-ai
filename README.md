# SociaBoost AI

Production-ready Next.js (Pages Router) starter with Tailwind and a real OpenAI text generator API route.

## Quick Start
1) `npm install`
2) Create `.env.local` and add: `OPENAI_API_KEY=sk-...`
3) `npm run dev` → visit http://localhost:3000
4) Deploy on Vercel. In Project → Settings → Environment Variables add `OPENAI_API_KEY`.

## Routes
- `/` Landing
- `/dashboard` App UI
- `/api/generate` Server route calling OpenAI Chat Completions
