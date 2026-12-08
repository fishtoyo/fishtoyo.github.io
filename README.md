# Fish's Portfolio | Frontend Developer

**Live site:** https://fishtoyo.github.io/resume/

![Portfolio preview](public/assets/og_image.jpg)

👋 **Hi, I'm Fish**, a Senior Frontend Developer based in Taichung, Taiwan, with **16 years of experience** building responsive, interactive websites — 300+ client and personal projects so far.

This repository is the source of my portfolio site: an introduction, skills, selected work & labs, and an archive of past projects, available in Traditional Chinese and English.

---

## 🚀 Tech Stack

- **Core:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS 4 (PostCSS), responsive layouts
- **Motion & UI:** Framer Motion, Swiper 12, react-syntax-highlighter
- **i18n:** JSON locale files (`src/locales/zh.json`, `src/locales/en.json`)
- **Tooling:** ESLint 9 with typescript-eslint, Dependabot for dependency updates

## 📁 Project Structure

```
src/
├── components/
│   ├── sections/      # Welcome, About, Skills, Works, Archive
│   ├── ProjectModal.tsx
│   ├── ContactModal.tsx
│   └── CssTriangleGenerator.tsx
├── data/              # Project data (selected work & archive list)
├── locales/           # zh / en strings
└── App.tsx
resume/                # Entry pages: /resume/ and /resume/cases.html
public/
├── assets/            # Images, project screenshots, videos
└── resume/archive/    # Previous (legacy) version of the site, kept for reference
```

## 🛠️ Getting Started

```bash
git clone https://github.com/fishtoyo/fishtoyo.github.io.git
cd fishtoyo.github.io
npm install
npm run dev
```

## 📦 Deployment

Built with Vite and deployed to GitHub Pages (`gh-pages` branch):

```bash
npm run deploy
```

## 🔗 Other Projects

- [Fish Island](https://fishtoyo.github.io/star-island/) — a 3D hexagonal-island résumé built with Three.js ([source](https://github.com/fishtoyo/star-island))
- [NPC Village](https://fishtoyo.github.io/npc-village/) — chibi NPC characters built procedurally with Three.js ([source](https://github.com/fishtoyo/npc-village))
