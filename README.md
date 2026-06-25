# Thành Koch — Website

A one-page React site for THÀNH KOCH, the Northern Vietnamese restaurant at
Herzbergstraße 104, Lichtenberg, Berlin.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## Build for deployment

```bash
npm run build
```

This outputs a static `dist/` folder you can deploy anywhere (Netlify,
Vercel, GitHub Pages, your own server, etc.) — drag the folder onto Netlify's
deploy page, or serve it with any static host.

## Notes

- Photos are pulled directly from the restaurant's existing site
  (`thanhkoch.shop`). If you'd rather self-host them, drop your own image
  files into `src/assets/` and update the `IMG` object near the top of
  `src/App.jsx`.
- Menu prices were left out — I couldn't confirm them from public sources.
  Add them straight into the `DISHES` array in `src/App.jsx`.
- The Instagram link currently points to a single post (the only working
  link I could find) rather than a profile — swap in the real handle if you
  have it.
- All copy, colors, and layout live in the single file `src/App.jsx` — it's
  intentionally not split into many components so it's easy to edit end to
  end.
