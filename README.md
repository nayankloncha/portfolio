# Nayan Loncha — Social by Nayan (Portfolio)

Futuristic, glassmorphic, fully responsive portfolio built for **GitHub Pages** with zero build steps required.

## Structure

- `index.html` — Semantic layout, hero spatial stage, work deck, clients bento, services, experience timeline, about & certifications vault, workflow pipeline, and interactive WhatsApp brief builder.
- `styles.css` — Liquid glassmorphism design system, animated aurora orbs & spatial grid, cursor-tracking spotlight borders, dark/light glass themes, and responsive breakpoints down to mobile (`320px+`).
- `app.js` — Scroll-triggered animations, animated HUD counters, 3D tilt cards, filterable reel deck, studio media modal (with YouTube embed + MP4 playback + graceful fallback), mobile drawer, and WhatsApp brief generator.
- `.nojekyll` — Ensures GitHub Pages serves all static files cleanly without Jekyll interference.
- `thumb-*.jpg` — Reel & profile thumbnails stored directly in the repo root.

## Deploying to GitHub Pages

1. Create a new GitHub repository (e.g. `portfolio` or `<username>.github.io`).
2. Upload/push everything inside this `Portfolio` folder (`index.html`, `styles.css`, `app.js`, `.nojekyll`, and all `thumb-*.jpg` files) to the `main` branch.
3. In your GitHub repo, go to **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: `main` / `/ (root)` → **Save**.
4. Your site will be live in ~1–2 minutes!

## Optional: Adding Local MP4 Videos

If you want the MP4 reels to play natively inside the site on GitHub Pages (keep each MP4 under GitHub's 100MB file limit, ideally compressed under 25MB):
- Create a `videos/` folder inside this repository and place:
  - `videos/OM Developers.mp4`
  - `videos/SET 1.mp4`
  - `videos/1026 (2).mp4`

If those MP4 files aren't uploaded yet, the studio modal automatically shows a clean fallback preview with direct YouTube & WhatsApp buttons so nothing breaks online.
