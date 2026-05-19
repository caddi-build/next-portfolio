# next-portfolio

A Caddi starter — a Spotlight-inspired personal portfolio built on
Next.js 15 with an MDX article archive, contact form, and the Pinpoints
feedback widget pre-wired.

## Get started

This template is meant to be scaffolded by Caddi:

```bash
caddi init --template=next-portfolio
```

That command:

- Clones this repo into a new GitHub repo on your connected org
- Creates `main`, `staging`, `dev` branches
- Wires up a Vercel project with the right env vars
- Triggers a first deploy
- Drops the Pinpoints widget on the staging URL so you can test it

## Local dev

```bash
pnpm install
pnpm dev
# → http://localhost:3000
```

## What's in the box

- **Home, articles, contact** routes ready to customize
- **MDX articles** at `/articles`, content lives in `content/articles/*.mdx`
- **`@caddi/forms-sdk`** wired to a `contact` form endpoint — the real
  Caddi form id is filled in by `caddi init`
- **`@caddi/pinpoints-sdk`** loaded conditionally per environment, per
  the flags in `caddi.json > pinpoints`
- **AGENTS.md** at the repo root — your AI agent reads this and uses
  the `caddi` CLI to deploy / manage env vars / act on feedback

## Configure

| File                     | Purpose                                                     |
| ------------------------ | ----------------------------------------------------------- |
| `caddi.json`             | Workspace, project, framework, env mapping, Pinpoints flags |
| `AGENTS.md`              | The contract your AI follows when shipping this site        |
| `.env.example`           | Document what env vars the site needs                       |
| `app/page.tsx`           | Bio + project grid — edit copy + branding here              |
| `content/articles/*.mdx` | MDX articles                                                |

## Deploy

Your AI agent does this for you, but the underlying commands:

```bash
caddi deploy                 # push current branch, deploy to its env
caddi env set KEY value      # set an env var on the active env
caddi promote staging prod   # promote a deploy through environments
caddi domains add acme.com   # attach a custom domain
```

See `caddi --help` for the full list.
