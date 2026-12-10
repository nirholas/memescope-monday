# Getting started with memescope-monday

The community-driven memecoin directory. Every Monday at 10 AM UTC, the community votes together on the best memecoin plays across Solana, Base, and BNB Chain. Submit your picks, upvote the best, ride together.

## Install

```bash
git clone https://github.com/nirholas/memescope-monday.git
```

## Verify the install

Clone the repository and run its checks to confirm everything works on your machine:

```bash
git clone https://github.com/nirholas/memescope-monday.git
cd memescope-monday
bun install
cp .env.example .env.local   # set DATABASE_URL, BETTER_AUTH_SECRET, BETTER_AUTH_URL, NEXT_PUBLIC_URL
bun run db:migrate
bun run dev                  # http://localhost:3000
```

The project uses [Bun](https://bun.sh) (the lockfile is `bun.lockb`) and needs a PostgreSQL database.

Available commands:

| Command | Runs |
|---|---|
| `bun run build` | `NODE_OPTIONS='--max-old-space-size=8192' next build` |
| `bun run dev` | `next dev --turbopack` |
| `bun run lint` | `next lint` |
| `bun run start` | `next start` |
| `bun run test` | `node --test tests/*.test.ts` |
| `bun run mcp` | `bun run mcp/server.ts` (stdio MCP server) |

## Next steps

- [Examples](./examples.md) shows runnable snippets.
- The [README](https://github.com/nirholas/memescope-monday#readme) is the complete reference.
- Found a problem? [Open an issue](https://github.com/nirholas/memescope-monday/issues).
