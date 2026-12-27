![Deploy to GitHub Pages](https://github.com/abhishekshree/abhishekshree.github.io/actions/workflows/node-js.yml/badge.svg)

# abhishekshree.github.io

Personal portfolio and blog built with [Next.js](https://nextjs.org/) (static export), [Tailwind CSS](https://tailwindcss.com/), and [MDX](https://mdxjs.com/). Deployed via GitHub Actions to [abhishekshree.github.io](https://abhishekshree.github.io).

## Run locally

From the repository root, start the development server.

```sh
nvm use
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Changes appear as you save files. Press Ctrl+C to stop the server.

### First run or missing Node.js

This project uses Node.js 22 and pnpm 12.31.0. If your terminal cannot find `node` or `nvm`, load nvm in the current shell. If `~/.nvm/nvm.sh` is missing, [install nvm](https://github.com/nvm-sh/nvm#installing-and-updating) first.

```sh
export NVM_DIR="$HOME/.nvm"
. "$NVM_DIR/nvm.sh"
nvm install
npm install --global pnpm@12.31.0
pnpm install --frozen-lockfile
pnpm dev
```

`nvm install` reads the Node.js version from `.nvmrc`. If you need to load nvm every time you open a terminal, add the first two lines to `~/.zshrc` or `~/.bashrc`.

### Production build

Run `pnpm install --frozen-lockfile` after pulling dependency changes. Run `pnpm build` to generate the RSS feed, sitemap, and static site in `out/`.
