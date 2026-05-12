# Inkflow — AI Ghostwriting Studio
### by selfpublishing.com

From zero idea to a fully written book in the author's authentic voice.

---

## What it does

Inkflow is a 5-step AI-powered ghostwriting workflow:

1. **Book Setup** — book type, working title, target length
2. **Resources & Voice** — upload links, paste text materials, add writing samples for voice matching
3. **Your Vision** — 8 smart intake questions that become the AI's blueprint
4. **Choose Outline** — AI generates two structurally distinct outlines; client picks one
5. **Draft Studio** — chapter-by-chapter writing with Write / Edit / Rewrite / Approve flow

All drafts are auto-saved in the browser (localStorage). On completion, the full manuscript copies to clipboard.

---

## Tech stack

- **Next.js 14** (Pages Router)
- **TypeScript**
- **Tailwind CSS** with custom dark theme
- **Google Fonts** — Playfair Display + Outfit (via `next/font`)
- **Anthropic Claude** (`claude-sonnet-4-5`) via a secure server-side API route

---

## Local development

### 1. Install dependencies

```bash
npm install
```

### 2. Set up your API key

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Anthropic API key:

```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxx
```

Get your key at: https://console.anthropic.com/settings/keys

### 3. Run the dev server

```bash
npm run dev
```

Open http://localhost:3000

---

## Deploy to Vercel

### Option A — Vercel CLI (recommended)

```bash
npm i -g vercel
vercel
```

Follow the prompts. When asked about environment variables, add `ANTHROPIC_API_KEY`.

### Option B — GitHub + Vercel Dashboard

1. Push this project to a GitHub repository
2. Go to https://vercel.com/new
3. Import your repository
4. Under **Environment Variables**, add:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** your Anthropic API key (`sk-ant-…`)
5. Click **Deploy**

### Option C — Deploy button

If you prefer, you can connect the repo directly at vercel.com and the project will auto-detect Next.js settings.

---

## Environment variables

| Variable            | Required | Description                          |
|---------------------|----------|--------------------------------------|
| `ANTHROPIC_API_KEY` | ✅ Yes   | Your Anthropic API key from console.anthropic.com |

The API key is **never exposed to the browser** — all Claude calls go through `/api/claude` (a Next.js API route running server-side).

---

## Project structure

```
inkflow/
├── pages/
│   ├── _app.tsx          ← Font loading + global wrapper
│   ├── index.tsx         ← Full Inkflow app (all 5 steps)
│   └── api/
│       └── claude.ts     ← Secure Claude API proxy
├── styles/
│   └── globals.css       ← Inkflow design system (dark theme + components)
├── public/               ← Static assets
├── tailwind.config.ts    ← Custom colours and fonts
├── next.config.js
├── tsconfig.json
└── .env.local.example    ← Copy to .env.local and add your key
```

---

## Customisation

**Brand name / tagline** — search for `inkflow` and `selfpublishing.com` in `pages/index.tsx`

**AI model** — change `claude-sonnet-4-5` in `pages/api/claude.ts`

**Max tokens** — adjust `maxTokens` in the `callAI()` calls inside `pages/index.tsx` (outline generation uses 1800, chapters use 2800)

**Colours** — all design tokens are CSS variables in `styles/globals.css` under `:root {}`

---

## Support

Built for selfpublishing.com's AI Beta ghostwriting package.
