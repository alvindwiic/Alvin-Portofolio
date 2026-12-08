# Alvin | Portfolio

Personal portfolio website of **Alvin**, an Information Systems student at Universitas Terbuka and aspiring frontend developer. It introduces who I am, shows the projects I've built, and makes it easy to get in touch.

**Live site:** https://alvin-portofolio-20jh.netlify.app/

## Built with

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) for development and builds
- Plain CSS with CSS variables (no UI framework)
- [Fontsource](https://fontsource.org/) for self-hosted fonts (Anton, Space Grotesk, Space Mono)
- Deployed on [Netlify](https://www.netlify.com/)

## What I practiced

- Splitting a page into typed React components (props, union types, optional fields)
- Keeping content in typed data files, separate from the UI
- Responsive layout with CSS grid and flexbox, from desktop down to phone width
- Keyboard focus styles, semantic HTML, and reduced-motion support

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
  components/   one folder-level file per section (Navbar, Hero, Projects, ...)
  data/         all text content: hero, projects, about, contact, tech stack
  types.ts      shared TypeScript types for the content
  main.tsx      app entry point
  index.css     global styles and design tokens (colors, fonts)
```

## Updating the content

All the text on the site lives in `src/data/`. To add a project, add one more entry to `src/data/projects.ts`. The card is generated automatically, and TypeScript will flag any missing or misspelled field.
