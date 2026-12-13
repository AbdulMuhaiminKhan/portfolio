# Abdul Muhaimin Khan · Portfolio

Personal site: AI engineer in Berlin. I build LLM systems, and the evals that prove they work.

Plain HTML, CSS and JavaScript. No framework and no build step.

## Run it locally

```bash
npm run dev        # serves the folder at http://localhost:3000
```

Or open the folder in VS Code and click **Go Live** (Live Server extension). Opening `index.html` directly in a browser also works.

## Where things are

| File | What it holds |
| --- | --- |
| `index.html` | Page structure: hero, about, what I build, work, try it, path, contact |
| `css/style.css` | All styles (dark theme, Kanit / DM Sans / JetBrains Mono) |
| `js/data.js` | **Content**: projects, case studies, plain-English flows, the "Try it" demos |
| `js/main.js` | Behaviour: slider, stacking cards, tilt, cursor, ⌘K search, dialogs, CV and email |
| `assets/me.webp` | Hero photo (cut out, 1600 px) |
| `assets/Abdul_Muhaimin_Khan_CV.pdf` | Public CV (phone and postcode removed) |
| `assets/favicon.svg`, `assets/og.jpg` | Tab icon and link preview image |

To add or edit a project, change its entry in `js/data.js`. Case-study text marked as drafts came from the READMEs: check it before sharing.

## Deploy

**Vercel**: `npx vercel` in this folder, or import the GitHub repo at vercel.com. No settings needed; it's a static site.

**GitHub Pages**: push to a repo, then Settings → Pages → Deploy from branch `main`, folder `/`.

After deploying, change `og:image` in `index.html` to the full URL (for example `https://your-domain/assets/og.jpg`) so link previews show the image.
