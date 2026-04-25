# Niharika & Hemanth — Wedding Invitation

A South Indian traditional wedding invitation website, hand-crafted as a fast, fully static Vite project. Built for the Gajula family wedding on **01 May 2026** at Laxmi Venkataramana Garden & Function Hall, Amangal.

> శ్రీరస్తు · శుభమస్తు · అవిఘ్నమస్తు

## ✨ Features

- **Bilingual** — English + Telugu side-by-side throughout
- **Custom SVG art** — Ganesh, mandapam (temple arch), kalasam, mango-leaf toran, lotus dividers, rangoli, and a generated QR pattern. Zero stock images.
- **Live countdown** to the muhurtham (10:59 AM IST, 1 May 2026, Karkataka Lagnam)
- **Scroll-triggered reveal animations** via `IntersectionObserver`
- **Optional ambient music** — soft drone synthesized via Web Audio API, no audio files to ship
- **QR code + Google Maps button** for the venue
- **Responsive, mobile-first** — single column on phones, dramatic grid on desktop
- **Fully static** — no backend, no tracking, no third-party JS frameworks
- **SEO + Open Graph meta tags**, theme color, favicon
- **Reduced-motion friendly** & **print-friendly**

## 🎨 Design

| Token | Value |
| :-- | :-- |
| Maroon | `#7a1c2e` |
| Gold | `#c9a13b` |
| Cream | `#fbf6ec` |
| Display font | Cinzel |
| Body font | Cormorant Garamond |
| Telugu font | Tiro Telugu |

## 🚀 Getting Started

### Install dependencies

```bash
npm install
```

### Run the dev server

```bash
npm run dev
```

Vite will open `http://localhost:5173/` automatically.

### Build for production

```bash
npm run build
```

The optimized static build is written to `dist/`. You can preview it with:

```bash
npm run preview
```

### Deploy

The contents of `dist/` are fully static — drop them on Netlify, Vercel, GitHub Pages, Cloudflare Pages, or any static host.

## 🗂 Project Structure

```
wedding-invitation/
├── index.html              # Entry HTML, fonts, meta, audio-toggle button
├── package.json
├── vite.config.js
├── README.md
├── public/
│   └── assets/
│       └── favicon.svg
├── src/
│   ├── main.js             # App bootstrap
│   ├── data.js             # ✏️ All wedding details live here
│   ├── sections.js         # Hero, Couple, Details, Countdown, Venue, Gallery, Footer
│   ├── decorations.js      # Inline SVG ornaments
│   ├── countdown.js        # Live countdown timer
│   ├── animations.js       # Scroll-reveal IntersectionObserver
│   └── audio.js            # Web Audio ambient drone toggle
└── styles/
    └── main.css            # All styles (CSS variables, layout, animations)
```

## ✏️ Customizing

**To change the wedding details** (names, date, venue, contacts, etc.), edit a single file:

```
src/data.js
```

Everything on the page reads from that file — no need to touch the templates.

**To change the colors or fonts**, edit the `:root` block at the top of `styles/main.css`.

**To add real photos to the gallery**, replace the `<div class="gallery-item">` blocks in `src/sections.js` (`gallerySection`) with `<img>` tags.

## 📄 License

Personal / family use. The code is free for you to fork and adapt for your own wedding — please replace the names and details first 😊

---

*Made with ❤️ for the Gajula family.*
