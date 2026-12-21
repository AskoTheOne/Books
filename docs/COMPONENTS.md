# BookVerse — UI Components & Reusable Modules

**Version:** 1.0  
Implemented as semantic HTML5 templates + reusable CSS classes + modular Vanilla JavaScript functions (no frontend frameworks).

---

## 1. Reusable CSS UI Patterns (`css/components.css`)

| Pattern / Class | Purpose | States / Modifiers |
|---|---|---|
| `.site-header` | Sticky editorial navigation bar | `.is-scrolled` (adds subtle backdrop & border) |
| `.nav-links` / `.mobile-drawer` | Desktop link row & responsive mobile menu | `.is-open`, `aria-expanded` |
| `.btn` | Shared button base in Inter Medium | `.btn--primary`, `.btn--secondary`, `.btn--outline`, `.btn--ghost`, `.btn--sm` |
| `.section-header` | Eyebrow + Playfair `h2` + optional description | `.section-header--center`, `.section-header--light` |
| `.book-card` | Book cover, category badge, title, author, excerpt, details button | Hover lift, `.is-hidden` when filtered out |
| `.category-card` | Lucide icon, category name, short descriptor | `.is-active`, keyboard focus ring |
| `.feature-pillar` | Numbered pillar card for *Why Choose BookVerse?* | Subtle border hover |
| `.author-card` | Portrait (`object-cover`), name, bio, popular works list | Balanced editorial alignment |
| `.testimonial-card` | Quote, reader label, explicit `Sample Testimonial` badge | Quiet warm beige accent bar |
| `.modal` | Accessible detail dialog for selected featured book | `.is-open`, Escape key & backdrop close |
| `.newsletter-form` | Email input + subscribe button + live validation region | `.is-error`, `.is-info` (demo notice) |
| `.site-footer` | Forest green multi-column footer | Legal link modals/info notes |

## 2. Reusable JavaScript Modules (`js/`)

### Data Modules (`js/data/`)
- `books.js` — Array of 6 sample featured book objects (`id`, `title`, `author`, `category`, `year`, `pages`, `cover`, `alt`, `shortDescription`, `fullDescription`, `tags`).
- `categories.js` — Array of 8 category objects (`id`, `name`, `icon`, `description`).
- `authors.js` — Array of sample author objects (`id`, `name`, `role`, `photo`, `alt`, `bio`, `works`).
- `testimonials.js` — Array of 3 sample reader testimonials with explicit `isSample: true`.

### Feature Modules (`js/modules/`)
- `renderers.js` — Pure helper functions that create DOM nodes safely (`textContent`, element builders) for book cards, category cards, author cards, and testimonials.
- `navigation.js` — Sticky scroll shadow, smooth anchor scrolling, active section highlighting via `IntersectionObserver`, and accessible mobile drawer toggle.
- `booksFilter.js` — Category click handler, active filter badge, "Show All Books" reset, and smooth scroll to `#books`.
- `modal.js` — Open/close book details modal, focus management, Escape key listener, backdrop click close, and body scroll lock.
- `newsletter.js` — Email format validation (`regex` + empty check), `aria-live` error/info messages, and honest frontend-only demo confirmation.
- `main.js` — App bootstrapper (`DOMContentLoaded`), initializes Lucide icons (`lucide.createIcons()`), renders dynamic collections, and wires all modules together.
