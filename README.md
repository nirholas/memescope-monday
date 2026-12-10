<p align="center">
  <img src="public/images/banner.svg" alt="Memescope Monday" width="900"/>
</p>

<p align="center">
  <img src="public/images/banner.svg" alt="Memescope Monday" width="900"/>
</p>

# Memescope Monday

Memescope Monday is a community memecoin directory built with Next.js, React 19 and PostgreSQL where people submit memecoin picks, upvote them and follow live market data. Every Monday at 10 AM UTC the community votes together on the best plays across Solana, Base, BNB Chain and Ethereum. It also ships a stdio MCP server with 15 tools, so an AI agent can query the directory and look up tokens.

This repository is proprietary (see [LICENSE](LICENSE)). There is no public deployment right now. You run it yourself from a clone:

```bash
git clone https://github.com/nirholas/memescope-monday.git
cd memescope-monday
bun install
cp .env.example .env.local   # set DATABASE_URL, BETTER_AUTH_SECRET and the other required values
bun run db:migrate
bun run dev                  # http://localhost:3000
```

---

## Features

### Core

- **Coin Discovery**: Browse and discover memecoin picks submitted by the community
- **Upvoting**: Vote on the best plays; daily winners get highlighted
- **Rich Coin Pages**: Live market data, DexScreener charts, buy/sell ratios, PumpFun bonding curve status
- **Multi-Chain**: Solana (PumpFun), Base, BNB Chain and Ethereum
- **Submit Picks**: Share your memecoin finds with the community
- **Comments**: Discuss plays with other traders
- **Leaderboards**: Today's top picks, yesterday's winners, best of month
- **Launch Countdown**: Live countdown to 10 AM UTC every Monday

### Market Data (Multi-API)

- **PumpFun**: Bonding curve status, reply count, creator info, ATH market cap
- **DexScreener**: Live price, volume, liquidity, buy/sell txns, embedded charts
- **CoinGecko**: Historical data, price changes, market cap, FDV
- **CoinMarketCap**: Additional market data and rankings
- **CryptoPanic**: Aggregated crypto news with sentiment
- **Helius**: Solana token metadata and on-chain data
- **Etherscan**: ERC-20 holder counts

### Safety & Analysis

- **Safety Score (A-F)**: Algorithmic risk assessment based on liquidity, trading activity, buy/sell ratio, pair age, and community votes
- **Social Buzz Score**: Hype indicator (Dead / Low / Moderate / Hot / Viral)
- **News Feed**: Per-coin news with sentiment analysis

### Platform

- **Auth**: Email/password + Google + GitHub sign-in (Better Auth)
- **Admin Panel**: Manage submissions and users
- **Stripe Payments**: Premium launch slots (Expedited Review, Trending Placement)
- **Rate Limiting**: Redis-based anti-spam on votes, comments, and API
- **Discord Notifications**: New submissions and winner announcements
- **Email Notifications**: Transactional emails via Resend
- **Dark/Light Theme**: Full theme support

## Quick Start

