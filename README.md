# 🐍 Snake — MrCargon Arcade

A classic Snake game. **Play it online, install it as an app, or download it.**
This is a self-contained *spoke* repo in the MrCargon portfolio's hub-and-spoke
games architecture — it has zero external dependencies (vanilla ES6 modules) and
deploys to GitHub Pages with no build step.

## ▶️ Play

- **Online:** https://mrcargon.github.io/game-snake/
- **Embedded:** appears in the Games section of the [portfolio hub](https://mrcargon.github.io/) via `<iframe>`.

## 📲 Install as an app (free, no app store)

Open the online link, then:
- **iPhone/iPad (Safari):** Share → *Add to Home Screen*
- **Android (Chrome):** ⋮ menu → *Install app* / *Add to Home Screen*
- **Desktop (Chrome/Edge):** install icon in the address bar

It installs as a PWA — runs full-screen and works offline (cached by `sw.js`).

## ⬇️ Download

Grab a zipped copy from the [Releases](../../releases) page. To run it locally,
serve the folder (ES6 modules don't load over `file://`):

```bash
cd game-snake
python -m http.server 8000   # then open http://localhost:8000
```

## 🎮 Controls

- **Arrow keys / WASD** — move
- **Swipe** — move (touch devices)
- **Space / P** — pause

## 🧱 How this fits the architecture

| Stage | Mechanism | Cost |
|-------|-----------|:----:|
| Play online | GitHub Pages (root of `main`) | $0 |
| Install on phone | PWA (`manifest.webmanifest` + `sw.js`) | $0 |
| Download | GitHub Releases zip | $0 |
| Embed in hub | `<iframe src="https://mrcargon.github.io/game-snake/">` | $0 |

The game is **dual-boot** (`snake-loader.js`): the same code runs standalone here
*and* embedded in the portfolio. Standalone mode is triggered by
`window.__SNAKE_STANDALONE = true` in `index.html`.

## 📁 Files

```
index.html              PWA + Pages entry point (sets standalone flag)
snake-loader.js         dual-boot loader (standalone vs embedded)
SnakeGame.js            game logic (NASA "Power of 10" compliant)
SnakeGame.css           styles
manifest.webmanifest    PWA install manifest
sw.js                   offline service worker
icon.svg                app icon
.github/workflows/      auto-deploy to Pages on push
```

## 📜 License

MIT © 2026 Andrejs K (MrCargon)
