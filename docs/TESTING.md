# BookVerse — Testing Plan

**Version:** 1.0  
Verify all items before finalizing the landing page.

---

## 1. Functional Testing

- [ ] Sticky navbar links smoothly scroll to `#home`, `#books`, `#categories`, `#about`, `#authors`, and `#newsletter` / `#contact`.
- [ ] Mobile menu toggle opens/closes cleanly and closes automatically after clicking a link or pressing `Escape`.
- [ ] Clicking **Explore Details** on any book card opens the detail modal with the correct book information.
- [ ] Modal closes via the close button, backdrop click, and `Escape` key.
- [ ] Clicking any of the 8 category cards highlights it, scrolls to `#books`, and filters matching books (or displays a clear empty-filter message with a **Show All Books** reset button).
- [ ] Newsletter form rejects empty input and invalid emails (e.g., `abc`, `test@`).
- [ ] Newsletter form shows an honest demo confirmation message for valid emails without claiming server storage.
- [ ] Zero console errors or 404 requests in browser DevTools.

## 2. Code Hygiene Checks

- [ ] Zero inline `style="..."` attributes in `index.html` or JS-generated markup.
- [ ] Zero inline event handlers (`onclick`, `onsubmit`, etc.) and zero inline `<script>` blocks.
- [ ] Zero framework or bundler dependencies present.

## 3. Responsive Testing

- [ ] Desktop (`1440px+`)
- [ ] Laptop (`1280px`)
- [ ] Tablet (`768px`)
- [ ] Mobile (`390px` / `375px`)
- [ ] No horizontal overflow at any viewport size.

## 4. Accessibility & SEO Checks

- [ ] Single `<h1>` and logical heading order.
- [ ] All images have descriptive `alt` text.
- [ ] Keyboard navigation (`Tab`, `Enter`, `Escape`) works across header, cards, modal, and newsletter form with visible focus rings.
- [ ] `aria-expanded` on mobile menu toggle, `role="dialog"` + `aria-modal="true"` on book modal, `aria-live="polite"` on newsletter feedback.
- [ ] WCAG AA color contrast verified on both light (`#F8F6F0`) and dark (`#1E332B`) sections.
- [ ] `<title>`, `<meta name="description">`, and Open Graph tags present.
