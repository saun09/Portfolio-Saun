# Saundarya Subramaniam: portfolio

Personal site built with **Astro 6**, **Tailwind CSS 4** and **TypeScript**. Static output, deployed to Vercel.

```
npm install
npm run dev        # http://localhost:4321, shows TODO markers
npm run build      # type-check + production build into dist/, lists TODOs
npm run preview    # serve dist/ locally
```

Requires Node 22.12 or newer.

---

## Where things live

| What | Where |
| --- | --- |
| Projects | `src/content/projects/*.md` |
| Research papers | `src/content/research/*.md` |
| Experience | `src/content/experience/*.md` |
| Beyond code (music, awards, leadership, service) | `src/content/beyond/*.md` |
| "Did you know?" facts | `src/data/facts.ts` |
| Name, tagline, email, socials, Home stats, nav | `src/data/site.ts` |
| Web resume (source for the PDF) | `src/pages/resume.astro` |
| Photos | `src/assets/` |
| Colours, fonts | `src/styles/global.css` (`@theme` block) |

The fields each content type accepts, and which are required, are defined in `src/content.config.ts`. If a field is missing or misspelled, the build fails with a clear message.

---

## Add a project

1. Create `src/content/projects/my-project.md`. The file name becomes the URL: `/projects/my-project`.
2. Fill in the frontmatter, then write the **Approach** section as Markdown below it:

