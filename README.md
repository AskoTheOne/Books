# BookVerse — Book Library Landing Page

A premium editorial **Book Library Landing Page** built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript** — zero frameworks, zero bundlers, zero inline CSS, and zero inline JavaScript.

## Tech Stack

- **HTML5** (semantic markup & accessibility)
- **CSS3** (custom properties, Grid, Flexbox, responsive media queries)
- **Vanilla JavaScript** (native ES modules)
- **Google Fonts** (`Playfair Display` & `Inter`)
- **Lucide Icons** (via CDN)

## Project Structure

```text
BookVerse/
├── docs/
├── assets/
│   ├── images/
│   └── icons/
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── books.js
│   └── navigation.js
├── index.html
├── README.md
└── .gitignore
```

## Local Preview

Because `index.html` uses native ES modules (`<script type="module">`), serve the folder over HTTP:

```bash
cd BookVerse
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser (or use the **Live Server** extension in VS Code).

## Documentation

- [BOOK-LIBRARY-PRD.md](docs/BOOK-LIBRARY-PRD.md)
- [DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md)
- [COMPONENTS.md](docs/COMPONENTS.md)
- [TECHNICAL-ARCHITECTURE.md](docs/TECHNICAL-ARCHITECTURE.md)
- [TESTING.md](docs/TESTING.md)
- [DEPLOYMENT.md](docs/DEPLOYMENT.md)
- [DEVELOPMENT-ROADMAP.md](docs/DEVELOPMENT-ROADMAP.md)
