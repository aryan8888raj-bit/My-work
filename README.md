# Aryan Raj — Portfolio

A single-page portfolio. Plain HTML, CSS and JavaScript — no framework, no build step,
no npm install. Open `index.html` and it runs.

```
index.html              the whole page
assets/css/main.css     all styles
assets/js/main.js       all behaviour (~150 lines, zero dependencies)
assets/img/             your images — see assets/img/README.md
```

## Add your photo

Save your portrait as `assets/img/aryan.jpg` (square, 900×900 or larger). That's the only
required asset. Every other image slot has a designed fallback, so the page looks finished
whether or not you fill them.

## Run it locally

```bash
python -m http.server 4179
```

Then open <http://localhost:4179>.

## Deploy

**Vercel** — `vercel --prod` from this folder, or import the repo at vercel.com.

**Netlify** — drag the folder onto app.netlify.com/drop.

**GitHub Pages** — push to `main`, then Settings → Pages → deploy from `main` / root.

No build command and no output directory. It's static.

## Editing

Everything lives in `index.html` — the copy, the projects, the case studies. Search for the
section banner comments (`═════ WORK ═════`) to find what you want. Colours and type are
CSS custom properties at the top of `main.css`; changing `--accent` re-themes the whole site.

Project cards carry a `data-accent` attribute that tints their fallback thumbnail. Adding a
project means copying one `<li class="project">` block and editing it.

## Notes

- Respects `prefers-reduced-motion` — all animation, the custom cursor and the magnetic
  buttons switch off for anyone who asks for that.
- Custom cursor and magnetic hover are desktop-only; touch devices skip them entirely.
- Fonts come from Google Fonts. Everything else is self-contained.