```md
---
title: My Project
summary: One line for lists and the page description.
period: Jan 2027 – Mar 2027
context: Team project, Some Hackathon        # optional
problem: What problem it solves, in one or two sentences.
role:                                        # only what YOU did
  - Built the X.
  - Designed the Y.
stack: [Python, FastAPI, React]
results:
  - Measurable result one.
links:
  - label: Live demo
    url: https://example.com
  - label: GitHub
    url: https://github.com/saun09/my-project
featured: false        # true = also shown on Home under "Featured work"
order: 5               # lower numbers appear first
icon: folder           # any icon name from https://lucide.dev/icons
accent: orange         # orange | lime | paper (thumbnail colour)
# thumbnail: ../../assets/my-project.png    # optional real image instead of the icon tile
# thumbnailAlt: Screenshot of the dashboard
# research: my-paper   # optional: links to /research/my-paper
# fact: rove-health    # optional: show a "Did you know?" card on this page
---

How it works, in Markdown. `## Subheadings` and lists are fine.
```

The project appears automatically on `/projects`, and on Home if `featured: true`.

**Research, experience and beyond-code entries work the same way.** Copy an existing file in the same folder and edit it.

---

## Facts ("Did you know?")

All facts live in **`src/data/facts.ts`**:

```ts
{
  id: 'my-fact',
  topic: 'Shown on the Sources page',
  text: 'The fact, word for word.',
  sources: [{ label: 'WHO', url: 'https://...' }],   // [] = no source link
},
```

To show a fact on a page:

- **Markdown entries** (projects, research, experience): add `fact: my-fact` to the frontmatter.
- **Hand-written pages** (`src/pages/*.astro`): pass it to the layout, as in `<BaseLayout fact="my-fact">`.

The new fact appears on `/sources` automatically.

**Stickers on project pages.** The colourful “Did you know?” stickers around a project’s cover image come from `stickerFacts` in the same file, keyed by project slug (for example `rove-health`). Each needs a `value` (the big number), a `text`, a `tone` (`lime`, `violet`, `cyan` or `pink`) and a `source`. They also appear on `/sources`.

How the card behaves:
- **Desktop:** it slides in at the bottom-right after a little scrolling.
- **Mobile:** it sits at the end of the page content, so it never covers anything.
- **Dismissing:** closing one card hides all fact cards for the rest of the visit.
- **Keyboard:** it's reachable with Tab and closes with Esc.
- **Reduced motion:** it appears without animation when the reader has reduced motion turned on.

---

## TODOs (content gaps)

When something is unknown, write `TODO` instead of guessing:

- a whole list item, e.g. `- TODO` in `stack`
- the end of a sentence, e.g. `problem: ... TODO add context`
- an HTML comment in a Markdown body: `<!-- TODO: ... -->`

TODOs show as orange markers in `npm run dev`, are hidden in production, and are listed at the end of every `npm run build`. **Clear the list before launch.**

---

## Resume

The downloadable PDF, `public/Saundarya-Subramaniam-Resume.pdf`, is generated from the web page `/resume`:

1. Edit `src/pages/resume.astro`.
2. Run `npm run build && npm run resume:pdf`.
3. Check the PDF, then commit it.

The script uses your local Chrome or Edge (set `CHROME_PATH` if neither is found). It refuses to write the PDF if the page contains anything that looks like a phone number or a PIN code.

> **Privacy:** never commit the original `resume.pdf`. It contains your phone number and postal code. `.gitignore` blocks PDFs in the project root, but don't copy that file into `public/` either.

---

## Fluid background

The swirl that follows the cursor is a small WebGL2 fluid simulation in `src/scripts/fluid.ts`.

- It loads only after the first mouse or touch movement, so it doesn't slow the first page load.
- It stays off for visitors with reduced motion or data saver turned on, and in browsers without WebGL2.
- It pauses when the tab is hidden and stops a few seconds after the cursor stops.
- To tune it, edit the constants at the top of the file: `CURL`, `SPLAT_RADIUS` and `DYE_DISSIPATION` for the motion, `HUE_FROM`/`HUE_TO` for the colours (currently electric blue to magenta). Orange and lime are avoided on purpose: they turn brown/olive at the brightness needed to keep text readable.
- **`MAX_LUMINANCE` keeps text readable.** It caps how bright the backdrop can get, so grey text keeps WCAG AA contrast. Don't raise it above 0.032 unless you also lighten `--color-muted` and `--color-faint`.
- To remove the effect, delete the `<canvas id="fluid-bg">` and its loader script in `src/layouts/BaseLayout.astro`.

---

## Images, favicon, Open Graph image

- Photos go in `src/assets/`. Astro resizes them and serves AVIF/WebP automatically.
- **Every image needs alt text** (`photoAlt`, `thumbnailAlt`, or `alt=` in code).
- If you change the photo, name or favicon (`public/favicon.svg`), run `npm run assets`. It regenerates `public/og.png` (the 1200×630 preview image shown when the link is shared) and the PNG favicons. The OG design lives in `scripts/og.html`.

---

## Deploy (GitHub → Vercel)

First time:

1. The repo is [saun09/Portfolio-Saun](https://github.com/saun09/Portfolio-Saun). To push from a fresh clone or another machine:
   ```
   git remote add origin https://github.com/saun09/Portfolio-Saun.git
   git push -u origin main
   ```
2. On [vercel.com](https://vercel.com), choose **Add New → Project**, import the repo, and keep the detected settings (they come from `vercel.json`). Deploy.
3. If the URL Vercel assigns is not `saundarya-subramaniam.vercel.app`, update it in the two places below.

After that, every push to `main` redeploys automatically, and pull requests get preview URLs.

### Custom domain (later)

1. In Vercel, open **Project → Settings → Domains** and add the domain. Follow the DNS instructions.
2. Update the site URL in **both** places:
   - `astro.config.mjs` → `SITE_URL`
   - `public/robots.txt` → `Sitemap:` line
3. Commit and push. Canonical URLs, Open Graph tags and the sitemap will update.

---

## Quality checklist before publishing

- `npm run build` passes, with 0 type errors and no TODOs left.
- `npm run preview`, then check the site at phone width (≈390px) and desktop width.
- Lighthouse (Chrome DevTools → Lighthouse) scores 95+ in every category, on mobile and desktop.
- Tab through a page: every control should show a visible lime focus ring.

## Notes on versions

- **Astro 6.4.8 is pinned** because Astro 7 needs Node ≥ 22.23. After upgrading Node you can move to Astro 7.
- `package.json` `overrides` pins **Vite 7** (so Tailwind's plugin matches Astro) and **@astrojs/language-server 2.16.3** (2.17's WASM build fails here). Revisit both when upgrading Astro.
- `astro.config.mjs` sets an empty PostCSS config. Without it, Vite picks up a stray `postcss.config.js` / Tailwind 3 install from a parent folder (`C:\Users\woebe`).
