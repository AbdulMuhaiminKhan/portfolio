<div align="center">

# Abdul Muhaimin Khan

**AI engineer in Berlin. I build LLM systems, and the evals that prove they work.**

[**→ View the live site**](https://abdulmuhaiminkhan.github.io/portfolio/) &nbsp;·&nbsp; [LinkedIn](https://www.linkedin.com/in/abdulmuhaiminkhan) &nbsp;·&nbsp; [GitHub](https://github.com/AbdulMuhaiminKhan) &nbsp;·&nbsp; [CV (PDF)](assets/Abdul_Muhaimin_Khan_CV.pdf)

![HTML](https://img.shields.io/badge/HTML-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![No framework](https://img.shields.io/badge/framework-none-0F0E0D?style=flat-square)
![GitHub Pages](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-222?style=flat-square&logo=github)

<br>

<img src="docs/hero.jpg" alt="Portfolio hero: a cut-out portrait in front of the giant name ABDUL KHAN on a warm gradient" width="100%">

</div>

## What's inside

A single-page portfolio that leads with results, not buzzwords. Every project shows **what goes in, what the AI does, and what you get back**, plus the numbers behind it.

| | |
|---|---|
| <img src="docs/work.jpg" alt="Stacking project cards with results and charts"> | <img src="docs/build.jpg" alt="What I build: plain-English capabilities with input, AI and result"> |
| **Selected work**: six case studies stack as you scroll, each with its measured outcome | **What I build**: plain-English capabilities with an Input → AI → Result flow |
| <img src="docs/search.jpg" alt="Command menu searching projects"> | <img src="docs/mobile.jpg" alt="The site on a phone" width="55%"> |
| **⌘K search**: jump to any project, section or action | **Phone-first**: every section reflows and the heavy effects switch off on touch |

## Features

- **Case-study dialogs** for every project: the problem, the decisions, the outcome, and a stack drawer.
- **Try it in 5 seconds**: scripted replays of three projects. No API key, and nothing is sent anywhere.
- **Interactive details**: a talking portrait, letters that react to the cursor, magnetic buttons, spotlight cards, a two-row project slider and count-up stats.
- **Accessible**: keyboard navigable, a visible focus ring, and a *reduce motion* switch that follows your system setting.
- **Fast and simple**: plain HTML, CSS and JS with no build step and no dependencies. Fonts are Kanit, DM Sans and JetBrains Mono.

## Project structure

```
portfolio/
├── index.html        page structure
├── css/style.css     all styles
├── js/data.js        content: projects, case studies, demos  ← edit text here
├── js/main.js        interactions: slider, cards, search, dialogs
├── assets/           photo, CV, favicon, link-preview image
└── docs/             screenshots for this README
```

## Promo video

`demo-video/` holds a 60-second 3D LinkedIn promo built with Remotion and React Three Fiber, in 4:5, 16:9 and a 15-second teaser. Run `cd demo-video && npm install && npm run render`. See [demo-video/README.md](demo-video/README.md).

## Run locally

```bash
git clone https://github.com/AbdulMuhaiminKhan/portfolio.git
cd portfolio
npm run dev          # http://localhost:3000
```

Or simply open `index.html` in a browser, or use **Go Live** in VS Code.

## Deploy

The site is hosted on **GitHub Pages** from the `main` branch (root folder), and every push redeploys it. It also deploys to Vercel or Netlify as-is, with no build settings needed.

## License

The code is under the [MIT](LICENSE) license. The photo, CV and written content are © Abdul Muhaimin Khan.
