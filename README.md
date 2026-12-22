# ARMS

Website for **ARMS**, the robotic arm hackathon by IEEE RAS SCT SBC. Built with [Astro](https://astro.build).

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build in /dist
```

## Structure

| File | Purpose |
| --- | --- |
| `src/layouts/Layout.astro` | Page shell, fonts, global styles, cursor |
| `src/styles/global.css` | Colours, fonts, shared effects |
| `src/components/Logo.astro` | ARMS wordmark (SVG) |
| `src/components/Intro.astro` | Blueprint intro: A moves aside, R, M, S appear |
| `src/components/Nav.astro` | Navbar, Login/Register buttons, side scroll rail |
| `src/components/About.astro` | About section |
| `src/components/Rules.astro` | Rules section (placeholder content) |
| `src/components/Footer.astro` | Footer |
| `src/components/Cursor.astro` | Robotic arm cursor |
| `src/pages/index.astro` | Homepage |

## To do

- Real content for About and Rules
- Login and register pages
- Events, Timeline and Venue sections
- Robot images for the hero background
