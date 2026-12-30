# amineshx

Personal portfolio of Amine Charef: one person, multiple modes. Visitors choose which side to see (web development or cybersecurity) and can switch at any time. Each mode has its own route, content and theme.

Live at [amineshx.netlify.app](https://amineshx.netlify.app).

## Stack

React, TypeScript, Vite, Tailwind CSS, Motion and React Router.

## Commands

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build to dist/
npm run lint
npm run preview  # serve the production build
```

## Editing content

| What | Where |
| --- | --- |
| Skills, projects, experience, awards, theme colors | `src/data/modes/index.ts` |
| Name, email, location, social links | `src/data/person.ts` |
| Landing page and contact text | `src/locales/en.ts` |
| Link preview text and image | `index.html`, `public/og.png` |

## Adding a mode

Add an object to the `modes` array in `src/data/modes/index.ts`. Its landing card, route and switcher entry are generated from it. To use a new artwork style, also add it to the `artwork` type and to `src/components/ui/ModeArtwork.tsx`.

Sections without content (awards, education) are hidden automatically.

## Deployment

Netlify builds the site with `npm run build` and publishes `dist`. `public/_redirects` sends every path to `index.html` so that mode URLs work when opened directly.
