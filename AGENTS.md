# personal-website-2025

## Stack

- **Runtime**: Bun (lockfile is `bun.lockb`, use `bun` not `npm`)
- **Framework**: Astro 7.4 + TypeScript (strict mode)
- **Styling**: Tailwind CSS 4 (`@import "tailwindcss"` syntax, no `tailwind.config`)
- **Landing page** (`/`): terminal design with its own layout (`src/layouts/Landing.astro`), stylesheet (`src/styles/landing.css`, palette in `@theme`), components (`src/components/landing/`) and copy (`src/data/landing.ts`). Other pages still use the old `Main` layout and `global.css`.
- **Content**: Astro content collections — blog, projects, philosophical/technical experience nuggets (md/mdx)

## Commands

| Command                | What                                 |
| ---------------------- | ------------------------------------ |
| `bun install`          | install deps                         |
| `bun run dev`          | dev server                           |
| `bun run build`        | production build → `dist/`           |
| `bun run preview`      | preview production build             |
| `bun run lint`         | run ESLint across the project        |
| `bun run check`        | run Astro type checking              |
| `bun run typecheck`    | run `tsc --noEmit`                   |
| `bun run format`       | format all files with Prettier       |
| `bun run format:check` | check formatting without writing     |
| `bun run spell`        | spell-check source files with cspell |

## Content

- Blog posts use `isDraft: true` in frontmatter to hide from `/blog` listing.
- Blog sorted by `pubDate` descending. Projects sorted by numeric filename prefix (see `src/utils/sortByFilePath.ts`).
- Collection schemas defined in `src/content.config.ts`.

## Gotchas

- Generated types live in `.astro/` (gitignored). Run `bun run dev`, `bun run build`, or `bun run check` to regenerate after content changes.
- Old pages use the Inconsolata font from `public/fonts/`. The landing page uses IBM Plex Mono and VT323 through Astro's Fonts API (`fonts` in `astro.config.mjs`): the build downloads them from Fontsource, so it needs network access the first time.
- The landing page sets `role="list"` on styled lists on purpose (Safari drops list semantics otherwise); ESLint's `no-redundant-roles` allows it.
- VS Code recommended extensions: `astro-build.astro-vscode`, `unifiedjs.vscode-mdx`, `dbaeumer.vscode-eslint`, `esbenp.prettier-vscode`.
- `.vscode/settings.json` configures format-on-save with Prettier and auto-fix for ESLint.
- No CI/CD workflow present.
