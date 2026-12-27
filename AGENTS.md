# Portfolio frontend

Use React with TypeScript, Vite, and Tailwind CSS. Run commands from the
project root. Use npm and commit package-lock.json with dependency changes.

## Where code belongs

- `index.html` holds metadata and the initial theme selection before paint.
- `src/main.tsx` mounts React and imports the global stylesheet once.
- `src/App.tsx` composes the page and owns the current section. Keep the
  navigation mounted across section changes.
- `src/components/Navbar/` owns the header, desktop links and mobile
  disclosure. Put component-specific parts beside `Navbar.tsx`. Move a
  control to `src/components/ui/` when another feature needs it.
- `src/sections/` is for page content. Create one component per section
  as content arrives, e.g. `src/sections/Projects.tsx`. Keep project cards
  beside their section until shared. Replace the temporary section heading
  in App with the real section and preserve its fragment ID.
- `src/data/portfolio.ts` holds public navigation labels, IDs, and contact
  destinations. Put longer collections in separate typed modules such as
  `src/data/projects.ts`. Keep JSX and event handlers in components.
- `src/hooks/` holds reusable React behavior such as theme persistence.
  Keep single-component UI state local. Put standalone pure helpers in
  `src/lib/` when needed.
- Import images from `src/assets/`. Use `public/` for stable URLs such as
  the site icon. Replace the placeholder mark in both the header and tab.

Create folders as needed. Use PascalCase for component files, camelCase for
hooks and data modules, and relative imports. Keep types with their owner.

## Styling and snippets

- Define palette and dimension values in `src/styles/tokens.css`. Assign
  semantic variables for both themes and expose them through Tailwind's
  `@theme inline`. Use semantic utilities in JSX, for example
  `className="bg-surface text-foreground"`. Change shared values here
  instead of repeating color literals or dark-mode branches.
- `src/styles/index.css` imports Tailwind, local fonts and tokens. Keep
  document defaults and global focus styles there. Prefer Tailwind utilities
  for layout. Put specialized CSS beside the component that uses it.
- Adapt incoming JSX snippets in the owning component. Extract their data
  into the relevant data file and map their styles to existing tokens.
  Keep DOM subscriptions inside effects with cleanup.

## Navigation and checks

Use one navigation list for both layouts. For example, adding
`{ id: 'writing', label: 'Writing' }` in `src/data/portfolio.ts` requires
a matching `#writing` destination in App. Keep links keyboard accessible,
label icon buttons, and indicate the current section with `aria-current`.
Keep the initial theme and theme hook in sync when changing storage or defaults.

Run `npm ci` on a fresh checkout and `npm run dev` during development.
Before handing off, run `npm run lint` and `npm run build`. Check narrow
and wide layouts, keyboard focus, mobile menu dismissal, fragment history,
and both themes after reload. Use `npm run preview` to check the built app.
