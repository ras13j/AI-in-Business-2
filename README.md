# 🏠 RentWise — AI-Powered Rental Advisor

Intelligent rental decision platform for Atlanta using NLU-powered semantic matching, Google Maps, and live Zillow data.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173`, click ⚙️, add your API keys.

## API Keys Required (all have free tiers)

| Service | Purpose | Link |
|---------|---------|------|
| Anthropic Claude | AI chat + NLU pipeline | [console.anthropic.com](https://console.anthropic.com/settings/keys) |
| RentCast | Live rental listing data | [app.rentcast.io/app/api](https://app.rentcast.io/app/api) |
| Google Maps | Interactive map | [console.cloud.google.com](https://console.cloud.google.com/apis/credentials) |

## Deploy to Vercel (free)

```bash
npm i -g vercel
vercel --prod
```

Or: Push to GitHub → vercel.com → Import → Deploy.

## Architecture

**3-Pass NLU Pipeline:**
1. **Preference Extraction** — Claude extracts structured criteria from natural language
2. **Semantic Scoring** — Client-side weighted matching (budget 30%, lifestyle 30%, beds 15%, neighborhood 10%, safety 10%, walkability 5%)
3. **Personalized Recommendation** — Claude explains top matches with context

**Features:** Google Maps, RentCast integration, conversation memory, realtor contacts, preference tracking.

Built by Rahul, Sarthak, and Tara — AI in Business, 2026.
