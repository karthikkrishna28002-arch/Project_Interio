# MUI eCommerce Starter

A Vite + React + MUI + React Router + React-Toastify + SASS starter aligned to an interior eCommerce landing design.
Images are mocked via https://picsum.photos.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Structure

- `src/components/atoms`: Small reusable elements (buttons, inputs)
- `src/components/molecules`: Composite components (cards)
- `src/components/organisms`: Larger UI blocks (navbar, footer, hero)
- `src/components/layout`: App shell
- `src/pages`: Route pages
- `src/styles`: SCSS with variables + global styles
- `src/utils/mockData.js`: Mock categories & products
- `src/hooks/useCart.js`: Minimal cart with localStorage
