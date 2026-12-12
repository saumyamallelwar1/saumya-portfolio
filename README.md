# Saumya Mallelwar | Portfolio

React + Vite portfolio. All text is in `src/data/content.js`.

## Run locally
1. Install Node.js (LTS) from nodejs.org
2. Open this folder in VS Code, then open the terminal (Ctrl + `)
3. `npm install`
4. `npm run dev` and open the link it prints

## Edit your content
- Text, links, skills, projects: `src/data/content.js`
- Resume file: replace `public/Saumya_Resume.pdf` (keep the name)
- Project screenshots: put images in `public/Project-img/`, then set `image: '/Project-img/name.jpg'` in content.js
- Colour: change the single `--accent` line at the top of `src/styles.css`
- Certificates: fill the `certifications` list in content.js (images go in `public/Certificates/`)

## Deploy on Vercel
Push to GitHub, import the repo on vercel.com. Framework preset: Vite. Build: `npm run build`. Output: `dist`.
