# Atharva Garde — Interactive Portfolio

A self-contained, responsive editorial-style portfolio, inspired by the immersive feel of creative personal portfolio websites. Built from scratch for Atharva; not a copy of Shipra Sonal's website.

## Preview locally

Simply open `index.html` in a browser. All interactive components work without a development server or a package install. For a closer simulation of a deployed site, run `python -m http.server 8000` in this folder and open http://localhost:8000.

## Interactive experiences

- Four clickable expertise planets in the hero
- Project category filters and detail modals
- Four-stage interactive Amazon pipeline explainer
- Animated metrics, scrolling ticker and navigation progress
- Dark / light theme, responsive mobile menu
- Working 'Copy an introduction' contact action
- Responsive layout and reduced-motion support

## Publish to GitHub Pages

1. Create a public GitHub repo (e.g., `atharva-portfolio`).
2. Upload **the contents of this folder** to the repository root on the `main` branch (including the `.github` folder). Or run `git init && git add . && git commit -m "Initial interactive portfolio"`, add your GitHub remote, and push to `main`.
3. Under repository **Settings → Pages → Build and deployment**, choose **GitHub Actions** as the source.
4. The included workflow publishes the website. The URL for a normal project repository will be `https://YOUR_USERNAME.github.io/atharva-portfolio/`.
5. To use the root domain `https://YOUR_USERNAME.github.io/`, name the repo `YOUR_USERNAME.github.io`.

## Customize

- `script.js`: edit `projects` to add/update case studies and verified project details.
- `index.html`: edit hero, story, timeline and contact text.
- `styles.css`: adjust type, colors, page rhythm and animation timing.
- Link your actual GitHub, LinkedIn, email and resume after confirming their URLs; none have been fabricated.
- Amazon figures are user-provided impact claims. Check all portfolio metrics and wording before publishing.

No dependencies, frameworks, backend, tracking, or proprietary assets. The stylesheet links to Google Fonts, with native fallbacks if unavailable.