The committed lockfile is `bun.lockb`, so [Bun](https://bun.sh) is the package
manager this project installs with.

```bash
# Clone
git clone https://github.com/nirholas/memescope-monday.git
cd memescope-monday

# Install
bun install

# Configure
cp .env.example .env.local
# Edit .env.local with your keys (see Environment Variables below)

# Database: apply the committed migrations in drizzle/migrations/
bun run db:migrate

# Run
bun run dev
```

Visit `http://localhost:3000`

`db:migrate` applies the migrations that are already in the repo, which is what
you want on a fresh clone. Use `db:generate` only after you edit
`drizzle/db/schema.ts`, and `db:push` only to sync a throwaway dev database
without writing a migration. Do not run all three in sequence.

## Environment Variables

### Required

| Variable             | Description                  |
| -------------------- | ---------------------------- |
| `DATABASE_URL`       | PostgreSQL connection string |
| `BETTER_AUTH_SECRET` | Auth secret key              |
| `BETTER_AUTH_URL`    | App URL for auth callbacks   |
| `NEXT_PUBLIC_URL`    | Public app URL               |

### Crypto Data APIs

| Variable              | Description             |
| --------------------- | ----------------------- |
| `HELIUS_API_KEY`      | Solana token metadata   |
| `CMC_API_KEY`         | CoinMarketCap data      |
| `COINGECKO_API_KEY`   | CoinGecko market data   |
| `CRYPTOPANIC_API_KEY` | Crypto news aggregation |
| `ETHERSCAN_API_KEY`   | ERC-20 token data       |

### Services (Optional)

| Variable                | Description               |
| ----------------------- | ------------------------- |
| `STRIPE_SECRET_KEY`     | Payment processing        |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing    |
| `RESEND_API_KEY`        | Transactional emails      |
| `REDIS_URL`             | Rate limiting             |
| `DISCORD_WEBHOOK_URL`   | Notifications             |
| `PLAUSIBLE_SITE_ID`     | Analytics                 |
| `TURNSTILE_SECRET_KEY`  | Cloudflare bot protection |

See [.env.example](.env.example) for the full list.

## Tech Stack

| Layer          | Technology                          |
| -------------- | ----------------------------------- |
| Framework      | Next.js 15 + React 19               |
| Language       | TypeScript 5.9                      |
| Styling        | Tailwind CSS + shadcn/ui            |
| Database       | PostgreSQL + Drizzle ORM            |
| Auth           | Better Auth (email, Google, GitHub) |
| Payments       | Stripe                              |
| Cache          | Redis                               |
| Email          | Resend                              |
| Files          | UploadThing                         |
| Bot Protection | Cloudflare Turnstile                |
| Comments       | Fuma Comments                       |

## How Coin Detail Pages Work

When a user submits a coin, they provide the token contract address (or a PumpFun/DexScreener URL). The detail page:

1. **Auto-detects** the token address and chain from the URL
2. **Fetches data in parallel** from PumpFun, DexScreener, CoinGecko, CryptoPanic, and Helius
3. **Merges** into a unified view with live price, market stats, transaction data
4. **Calculates** a Safety Score and Social Buzz Score
5. **Embeds** a DexScreener chart directly on the page
6. **Links** to Solscan/BaseScan/BscScan, Birdeye, PumpFun, and social accounts

Supported URL formats:

- Raw address: `8J69rbLTzWWgUJziFY8jeu5tDwEPBwUz4pKBMr5rpump`
- PumpFun: `https://pump.fun/8J69rb...`
- DexScreener: `https://dexscreener.com/solana/...`
- Solscan: `https://solscan.io/token/...`
- EVM: `0x...` addresses for Base/BNB

## Project Structure

```
app/
├── page.tsx                    # Homepage with countdown & leaderboards
├── (auth)/                     # Auth pages (sign-in, sign-up, reset)
├── dashboard/                  # User dashboard & watchlist
├── projects/[slug]/            # Coin detail pages
├── projects/submit/            # Submit new coins
├── trending/                   # Browse all coins
├── admin/                      # Admin panel
└── api/                        # API routes

components/
├── project/                    # Coin cards, detail views, charts
├── home/                       # Homepage sections & leaderboards
├── layout/                     # Nav, footer, auth components
└── ui/                         # Base UI components (Radix/shadcn)

lib/
├── auth.ts                     # Better Auth server config
├── auth-client.ts              # Better Auth browser client
├── coin-data/                  # Data enrichment (DexScreener, PumpFun, etc.)
├── validations/                # Zod schemas for forms and API input
├── hooks/                      # Shared React hooks
└── constants.ts                # Launch config, pricing, dates

drizzle/
├── db/schema.ts                # Drizzle schema (source of truth)
├── db/index.ts                 # Database client
└── migrations/                 # Generated SQL migrations

mcp/
└── server.ts                   # Model Context Protocol server (bun run mcp)

scripts/
├── seed-coins.ts               # Seed the coin table
├── pumpfun-migration-listener.ts  # Long-running PumpFun migration watcher
├── categories.ts               # Category bootstrap
└── set-admin.mjs               # Promote a user to admin
```

## Scripts

```bash
bun run dev              # Start dev server (Turbopack)
bun run build            # Production build
bun run start            # Start production server
bun run lint             # ESLint
bun run db:generate      # Generate Drizzle migrations from schema.ts
bun run db:migrate       # Apply migrations in drizzle/migrations/
bun run db:push          # Push schema straight to a dev database
bun run db:studio        # Open Drizzle Studio (DB explorer)
bun run db:seed          # Seed the coin table (scripts/seed-coins.ts)
bun run mcp              # Run the MCP server (mcp/server.ts)
bun run update-launches  # Refresh launch data (scripts/update-launches.sh)
```

The PumpFun migration listener runs as a long-lived pm2 process:

```bash
bun run migrations:start   # pm2 start ecosystem.config.cjs
bun run migrations:logs    # tail its output
bun run migrations:stop    # stop it
bun run migrations:listen  # run it in the foreground instead of under pm2
```

## Deployment

There is no public deployment right now; hosting is being migrated. The source
of truth is [github.com/nirholas/memescope-monday](https://github.com/nirholas/memescope-monday).

The build is a standard Next.js server build, so it runs anywhere that can run
Node:

```bash
bun install
bun run build   # emits .next/
bun run start   # serves it on $PORT (default 3000)
```

`bun run build` does **not** require a reachable database. Every database-backed
route, the sitemap included, is server-rendered on demand. `DATABASE_URL` and
the rest of the required variables are needed at runtime, not at build time.

`vercel.json` declares the five cron schedules the app expects
(`/api/cron/auto-list-migrations`, `enrich-coins`, `update-launches`,
`send-ongoing-reminders`, `send-winner-notifications`). On a host without
Vercel Cron, wire those paths to an equivalent scheduler.

## FAQ

### What is Memescope Monday?

A Next.js app and directory where people submit memecoin picks by contract address or a PumpFun, DexScreener or Solscan URL, upvote them, and compare them on daily, yesterday and monthly leaderboards. Every Monday at 10 AM UTC the community votes together.

### Which chains does it cover?

Solana (including PumpFun bonding-curve data), Base, BNB Chain and Ethereum. Solana coins get the deepest data (PumpFun, Helius). EVM coins use DexScreener, CoinGecko and Etherscan.

### Is there a hosted version I can use?

Not right now. There is no public deployment while hosting is being migrated, so you run it from a clone with Bun and a PostgreSQL database (see [Quick Start](#quick-start)).

### How does the Safety Score work?

It is a letter grade from A to F computed from liquidity, trading activity, the buy/sell ratio, pair age and community votes. A Social Buzz Score (Dead, Low, Moderate, Hot, Viral) sits beside it. Both are heuristics shown on each coin page, not financial advice.

### Does it have an MCP server?

Yes. `bun run mcp` starts a stdio Model Context Protocol server (`mcp/server.ts`) with 15 tools: `list_projects`, `get_project`, `search_projects`, `list_categories`, `get_platform_stats`, `get_top_voted`, `get_launch_availability`, `lookup_token`, `get_coin_detail`, `get_trending_tokens`, `search_pumpfun`, `get_dexscreener_pairs`, `list_users`, `list_sponsorships` and `get_leaderboard`. It reads the app's database, so `DATABASE_URL` must point at a migrated PostgreSQL. To register it in Claude Code, run `claude mcp add memescope-monday -- bun run mcp` from inside the clone. The repo also ships a Claude Code plugin (`.claude-plugin/marketplace.json`) with a query skill.

### What does a paid launch slot cost?

The pricing constants in `lib/constants.ts` are Expedited Review $19, Trending Placement $49 and a $59 bundle of both. Payments go through Stripe.

### Which API keys do I need?

Only the four variables in the Required table above to boot. The market-data keys (Helius, CoinMarketCap, CoinGecko, CryptoPanic, Etherscan) and the service keys (Stripe, Resend, Redis, Discord, Turnstile) are optional, and the feature behind a missing key is skipped. `.env.example` lists them all.

### Can I use the code in my own project?

No. The [LICENSE](LICENSE) is all rights reserved: no use, copying, modification or distribution without written permission from the copyright owner. The project is built on top of the open-source [Open-Launch](https://github.com/openlaunch-org/Open-Launch).

## Credits

Built on top of [Open-Launch](https://github.com/openlaunch-org/Open-Launch), an open-source product launch platform.

## License

All rights reserved. See [LICENSE](LICENSE).

## Documentation

Full documentation site: **https://nirholas.github.io/memescope-monday/**

- [Getting started](docs/getting-started.md) covers install and first run.
- [Examples](docs/examples.md) has copy-paste snippets.

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=nirholas/memescope-monday&type=Date)](https://www.star-history.com/#nirholas/memescope-monday&Date)

<!-- nirholas:watermark -->

---

<p align="center">
  Built by <a href="https://github.com/nirholas"><b>nirholas</b></a> · <a href="https://x.com/nichxbt">@nichxbt</a> · <a href="https://github.com/nirholas">github.com/nirholas</a>
</p>

<!-- /nirholas:watermark -->
