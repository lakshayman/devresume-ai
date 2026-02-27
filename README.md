# DevResume AI

> Turn Your GitHub Into a Job-Winning Resume — powered by AI.

AI analyzes your code, projects, and contributions — combined with your LinkedIn & X presence — to generate an **ATS-optimized resume** in seconds.

**Built overnight. Deployed in minutes.**

## Tech Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** + custom dark theme
- **Framer Motion** (cinematic scroll animations)
- **NextAuth.js** (Google OAuth)
- **Supabase** (PostgreSQL — rate limiting & storage)
- **OpenAI API** (gpt-4o-mini)
- **Vercel** (deployment)

## Quick Start

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd devresume-ai
npm install
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env.local` and fill in your keys:

```bash
cp .env.example .env.local
```

| Variable | Where to get it |
|---|---|
| `GOOGLE_CLIENT_ID` | [Google Cloud Console](https://console.cloud.google.com/apis/credentials) → Create OAuth 2.0 Client ID |
| `GOOGLE_CLIENT_SECRET` | Same as above |
| `AUTH_SECRET` | Run `openssl rand -base64 32` |
| `AUTH_URL` | `http://localhost:3000` (local) or your production URL |
| `OPENAI_API_KEY` | [OpenAI Platform](https://platform.openai.com/api-keys) |
| `NEXT_PUBLIC_SUPABASE_URL` | [Supabase Dashboard](https://supabase.com/dashboard) → Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Same as above (use the **service_role** key, not anon) |

### 3. Set Up Supabase Database

1. Create a new project on [supabase.com](https://supabase.com)
2. Go to **SQL Editor**
3. Paste and run the contents of `supabase-setup.sql`

### 4. Set Up Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Create a new **OAuth 2.0 Client ID** (Web Application)
3. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google` (dev)
   - `https://yourdomain.vercel.app/api/auth/callback/google` (prod)

### 5. Run Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

1. Push to GitHub
2. Import in [Vercel](https://vercel.com/new)
3. Add all environment variables from `.env.local`
4. Update `AUTH_URL` to your Vercel domain
5. Update Google OAuth redirect URI to your Vercel domain
6. Deploy! 🚀

## Features

- 🔐 Google OAuth login
- 🐙 GitHub profile & repo analysis
- 🤖 AI-generated ATS-optimized resume
- 📊 ATS score (0-100) with improvement suggestions
- 💼 LinkedIn summary generation
- ⚡ 1 generation per day rate limiting
- 🌙 Premium dark theme with scroll animations
- 📱 Fully responsive

## License

MIT
