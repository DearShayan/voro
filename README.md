# Voro

Personal site built with **React 18**, **TypeScript** (strict), **Vite**, **React Router v6**, and **Tailwind CSS**.

Brand name **Voro** — short coined handle (vortex energy, four letters).

## Quick start

```bash
npm install
npm run dev
```

### MyAnimeList live sync (`/anime`)

The dev server exposes `GET /api/mal/sync/{username}` using [MAL API v2](https://myanimelist.net/apiconfig/references/api/v2) when configured:

1. Create a client at [myanimelist.net/apiconfig](https://myanimelist.net/apiconfig)
2. Copy `.env.example` → `.env` and set `MAL_CLIENT_ID` ( [`client_auth`](https://myanimelist.net/apiconfig/references/api/v2#section/Authentication/client_auth) — `X-MAL-CLIENT-ID` )
3. Restart `npm run dev` and open `/anime`

Without a client ID, the site falls back to reading your public list HTML (Windows dev only).

The anime page keeps the last successful sync in the browser and displays it immediately on later visits while refreshing it in the background.

Other scripts:

- `npm run build` — typecheck + production build
- `npm run preview` — preview the production build
- `npm run lint` — oxlint

## Structure

```
src/
  components/
    ui/           # Button, Card, Badge, ThemeToggle, PageTransition, Skeleton, Logo
    layout/       # Navbar, Footer, Layout, CornerSidebar
    home/         # Hero, About, Skills, Games, Contact
    anime/        # MalProfile (MAL sync UI)
    projects/ discord/ seo/
  data/           # games, projects, discord, site, mal
  hooks/          # useTheme, useDeferredData, useLanyard
  lib/            # cn, theme, mal sync helpers
  pages/          # Route pages
  types/          # Shared TypeScript interfaces
vite/             # Dev-only MAL API middleware
```

## Design system

Tokens live in `tailwind.config.ts`.

Theme uses Tailwind `darkMode: "class"`. Preference is stored in `localStorage` (`voro-theme`).

## Adding content

Edit the data modules under `src/data/`:

- `games.ts` — home games shelf
- `projects.ts` — projects grid
- `site.ts` — name, socials, contact
- `mal.ts` — MAL username for `/anime`

## Routes

| Path | Page |
|------|------|
| `/` | Home (sections: about, skills, games, contact) |
| `/anime` | MyAnimeList profile + list |
| `/projects` | Projects |
| `/discord` | Discord card |
| `/404` | Not found |