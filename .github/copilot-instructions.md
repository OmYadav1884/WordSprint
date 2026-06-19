Build, test, and lint commands

- Install deps: npm install
- Dev server: npm run dev (Astro dev at http://localhost:4321 by default)
- Build production: npm run build (outputs to ./dist/)
- Preview built site: npm run preview
- Astro CLI: npm run astro -- <args> (e.g. npm run astro -- --help)
- Node: project expects Node >=22.12.0 (see package.json)
- Tests/lint: none configured. Use `astro check` via the Astro CLI for basic checks: npm run astro -- check

High-level architecture

- Framework: Astro (static/site-first), with React used as an island renderer via @astrojs/react.
- Entry points: src/pages/*.astro produce routes; src/layouts contains page layouts (BaseLayout.astro).
- UI components: src/components contains a mix of .astro components (server-rendered) and React islands (.tsx) mounted client-side.
- React islands: imported into .astro pages and hydrated with client directives (e.g. client:visible).
- Styling: global layout styles live in layouts; many components use local styles, including CSS Modules for React islands.
- Static assets: public/ — place images, favicons, and other static files here.

Key conventions and patterns

- Naming
  - React component files that use a CSS module should have a sibling .module.css (e.g. WordCountInput.tsx + WordCountInput.module.css).
  - Import the module with `import styles from './Component.module.css'` and apply via className={styles.foo}.

- React islands
  - Hydration is done via Astro client directives on the component when used in a page (e.g. <WordCountInput client:visible />).
  - Keep islands small and focused; stateful behavior and event handlers live in the .tsx file.

- Layout and page title
  - BaseLayout.astro accepts a `title` prop to set <title>. Pass a descriptive title from pages (index.astro shows usage).

- Fonts and visual identity
  - Header.astro imports Playfair Display and contains the site title styling and SVG pen nib. Keep typographic styles in components or layouts.

- Accessibility
  - Form controls include labels and aria attributes (follow existing patterns when adding inputs).

- Build verification
  - Run npm run build locally to verify changes compile with Astro/Vite. The repo builds quickly and produces static routes in ./dist/.

Files of interest (short list)

- src/pages/index.astro — home page wiring (imports BaseLayout + WordCountInput island)
- src/layouts/BaseLayout.astro — document template, global styles
- src/components/Header.astro — site header, title, tagline, and pen SVG
- src/components/WordCountInput.tsx — React island example (client:visible) and its CSS module

AI-assistant-specific notes

- When adding new interactive components prefer using React islands for client behavior.
- Prefer CSS Modules for island-scoped styles to avoid global collisions.
- Keep server-rendered visual elements in .astro files; move only eventful UI to .tsx islands.

MCP servers

Would you like help configuring any MCP servers for this web project (Playwright, Lighthouse, or other testing/visual regression runners)?

Summary

Created .github/copilot-instructions.md with project commands, architecture overview, and repository-specific conventions. Want any adjustments or extra coverage (tests, lint, CI config, or MCP server setup)?
