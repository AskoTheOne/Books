# BookVerse — Product Requirements Document (PRD)

**Project:** BookVerse  
**Type:** Book Library Landing Page  
**Technology:** HTML5, CSS3, Vanilla JavaScript (Zero Frameworks)  
**Version:** 1.0  
**Status:** Phase 1 — Setup & Documentation (Pending Approval)

---

## 1. Project Vision

BookVerse is a modern, elegant digital landing page for a book library. It combines the calm authority of a traditional library with the refined editorial feel of a premium digital bookstore. Visitors can discover curated books, explore categories, learn about the library's mission and reading culture, meet featured authors, and subscribe to a reading newsletter.

## 2. Target Audience

- Students and university students
- Book lovers and general readers
- Researchers and teachers

## 3. Technology Constraints

### Allowed
- Semantic HTML5
- Pure CSS3 (custom properties, Grid, Flexbox, media queries)
- Vanilla JavaScript (ES6+, DOM APIs, modular files)
- Google Fonts (`Playfair Display` and `Inter`)
- Lucide Icons via CDN

### Prohibited
- No React, Vue, Angular, Next.js, or Svelte
- No Vite, Webpack, or build-step bundlers
- No Tailwind CSS, Bootstrap, or CSS frameworks
- No inline CSS (`style="..."`)
- No inline JavaScript (`onclick="..."` or inline `<script>` blocks)

## 4. Page Sections (v1.0)

1. **Navigation Bar** — Sticky responsive header with BookVerse logo, links (`Home`, `Explore Books`, `Categories`, `About Us`, `Contact`), `Explore Library` CTA, and accessible mobile menu.
2. **Hero Section** — Headline *"Discover Your Next Great Read."*, description, `Explore Books` and `Discover Our Library` CTAs, and curated editorial book composition.
3. **Featured Books** — 6 interactive book cards with cover, title, author, category, short description, and `Explore Details` button opening an accessible detail modal.
4. **Categories** — 8 interactive category cards (`Fiction`, `Science`, `Technology`, `History`, `Business`, `Biography`, `Education`, `Personal Development`) with Lucide icons that filter and scroll to the featured books showcase.
5. **About Our Library** — Headline *"More Than Books. A World of Possibilities."* with introduction, mission & vision, reading culture, knowledge accessibility, and supporting photography.
6. **Why Choose BookVerse?** — 4 key pillars: *Diverse Book Collection*, *Easy Book Discovery*, *A Community of Readers*, *Knowledge for Everyone*.
7. **Popular Authors** — Author showcase with portrait, name, short biography, and notable sample works.
8. **Testimonials** — 3 reader testimonials clearly labeled as sample testimonials until verified reader feedback is provided.
9. **Newsletter** — Headline *"Stay Inspired. Keep Reading."*, email input, client-side validation, and an honest demo confirmation notice (no backend storage claimed).
10. **Footer** — BookVerse logo, short description, navigation links, book categories, contact information, social media links, Privacy Policy, and Terms & Conditions.

## 5. Content & Integrity Rules

- **Featured Books:** Use realistic book-cover imagery; do not invent real-world bibliographic claims. Showcase entries are clearly framed as curated v1.0 catalog samples.
- **Testimonials:** Explicitly labeled as sample testimonials.
- **Newsletter:** Client-side email validation only; clearly note that v1.0 does not store submissions on a server or database.
- **Out of Scope (v1.0):** Authentication, borrowing, checkout, payments, backend API, or database management.

## 6. Definition of Done

1. All 10 sections implemented using pure HTML5, CSS3, and Vanilla JS.
2. Zero frameworks, zero inline CSS, zero inline JS.
3. Responsive across desktop, laptop, tablet, and mobile.
4. All navigation links, category filters, book detail modal, mobile menu, and newsletter validation work smoothly.
5. SEO metadata, semantic HTML landmarks, and accessibility checks pass.
6. Opens cleanly in a browser (or static server) with zero console errors.
