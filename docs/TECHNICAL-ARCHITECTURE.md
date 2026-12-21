# BookVerse — Technical Architecture

**Version:** 1.0  
**Stack:** HTML5, CSS3, Vanilla JavaScript (ES Modules), Google Fonts, Lucide Icons CDN  
**Build Tool / Framework:** None (zero dependencies, zero bundler)

---

## 1. Directory Structure

```text
BookVerse/
├── index.html                  # Semantic HTML5 entry point (no inline CSS/JS)
├── .gitignore                  # OS, editor, and temp file ignores
├── README.md                   # Project overview and quick start
│
├── assets/
│   ├── images/                 # Optimized book covers, hero, library & author photos
│   └── icons/                  # Favicon / local SVG logo marks
│
├── css/
│   ├── reset.css               # Modern minimal CSS reset
│   ├── variables.css           # Design tokens (colors, fonts, spacing, radii)
│   ├── base.css                # Typography, containers, buttons, accessibility helpers
│   ├── components.css          # Cards, modal, navbar, drawer, form styles
│   ├── sections.css            # Section-specific layouts (Hero, About, Footer, etc.)
│   └── responsive.css          # Breakpoint adjustments (mobile, tablet, desktop)
│
├── js/
│   ├── data/
│   │   ├── books.js            # Sample featured books data
│   │   ├── categories.js       # 8 library categories metadata
│   │   ├── authors.js          # Sample authors data
│   │   └── testimonials.js     # 3 sample reader testimonials
│   ├── modules/
│   │   ├── renderers.js        # Reusable DOM rendering functions
│   │   ├── navigation.js       # Sticky header, scroll spy, mobile menu
│   │   ├── booksFilter.js      # Category filtering & reset logic
│   │   ├── modal.js            # Accessible book detail modal
│   │   └── newsletter.js       # Client-side validation & honest demo feedback
│   └── main.js                 # Entry point loaded via <script type="module" src="js/main.js">
│
└── docs/
    ├── BOOK-LIBRARY-PRD.md
    ├── DESIGN-SYSTEM.md
    ├── COMPONENTS.md
    ├── TECHNICAL-ARCHITECTURE.md
    ├── TESTING.md
    ├── DEPLOYMENT.md
    └── DEVELOPMENT-ROADMAP.md
```

## 2. Architectural Principles

1. **Strict Separation of Concerns** — Markup in `index.html`, styling in `css/*.css`, behavior in `js/**/*.js`. Zero inline styles or inline event handlers.
2. **Native ES Modules** — Browser-native `import`/`export` with `<script type="module" src="./js/main.js" defer></script>`. Note: Because ES modules require HTTP(S) due to browser CORS rules, preview locally using any simple static server (e.g., VS Code Live Server or `python -m http.server`).
3. **Zero Build Step** — Edit, refresh, and deploy static files directly.
4. **Performance** — Explicit `width`/`height` or CSS `aspect-ratio` on images to avoid layout shift (CLS), `loading="lazy"` on below-the-fold images, eager loading on the hero visual, subtle CSS transitions only.
5. **Security & DOM Safety** — Build dynamic DOM content using `document.createElement` and `textContent` rather than injecting untrusted HTML strings.
6. **SEO & Semantics** — Single `<h1>`, logical `<h2>`–`<h3>` hierarchy, `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<meta name="description">`, Open Graph tags, and meaningful `alt` text.
