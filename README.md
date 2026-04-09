# Lina's Crochet

A modern, single-page website showcasing Lina's handmade crochet artwork, diverse art practice, and home-based classes.

## Features

- **Introduction** — Lina's story: 35+ years across crochet, Warli art, mural work, woollen knits, and dry botanical arrangements
- **Gallery** — A curated grid of her latest handcrafted works with hover animations
- **Classes & Contact** — Details on home-based classes and a contact form

## Tech Stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) for bundling and dev server
- [Tailwind CSS v4](https://tailwindcss.com/) for styling
- [Framer Motion](https://www.framer.com/motion/) for animations
- [pnpm workspaces](https://pnpm.io/workspaces) monorepo

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [pnpm](https://pnpm.io/) v9+

```bash
npm install -g pnpm
```

### Install dependencies

```bash
pnpm install
```

### Run the development server

```bash
pnpm --filter @workspace/linas-crochet run dev
```

The site will be available at `http://localhost:<PORT>` (the port is read from the `PORT` environment variable; set it yourself locally if needed, e.g. `PORT=5173`).

```bash
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/linas-crochet run dev
```

### Build for production

```bash
pnpm --filter @workspace/linas-crochet run build
```

Output is written to `artifacts/linas-crochet/dist/public/`.

### Typecheck

```bash
pnpm run typecheck
```

## Project Structure

```
artifacts/
  linas-crochet/          # The website artifact
    src/
      App.tsx             # Single-page layout (all sections)
      index.css           # Theme variables and Tailwind config
      assets/             # Generated artwork images
    package.json
    vite.config.ts
lib/                      # Shared workspace libraries
scripts/                  # Utility scripts
```

## Customisation

- **Content** — Edit `artifacts/linas-crochet/src/App.tsx` to update copy, gallery items, class listings, and contact details.
- **Theme** — Colour palette and typography are defined via CSS custom properties in `artifacts/linas-crochet/src/index.css`.
- **Images** — Replace or add images under `artifacts/linas-crochet/src/assets/` and update the imports in `App.tsx`.

## License

Personal/portfolio use. All artwork images belong to Lina.
