# Zarin Tasnim Raisa — Portfolio

A personal portfolio built with React + Vite.

## Project structure

```
src/
  data.js              content: skills, projects, experience, certs, contact
  theme.js             colors and fonts
  index.css            global styles (scroll behavior, responsive rules)
  App.jsx              assembles all sections
  main.jsx             React entry point
  components/
    Nav.jsx
    Hero.jsx
    About.jsx
    Skills.jsx
    Projects.jsx
    Experience.jsx
    Certificates.jsx
    Contact.jsx         (Contact + Footer)
    Common.jsx           shared pieces: Reveal, SectionHeader, Tag, Card
```

To update the site's content (add a project, fix a skill, change a link),
edit `src/data.js`. You should not need to touch any component file for a
normal content update.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL it prints (usually http://localhost:5173).

## Deploy to Vercel (same flow as PothChola)

1. Push this project to a GitHub repo, for example your existing
   `Portfolio` repo (replace the old `porfolio.html` with these files).
2. Go to vercel.com, sign in with GitHub, click "Add New Project."
3. Select the repo. Vercel auto-detects Vite — leave the default build
   settings (`npm run build`, output directory `dist`).
4. Click Deploy. You'll get a live URL in about a minute, and every future
   push to `main` redeploys automatically.
