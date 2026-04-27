# Video Hero Showcase

React + Vite showcase with four routed full-screen video hero pages:

- `/` - Nature, forest and ocean
- `/still-life` - ceramics and glassware
- `/materials` - leather and fabric textures
- `/metal-parts` - mechanical gears and steel parts

## Run

```bash
npm install
npm run dev
```

The dev server is currently running at `http://127.0.0.1:5173/`.

## Media Strategy

- Hero videos are local MP4 assets in `public/videos`.
- AI-generated poster fallbacks are stored in `public/images/*-poster.webp`.
- `VideoBackground` loads posters first, attaches MP4 sources after first render, uses `preload="metadata"`, and holds video loading for `prefers-reduced-motion` or data-saver connections.
- Typography and CTA layouts use fixed responsive sizes to avoid viewport-font overflow.
