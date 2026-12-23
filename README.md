# Andy Hung portfolio

Live at https://nd3leted.github.io/portfolio/ in English, Japanese (`/ja/`) and Traditional Chinese (`/zh/`).

## Editing

All text lives in `src/content.mjs`, in the order English, Japanese, Traditional Chinese. Then rebuild the three pages:

```bash
node src/build.mjs
```

Don't edit `index.html`, `ja/index.html` or `zh/index.html` by hand; the build overwrites them. Styles are in `styles.css`, and the chord player is in `script.js`.

## Publishing

GitHub Pages publishes the `main` branch about a minute after each push.
