# BookVerse — Design System

**Version:** 1.0  
**Implementation:** Pure CSS3 custom properties (`css/variables.css`)  
**Direction:** Modern editorial, elegant library aesthetic, minimalist layouts, generous whitespace.

---

## 1. Color Palette

| Role | CSS Custom Property | Hex | Usage |
|---|---|---|---|
| Primary | `--color-primary` | `#1E332B` | Brand identity, primary buttons, dark editorial bands, footer |
| Secondary | `--color-secondary` | `#D9C8A5` | Soft highlights, badges, secondary surfaces, subtle dividers |
| Background | `--color-bg` | `#F8F6F0` | Main page canvas |
| Text | `--color-text` | `#242424` | Primary headings and body copy on light backgrounds |
| Accent | `--color-accent` | `#B77A45` | Eyebrow labels, active states, underlines, focus rings |

### Supporting Neutrals
| Role | CSS Custom Property | Hex | Usage |
|---|---|---|---|
| Surface | `--color-surface` | `#FFFFFF` | Elevated cards and modal background |
| Primary Hover | `--color-primary-hover` | `#2B463C` | Hover state for forest green buttons |
| Border | `--color-border` | `#E5DEC9` | Hairline editorial borders and dividers |
| Muted Text | `--color-text-muted` | `#5A5A56` | Captions, metadata, secondary descriptions |
| Error | `--color-error` | `#9E3B33` | Newsletter validation error messages |
| Success | `--color-success` | `#245340` | Honest demo confirmation notice |

## 2. Typography

Loaded via Google Fonts `<link>` in `index.html`:
- **Headings:** `Playfair Display` (`500`, `600`, `700`, italic `400`)
- **Body & UI:** `Inter` (`400`, `500`, `600`)
- **Buttons:** `Inter`, weight `500`, letter-spacing `0.02em`

### Fluid Type Scale
| Element | Font Family | Size | Line Height |
|---|---|---|---|
| Hero `h1` | Playfair Display | `clamp(2.5rem, 5vw, 4.25rem)` | `1.08` |
| Section `h2` | Playfair Display | `clamp(2rem, 3.5vw, 2.75rem)` | `1.18` |
| Card `h3` | Playfair Display | `clamp(1.2rem, 1.8vw, 1.4rem)` | `1.3` |
| Body | Inter | `1rem` (`16px`) | `1.65` |
| Small / Meta | Inter | `0.875rem` (`14px`) | `1.5` |
| Eyebrow | Inter Medium | `0.75rem` (`12px`), uppercase, `0.14em` tracking | `1.4` |

## 3. Spacing, Layout & Radius

- **Container:** `max-width: 1280px; margin-inline: auto; padding-inline: clamp(1.25rem, 4vw, 3rem);`
- **Section vertical padding:** `clamp(4.5rem, 8vw, 7rem)`
- **Grid gap:** `clamp(1.25rem, 2.5vw, 2rem)`
- **Border radius:** `--radius-sm: 4px`, `--radius-md: 8px`, `--radius-pill: 999px`
- **Shadows:** Minimal editorial depth using `1px solid var(--color-border)` and subtle hover shadows (`--shadow-hover`).

## 4. Responsive Breakpoints & Grids

| Breakpoint | Width | Featured Books | Categories | Why Choose | Authors | Testimonials |
|---|---|---|---|---|---|---|
| Mobile | `< 640px` | 1 col | 2 col | 1 col | 1 col | 1 col |
| Tablet | `640px–1023px` | 2 col | 2 col | 2 col | 2 col | 1 col |
| Desktop | `≥ 1024px` | 3 col | 4 col | 4 col | 3 col | 3 col |

## 5. Motion & Accessibility

- Transitions: `220ms–300ms ease-out` for hovers, active states, modal fade, and mobile drawer.
- Honor `@media (prefers-reduced-motion: reduce)`.
- Visible keyboard focus: `outline: 2px solid var(--color-accent); outline-offset: 3px;`.
- Minimum WCAG AA contrast across all light and dark sections.
