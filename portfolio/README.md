# Kumkum Kumari — Portfolio

A premium, responsive personal portfolio built with plain HTML, CSS and JavaScript (no build step, no dependencies).

## Folder structure

```
portfolio/
├── index.html          → all page content and structure
├── css/style.css        → design system, layout, dark/light theme, animations
├── js/script.js         → project data, filtering, modal, theme toggle, form, etc.
├── images/
│   ├── profile/          → your photo (kumkum-profile.jpg, pulled from your resume)
│   └── projects/         → one placeholder .svg thumbnail per project
└── assets/               → downloadable resume PDF
```

## Things to update before publishing

1. **GitHub & LinkedIn URLs** — search `index.html` and `js/script.js` for
   `github.com/kumkumkumari` and `linkedin.com/in/kumkumkumari` and replace
   them with your real profile URLs. They currently point at placeholder
   usernames so the buttons work in a browser, but they don't lead anywhere real yet.
2. **Project screenshots** — replace the files in `images/projects/` with real
   screenshots or GIFs of each project. Keep the same filenames (e.g.
   `resume-screening.svg` → `resume-screening.png`) and update the matching
   `image` path inside the `PROJECTS` array near the top of `js/script.js`.
3. **Project GitHub / live demo links** — each project object in
   `js/script.js` has a `github` field (update with the real repo URL) and a
   `demo` field (leave `""` if there's no live demo, or add a URL to enable
   the "Live Demo" button).
4. **Resume file** — `assets/Kumkum_Kumari_Resume.pdf` is your current resume.
   Replace this file (same filename) whenever you update your resume, and the
   "Download Resume" button will always serve the latest version.
5. **Contact form** — the form currently opens the visitor's email app with a
   pre-filled message addressed to you (no backend needed). If you'd rather
   receive submissions directly, connect a service like Formspree or EmailJS
   and swap the `submit` handler in `js/script.js` (see the comment above it).

## Running it locally

No build tools needed — just open `index.html` in a browser, or serve the
folder locally for the most accurate preview:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploying for free

The easiest option is **GitHub Pages**:
1. Push this folder to a GitHub repository.
2. In the repo settings, enable GitHub Pages for the `main` branch.
3. Your portfolio will be live at `https://<your-username>.github.io/<repo-name>/`.

Netlify and Vercel also work well if you'd prefer drag-and-drop deployment.
