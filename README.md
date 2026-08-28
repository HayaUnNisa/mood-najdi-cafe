# Mood Najdi Cafe — Website

A multi-page website for **Mood Najdi Cafe** (مزاج نجدي), built with React, TypeScript, Tailwind CSS, Vite, and React Router.

## Pages

- **Home** — hero, story/about section, highlights, call to action
- **Menu** — full categorized menu (cold drinks, hot coffee, Najdi specialties, cakes, bakery) with English + Arabic names, prices in SR, and calories
- **Gallery** — photo grid of the cafe's interior and storefront with a lightbox
- **Contact** — location, hours, phone/email, social links, map embed, and a contact form

## Getting Started

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`.

## Build for Production

```bash
npm run build
npm run preview
```

The production build is output to `dist/`.

## Project Structure

```
src/
  assets/        cafe photos (menu board, interior, storefront)
  components/    Navbar, Footer, Layout, SectionHeading, MenuItemCard, ScrollToTop
  data/menu.ts   structured menu data (categories, items, prices, kcal)
  pages/         Home, Menu, Gallery, Contact, NotFound
  App.tsx        route definitions
  main.tsx       app entry point
  index.css      Tailwind directives + global styles
```

## Customizing

- **Menu items/prices**: edit `src/data/menu.ts`.
- **Colors/fonts**: edit `tailwind.config.js` (the `najdi`, `gold`, and `sand` color palettes, and `display`/`sans`/`arabic` font families).
- **Contact info & hours**: edit `src/pages/Contact.tsx` and `src/components/Footer.tsx`.
- **Photos**: replace the images in `src/assets/`.
