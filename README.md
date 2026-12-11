# My personal website

The source of https://danielagg.com: a landing page, a blog, and a list of lessons learned. It is built with Astro and Tailwind CSS.

## Pages

| Route                 | What it shows                                                                   |
| --------------------- | ------------------------------------------------------------------------------- |
| `/`                   | Landing page: what I do, a work highlight, open source projects, about, contact |
| `/blog`               | All published blog posts, newest first                                          |
| `/blog/<slug>`        | One blog post                                                                   |
| `/experience-nuggets` | Short lessons, in AI, philosophical and technical groups                        |
| `/projects`           | Open source projects (still in the old design)                                  |
| `/rss.xml`            | RSS feed of the blog                                                            |

## Stack

- [Astro](https://astro.build) with TypeScript in strict mode, MDX and sitemap.
- [Tailwind CSS 4](https://tailwindcss.com). There is no `tailwind.config`: the theme lives in CSS.
- [Bun](https://bun.sh) as the package manager and script runner.
- IBM Plex Mono and VT323 through Astro's Fonts API. The first build downloads them from Fontsource, so it needs network access.

## Getting started

```sh
bun install
bun run dev
```

The dev server runs at http://localhost:4321.

## Commands

| Command                | What it does                       |
| ---------------------- | ---------------------------------- |
| `bun run dev`          | Start the dev server               |
| `bun run build`        | Build the site into `dist/`        |
| `bun run preview`      | Serve the build from `dist/`       |
| `bun run check`        | Type-check with Astro              |
| `bun run typecheck`    | Type-check with `tsc --noEmit`     |
| `bun run lint`         | Lint with ESLint                   |
| `bun run format`       | Format all files with Prettier     |
| `bun run format:check` | Check formatting without changes   |
| `bun run spell`        | Spell-check the source with CSpell |

## Where things are

```text
src/
├── components/landing/   Landing page sections and shared header, footer and headings
├── content/              Markdown content: blog, projects, experience-nuggets
├── data/landing.ts       Landing page copy: nav, services, job history, contact
├── layouts/
│   ├── Landing.astro     HTML shell for the new design
│   ├── Page.astro        Header, footer and container for content pages
│   ├── BlogPost.astro    One blog post
│   └── Main.astro        Old design, still used by /projects
└── styles/
    ├── landing.css       Palette, fonts and base styles of the new design
    └── prose.css         Styles for rendered markdown
```

## Content

- **Blog posts** live in `src/content/blog`. Set `isDraft: true` in the frontmatter to hide a post from `/blog`.
- **Projects** live in `src/content/projects`. The number at the start of the file name sets the order. The landing page lists only projects with a `liveUrl`.
- **Experience nuggets** live in `src/content/experience-nuggets`, in the `ai`, `philosophical` and `technical` folders. The file name number sets the order here too.

The collection schemas are in `src/content.config.ts`.
