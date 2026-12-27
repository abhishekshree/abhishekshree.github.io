# Repository Guidelines

## Project Structure

This portfolio and blog uses the Next.js App Router. GitHub Pages serves the static export from `out/`. Keep routes compatible with static builds.

- Define routes in `app/`. For example, edit `app/page.js` for the homepage and `app/work/page.js` for the work timeline.
- Keep reusable React components in `components/`, page layouts in `layouts/`, and shared styles in `css/tailwind.css`.
- Write posts in `data/blog/`. Use `data/projectsData.js` for projects and `data/siteMetadata.json` for site settings. Store public assets in `public/`.
- Look in `lib/` for MDX and tag handling. The scripts in `scripts/` generate the RSS feed and sitemap.

## Build and Development

Run commands from the repository root.

- `nvm use` selects Node.js 22 from `.nvmrc`.
- `pnpm install --frozen-lockfile` installs the dependencies pinned in `pnpm-lock.yaml`.
- `pnpm dev` starts the local site at `http://localhost:3000`.
- `pnpm build` generates RSS and the sitemap, then builds the static site. GitHub Actions runs this command before deployment.

## Coding Style

Use two spaces, single quotes, no semicolons, and ES5 trailing commas. Prettier uses a 100-character print width. Name React component files in PascalCase, such as `ThemeSwitch.js`. Follow Next.js conventions for `page.js` and `layout.js`. Use the configured import aliases, such as `@/components/Link`.

## Testing and Review

The repository has no automated test suite, test naming convention, or coverage threshold. Run ESLint and Prettier on changed files, then run the production build.

```sh
pnpm exec eslint app/page.js
pnpm exec prettier --check app/page.js css/tailwind.css
pnpm build
```

Check affected pages on mobile and desktop in both themes. For publishing changes, confirm that drafts stay out of the blog index, RSS feed, and sitemap.

## Commits and Pull Requests

Keep each commit focused. Use a lowercase type and an imperative summary, such as `fix: keep draft posts out of the sitemap`. Explain the reason for substantial changes in the commit body.

In pull requests, describe the change, link related issues, and list the checks you ran. Include desktop and mobile screenshots for layout changes.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
