# Abdul Muhaimin Khan

AI engineer in Berlin. I build LLM systems, and the evals that prove they work.

**[Open the portfolio](https://abdulmuhaiminkhan.github.io/portfolio/)**

![The portfolio: a portrait in front of the giant name ABDUL KHAN on a warm gradient](docs/hero.jpg)

## What's inside

Thirteen projects, and every one has a page you can open and try in the browser.

| | |
|---|---|
| ![Project cards with a screenshot and results](docs/work.jpg) | ![Six real demos to try, one running inside the page](docs/build.jpg) |
| **Selected work**: seven case studies, each with a screenshot, its results and a link to the live site | **Try one here**: four of the real demos run inside the page (on a phone they open on their own) |
| ![Search box listing the projects](docs/search.jpg) | <img src="docs/mobile.jpg" alt="The site on a phone" width="55%"> |
| **Search**: Ctrl K or ⌘K jumps to any project | **Phone**: every section reflows and the heavy effects switch off on touch |

- Each project opens a case study: the problem, what I decided, what happened and what didn't work.
- It works with a keyboard, and there is a *reduce motion* switch that follows your system setting.
- Plain HTML, CSS and JavaScript. No build step and no dependencies.

## Project structure

```
portfolio/
├── index.html        page structure
├── css/style.css     all styles
├── js/data.js        content: projects, case studies, demos (edit text here)
├── js/main.js        interactions: slider, cards, search, dialogs
├── assets/           photo, CV, favicon, project screenshots (shots/)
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
