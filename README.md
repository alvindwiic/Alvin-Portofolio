# Alvin | Portfolio

Personal portfolio website of **Alvin Dwi Cahyo**, an Information Systems student at Universitas Terbuka and aspiring frontend developer. It introduces who I am, shows the projects I've built, and makes it easy to get in touch.

**Live site:** https://alvindwicahyo-portofolio.netlify.app

## Features

- **English / Indonesian** language switch. English is the default, and the visitor's choice is remembered.
- **ID card hero**: a 3D tilt card that follows the cursor, floats, and flips to show contact links.
- **Motion**: intro screen, scroll-triggered reveals, a scrolling tech strip, and hover effects. Everything respects the "reduce motion" setting of the visitor's system.
- **Logos** for technologies and social links, using react-icons.
- **Responsive** from small phones to wide desktop screens.
- **Accessible**: semantic HTML, visible keyboard focus, alt text, and labelled controls.

## Built with

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) for development and builds
- Plain CSS with CSS variables (no UI framework)
- [react-icons](https://react-icons.github.io/react-icons/) for logos
- [Fontsource](https://fontsource.org/) for self-hosted fonts (Anton, Space Grotesk, Space Mono)
- Deployed on [Netlify](https://www.netlify.com/)

## What I practiced

- Splitting a page into typed React components (props, union types, optional fields)
- Keeping all content in typed data files, separate from the UI, with a compile-time check that every text exists in both languages
- React context and a custom hook for the language switch
- Scroll-based reveals with `IntersectionObserver`, plus CSS 3D transforms for the card
- Responsive layout with CSS grid, flexbox, `clamp()`, and container queries

## Run it locally

```bash
npm install
npm run dev
```

Then open the address shown in the terminal (usually http://localhost:5173).

Other commands:

```bash
npm run build     # type-check and create the production build in dist/
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  components/   UI sections (Navbar, Hero, ProfileCard, Projects, About, ...)
  data/         all text content, in English and Indonesian
  i18n/         language context, provider, and the translations map
  icons.ts      technology and social logos
  types.ts      shared TypeScript types for the content
  main.tsx      app entry point
  index.css     global styles and design tokens (colors, fonts, spacing)
```

## Updating the content

All the text on the site lives in `src/data/`. Each file has an `en` and an `id` block, and TypeScript flags any missing or misspelled field. To add a project, add one entry to `src/data/projects.ts` and its text in both languages.
