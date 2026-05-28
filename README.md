# React Virtualization Demo

A small React app for learning list virtualization. Step 1: render 100 movie-style cards in a 3-column grid **without** virtualization.

## Prerequisites

- Node.js 18+ (installed via Homebrew: `brew install node`)

## Commands

```bash
cd react-virtualization-demo
npm install    # first time only
npm run dev    # start dev server → open the URL shown in the terminal
```

## Project layout

- `src/App.jsx` — builds the list of 100 movies and renders the grid
- `src/components/MovieCard.jsx` — single card (poster placeholder + title/meta)

Next step when you're ready: add `@tanstack/react-virtual` or `react-window` to only render visible rows.
