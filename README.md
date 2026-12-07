# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Cybersecurity portfolio

A single-page portfolio for Ali Qasim Khundmiri Syed. Navigation scrolls to sections; project dialogs distinguish illustrative outlines from verified achievements. The contact form opens the visitor's email application and never claims delivery.

### Static GitHub Pages deployment

The public home page is prerendered. Export a standalone folder including the portfolio visual:

1. Install dependencies with `bun install` and run `bun run build`.
2. Keep the development site running in another terminal with `bun run dev`.
3. Run `bun scripts/export-pages.ts http://localhost:8080`. Outside Lovable, use the local address printed by the development server. An accessible published site origin also works.
4. Deploy `dist/github-pages/` as a GitHub Pages artifact. Set Settings → Pages → Source to GitHub Actions; use `actions/upload-pages-artifact` with `path: dist/github-pages`, then `actions/deploy-pages` with `pages: write` and `id-token: write` permissions.
5. Use the root-hosted repository `aliqasim54321.github.io` or a custom domain. A repository subpath such as `/portfolio/` needs additional asset/base-path configuration; this export targets the domain root.

The export contains `.nojekyll`, the visual, scripts, styles, favicon and sample PDF. No server is required. Generated output lives under the ignored `dist/` directory.

### Content to replace

- Profile photograph and the clearly marked placeholder PDF in `public/downloads/`.
- Verified employment roles, dates and achievements.
- Specific project repository URLs and verified project results.

Contact details are in `src/lib/portfolio.ts`. The supplied GitHub profile is normalized without activity-date filters.

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
