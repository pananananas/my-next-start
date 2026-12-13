# ewoj next start

Minimal Next.js starter.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) + [React 19](https://react.dev)
- [TypeScript 6](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com) (React Aria base) + [lucide](https://lucide.dev) icons
- [next-themes](https://github.com/pacocoursey/next-themes) dark mode (follows system)
- [Geist](https://vercel.com/font) Sans + Mono fonts
- [@t3-oss/env-nextjs](https://env.t3.gg) + [Zod 4](https://zod.dev) env validation
- [ESLint 9](https://eslint.org) + [@shadcn/lint](https://github.com/shadcn-ui/lint) design-system rules, [Prettier](https://prettier.io)

## Getting started

```bash
bun install
cp .env.example .env
bun dev
```

## Scripts

| Script                 | Does                             |
| ---------------------- | -------------------------------- |
| `bun dev`              | Dev server                       |
| `bun run build`        | Production build                 |
| `bun run preview`      | Build + start                    |
| `bun run check`        | Lint + typecheck                 |
| `bun run lint:fix`     | Lint with autofix                |
| `bun run format:write` | Format with Prettier             |

## Structure

Inside src/:

```
app/                           # routing only, keep thin
  (<group>)/
    layout.tsx
    <route>/
      page.tsx                 # server component → module query
      _components/             # UI used only by this route
  api/
    <feature>/route.ts         # route handlers (streaming, webhooks, client fetching)
modules/
  <feature>/
    schemas/                   # zod, shared by client and server
    const/  errors/
    server/                    # import "server-only"
      services/                # one use case per file
      data/                    # data access (fixtures/in-memory until a DB exists)
      actions.ts               # "use server" -> service
      queries.ts               # reads for server components
    client/
      hooks/
      components/              # UI shared by more than one route
    index.ts                   # client-safe exports only
    server.ts                  # server-only exports
core/                          # cross-cutting: action wrapper, errors, logger
clients/                       # external API clients
components/
  ui/                          # shadcn primitives
providers/                     # React context providers
lib/                           # small generic helpers
styles/
env.js                         # env schema
```

Import alias: `~/*` → `src/*`.

### Conventions

- `app/` composes modules; business logic lives in `modules/<feature>/server/services`.
- Server components read through `queries.ts`; mutations go through `actions.ts`.
- Never import `server.ts` or `server/*` from client code; `index.ts` must stay client-safe.
- Promote route `_components` to `modules/<feature>/client/components` (or `components/`) once a second route uses them.

## Notes

- `@shadcn/lint` rules apply to app code only; `src/components/ui/**` is exempt.
- New env vars: add to `src/env.js` and `.env.example`.
- Skip env validation (e.g. Docker builds): `SKIP_ENV_VALIDATION=1 bun run build`.
