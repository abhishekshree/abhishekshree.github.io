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
- `npm ci` installs the dependencies pinned in `package-lock.json`.
- `npm run dev` starts the local site at `http://localhost:3000`.
- `npm run build` generates RSS and the sitemap, then builds the static site. GitHub Actions runs this command before deployment.

## Coding Style

Use two spaces, single quotes, no semicolons, and ES5 trailing commas. Prettier uses a 100-character print width. Name React component files in PascalCase, such as `ThemeSwitch.js`. Follow Next.js conventions for `page.js` and `layout.js`. Use the configured import aliases, such as `@/components/Link`.

## Testing and Review

The repository has no automated test suite, test naming convention, or coverage threshold. Run ESLint and Prettier on changed files, then run the production build.

```sh
npx eslint app/page.js
npx prettier --check app/page.js css/tailwind.css
npm run build
```

Check affected pages on mobile and desktop in both themes. For publishing changes, confirm that drafts stay out of the blog index, RSS feed, and sitemap.

## Commits and Pull Requests

Keep each commit focused. Use a lowercase type and an imperative summary, such as `fix: keep draft posts out of the sitemap`. Explain the reason for substantial changes in the commit body.

In pull requests, describe the change, link related issues, and list the checks you ran. Include desktop and mobile screenshots for layout changes.
