# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start dev server at http://localhost:5173
npm run build    # type-check + production build (output: dist/)
npm run preview  # preview production build locally
```

> Node.js is installed at `/opt/homebrew/bin/node`. If `npm` is not in PATH, use `/opt/homebrew/bin/npm`.

## Stack

- **Vite 5 + React 18 + TypeScript** — no backend, purely client-side
- **Tailwind CSS v3** with a custom palette (see `tailwind.config.ts`)
- **React Router v6** — hash-free browser routing

## Architecture

### Data layer
All content lives in `src/data/chengyu.ts` — a typed array of 25 `Chengyu` objects. No API calls. The `Chengyu` type is in `src/types/index.ts`.

To add a proverb: append a new entry to `chengyuList` in `src/data/chengyu.ts` with the next sequential `id`.

### Routing (`src/App.tsx`)
| Route | Page |
|---|---|
| `/` | `HomePage` — daily chengyu hero + search + featured grid |
| `/browse` | `BrowsePage` — full grid, search via `?q=`, filter by difficulty/tag |
| `/detail/:id` | `DetailPage` — full story, example, related, prev/next nav |
| `/quiz` | `QuizPage` — 10-question multiple choice, scored |

### Key hooks
- `useDailyChengyu` — deterministic daily pick: `Date.now() / 86400000 % length`
- `useQuiz` — quiz state machine (`idle → active → complete`); 10 random questions, 4 choices each

### Color palette
Defined in `tailwind.config.ts` as custom colors: `ink`, `vermilion`, `deep-red`, `gold`, `parchment`, `rice`, `brushgray`, `jade`. Use these rather than generic Tailwind colors to keep the Chinese aesthetic consistent.

### Custom CSS (`src/index.css`)
- `.paper-grid` — calligraphy practice grid background (田字格) used on character tiles
- `.brush-link` / `.brush-link::after` — animated red underline on hover
- `.card-lift` — lift + shadow on hover

### Fonts (loaded via Google Fonts in `index.html`)
- `Noto Serif SC` → `font-serif` — all Chinese characters
- `Cinzel` → `font-display` — English headings
- `Inter` → `font-sans` — body text
