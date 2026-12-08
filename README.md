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

```
src/
  app/             routes, layout
  components/ui/   shadcn/ui components (add via `bunx shadcn add <name>`)
  lib/             utils
  providers/       React context providers
  styles/          globals.css (Tailwind + shadcn theme tokens)
  env.js           env schema
```

Import alias: `~/*` → `src/*`.

## Notes

- `@shadcn/lint` rules apply to app code only; `src/components/ui/**` is exempt.
- New env vars: add to `src/env.js` and `.env.example`.
- Skip env validation (e.g. Docker builds): `SKIP_ENV_VALIDATION=1 bun run build`.
