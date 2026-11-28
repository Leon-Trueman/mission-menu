# LT // Mission Menu

An interactive portfolio for **Leon Trueman Tambunan** (Web Developer · Laravel, PHP, MySQL), built like a video game menu. It is slot #02 of the main portfolio at [leon-trueman.vercel.app](https://leon-trueman.vercel.app), and it also works on its own.

## Concept

The visitor lands on a game-style main menu with four entries:

| Menu | Hash | What it shows |
| --- | --- | --- |
| **Missions** | `#missions` | Two real projects as mission dossiers: NeverBux (live client project, freelance) and the Planet Cellular thesis (Grade A, 2026). Each links to its full case study on the main portfolio. |
| **Skills** | `#skills` | Leon's stack as "loadout" cards per category. Each item states where it comes from (a project or a LEPKOM course). No levels, no made-up numbers. |
| **About** | `#about` | A phone-style chat: a neutral operator asks, Leon answers with plain facts (degree, GPA, base, availability). |
| **Comms** | `#comms` | Email (with a copy button), GitHub, LinkedIn, the CV PDF and the main portfolio. No form. |

A neutral **operator** narrates in short lines. There are no game characters.

Visual identity: black, red (`#E11D2E`) and white; diagonal cuts; Anton for display type and JetBrains Mono for everything else. All colors and fonts are Tailwind tokens in [`tailwind.config.js`](tailwind.config.js).

## Stack

- Vite 6 + React 18 + TypeScript
- Tailwind CSS 3
- Fonts: [`@fontsource/anton`](https://fontsource.org/fonts/anton) and [`@fontsource/jetbrains-mono`](https://fontsource.org/fonts/jetbrains-mono), self-hosted (latin subset only), SIL Open Font License 1.1
- Web Audio API for all sounds (no audio files)
- No images, videos or audio files in the repo. The only static files are `public/favicon.svg` (hand-written SVG) and `public/robots.txt`.

## Architecture

```
src/
  App.tsx                 route state, hash + history handling, transition overlay, global keys
  main.tsx                fonts + CSS entry
  data/content.ts         all copy and facts (single source of truth)
  lib/
    route.ts              hash <-> route parsing
    transition.ts         slash wipe (Web Animations API), fade under reduced motion
    sfx.ts                synthesized UI sounds + mute store
    motion.ts             prefers-reduced-motion helpers
  components/
    Boot.tsx              boot log overlay (once per session, skippable)
    MainMenu.tsx          the game menu (roving focus, arrow keys)
    Hero.tsx              left-side art: optional duotone photo or abstract "LT" composition
    Hud.tsx               key hints and the sound toggle
    ScreenFrame.tsx       shared layout for sub-screens (back, title, operator line)
    screens/              Missions, Skills, About, Comms
```

### Routing and the Back button

Each screen has its own hash (`#missions`, `#skills`, `#about`, `#comms`; empty hash = main menu).

- Opening a screen from the menu calls `history.pushState`, so the browser Back button returns to the menu.
- Back / Esc inside a screen calls `history.back()` when the entry was pushed by the app. If the screen was opened by a deep link, it uses `history.replaceState` to drop the hash instead, so the visitor never leaves the site.
- `popstate` and `hashchange` both feed the same `transitionTo()` function, so Back, Forward and hand-edited hashes all animate the same way.

### Transition

`lib/transition.ts` animates three full-screen layers (ink, white, red) with the Web Animations API:

1. **In (250 ms):** each layer's `clip-path` goes from a zero-width slanted band at the right edge to a band that covers the viewport. The ink and white layers start 30–60 ms earlier, so a thin black/white edge leads the red slash.
2. **Swap:** while the screen is fully covered, React renders the new screen (`flushSync`) and focus moves to its title (or back to the menu item).
3. **Out (250 ms):** the band leaves to the left; the red layer goes first and the under-layers trail.

Total about 500 ms. Requests that arrive during a wipe are merged: the loop always ends on the latest route.

With `prefers-reduced-motion: reduce` the wipe becomes a short black fade (2 × 120 ms) and the boot screen is skipped.

### Audio

`lib/sfx.ts` builds every sound from oscillators:

| Sound | When | Recipe |
| --- | --- | --- |
| select | selection moves | square blip, 1200 → 1600 Hz, 45 ms |
| confirm | a menu entry opens, email copied | triangle 660 → 880 Hz, then square 1320 → 1760 Hz |
| back | leaving a screen | triangle 700 → 260 Hz, 120 ms |

Sound is **muted by default**. The `AudioContext` is only created when the visitor turns sound on (a user gesture), so there are no autoplay warnings. The mute state is a small external store read with `useSyncExternalStore`.

### Hero image (optional)

If `public/hero.jpg` exists at build time, the menu shows it in red/black duotone (SVG `feColorMatrix` + `feComponentTransfer`) with a diagonal cut. Without it, the menu shows an abstract composition: diagonal red/black/white bands and a giant "LT". The check runs in `vite.config.ts`, so a missing file never causes a 404.

## Keyboard controls

| Key | Main menu | Screens |
| --- | --- | --- |
| ↑ ↓ (or ← →) | move selection | switch mission (Missions tabs) |
| Home / End | first / last entry | |
| Enter / Space | open entry | activate the focused button or link |
| Esc | | back to the menu |
| M | sound on / off | sound on / off |
| Tab | standard focus order | standard focus order |
| any key / click | skip boot | |

Focus is always visible (white outline + red ring).

## Embedding

`vercel.json` sends:

```
Content-Security-Policy: frame-ancestors 'self' https://leon-trueman.vercel.app http://localhost:3000
```

so the main portfolio (and its local dev server) can show Mission Menu in its click-to-load iframe. No `X-Frame-Options` header is set on purpose (it would override the CSP allow-list).

## Development

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # tsc + vite build -> dist/
npm run preview   # serve dist/ on http://localhost:4173
```

## Credits

- Based on [FerrelHD/Persona](https://github.com/FerrelHD/Persona), used with permission. The menu, slash-wipe transition, controller-style HUD and Web Audio ideas come from that project. All of its third-party art, video, audio, fonts and names were removed; the screens and content were rewritten for Leon.
- Fonts: Anton (Vernon Adams) and JetBrains Mono (JetBrains), both SIL Open Font License 1.1, via Fontsource.

## License

Not set yet. The base code belongs to FerrelHD; a license will be added once agreed.
