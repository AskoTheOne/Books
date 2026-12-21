# BookVerse — Deployment Guide

**Version:** 1.0  
Because BookVerse uses pure HTML5, CSS3, and Vanilla JavaScript with no build step, deployment is simply hosting the project folder as static files.

---

## 1. Local Preview

ES modules (`<script type="module">`) should be served over HTTP rather than `file://`. Options:

- **VS Code Live Server:** Right-click `index.html` → *Open with Live Server*.
- **Python built-in server:**
  ```bash
  cd BookVerse
  python -m http.server 8000
  ```
  Then open `http://localhost:8000`.

## 2. Static Hosting Options

- **GitHub Pages** — Push the repository and enable Pages on the root branch (ensure relative asset paths `./css/...`, `./js/...`, `./assets/...`).
- **Netlify** — Drag-and-drop the `BookVerse/` folder or connect the repository (no build command; publish directory `.`).
- **Vercel** — Deploy as a static site (Framework preset: `Other`, no build command, output directory `.`).

## 3. Pre-Deployment Checklist

- [ ] Confirm all image paths are relative (`./assets/images/...`) and case-sensitive.
- [ ] Verify Google Fonts and Lucide CDN load properly over HTTPS.
- [ ] Run the full checklist in [TESTING.md](TESTING.md).
- [ ] Confirm `docs/` is optional to exclude or keep (does not affect runtime).

## 4. Post-Deployment Verification

- [ ] HTTPS active and zero mixed-content warnings.
- [ ] Check all images, icons, fonts, modal, category filter, and newsletter validation on the live URL.
- [ ] Confirm mobile responsiveness on a real or emulated device.
