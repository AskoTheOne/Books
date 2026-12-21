/**
 * BookVerse — Catalog Data & Interactive Rendering Module
 * Uses verified public-domain classic books and historical authors.
 * Counts and testimonials are clearly labeled as illustrative placeholders.
 */

export const CATEGORIES = [
  {
    id: 'Fiction',
    icon: 'book-open',
    description: 'Novels, literary classics, and enduring stories of human character.',
    count: '3,200+ books*',
  },
  {
    id: 'Science',
    icon: 'flask-conical',
    description: 'Foundational discoveries, natural history, and scientific inquiry.',
    count: '1,450+ books*',
  },
  {
    id: 'Technology',
    icon: 'cpu',
    description: 'Engineering principles, computing history, and modern innovation.',
    count: '980+ books*',
  },
  {
    id: 'History',
    icon: 'landmark',
    description: 'World civilizations, strategic classics, and archival perspectives.',
    count: '1,720+ books*',
  },
  {
    id: 'Business',
    icon: 'briefcase',
    description: 'Political economy, trade, leadership, and organizational thought.',
    count: '1,140+ books*',
  },
  {
    id: 'Biography',
    icon: 'feather',
    description: 'Memoirs and life stories that illuminate resilience and history.',
    count: '1,360+ books*',
  },
  {
    id: 'Education',
    icon: 'graduation-cap',
    description: 'Academic references, study guides, and lifelong learning texts.',
    count: '1,290+ books*',
  },
  {
    id: 'Personal Development',
    icon: 'compass',
    description: 'Philosophy, reflection, ethics, and mindful self-examination.',
    count: '1,360+ books*',
  },
];

export const BOOKS = [
  {
    id: 'pride-and-prejudice',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    category: 'Fiction',
    year: 'First published 1813',
    cover: './assets/images/book-pride.jpg',
    alt: 'Forest green linen hardcover edition of Pride and Prejudice by Jane Austen',
    shortDescription:
      'A sharp, witty portrait of manners, judgment, and affection in Regency-era England.',
    fullDescription:
      'Following the lively Elizabeth Bennet and the reserved Fitzwilliam Darcy, Jane Austen’s beloved novel examines how first impressions, family expectations, and social standing shape human connection.',
    note: 'Verified public-domain literary classic curated for the BookVerse v1.0 showcase.',
  },
  {
    id: 'origin-of-species',
    title: 'On the Origin of Species',
    author: 'Charles Darwin',
    category: 'Science',
    year: 'First published 1859',
    cover: './assets/images/book-origin.jpg',
    alt: 'Warm beige cloth hardcover edition of On the Origin of Species by Charles Darwin',
    shortDescription:
      'The landmark scientific treatise introducing natural selection and evolutionary biology.',
    fullDescription:
      'Built on decades of observation and correspondence, Charles Darwin’s work systematically argues how species diversify and adapt over generations through variation and natural selection.',
    note: 'Verified public-domain scientific work curated for the BookVerse v1.0 showcase.',
  },
  {
    id: 'the-art-of-war',
    title: 'The Art of War',
    author: 'Sun Tzu',
    category: 'History',
    year: 'Attributed to c. 5th century BCE',
    cover: './assets/images/book-art-of-war.jpg',
    alt: 'Charcoal and bronze linen hardcover edition of The Art of War by Sun Tzu',
    shortDescription:
      'An ancient Chinese treatise on strategy, preparation, leadership, and disciplined judgment.',
    fullDescription:
      'Organized across thirteen concise chapters, this historic military classic emphasizes foresight, adaptability, and understanding both context and opponent before taking action.',
    note: 'Verified ancient historical classic curated for the BookVerse v1.0 showcase.',
  },
  {
    id: 'wealth-of-nations',
    title: 'The Wealth of Nations',
    author: 'Adam Smith',
    category: 'Business',
    year: 'First published 1776',
    cover: './assets/images/book-wealth.jpg',
    alt: 'Amber brown cloth hardcover edition of The Wealth of Nations by Adam Smith',
    shortDescription:
      'A foundational study of markets, division of labor, trade, and national prosperity.',
    fullDescription:
      'Adam Smith’s influential inquiry traces how productivity, specialization, commerce, and civic institutions interact to shape the economic life of societies.',
    note: 'Verified public-domain economics classic curated for the BookVerse v1.0 showcase.',
  },
  {
    id: 'frederick-douglass',
    title: 'Narrative of the Life of Frederick Douglass',
    author: 'Frederick Douglass',
    category: 'Biography',
    year: 'First published 1845',
    cover: './assets/images/book-douglass.jpg',
    alt: 'Forest green and cream hardcover edition of Narrative of the Life of Frederick Douglass',
    shortDescription:
      'A powerful firsthand memoir chronicling literacy, courage, and the pursuit of freedom.',
    fullDescription:
      'Written with remarkable clarity and moral force, Frederick Douglass recounts his early life in bondage and how education became an enduring instrument of liberation and advocacy.',
    note: 'Verified public-domain autobiography curated for the BookVerse v1.0 showcase.',
  },
  {
    id: 'meditations',
    title: 'Meditations',
    author: 'Marcus Aurelius',
    category: 'Personal Development',
    year: 'Written c. 161–180 CE',
    cover: './assets/images/book-meditations.svg',
    alt: 'Warm stone beige cloth hardcover edition of Meditations by Marcus Aurelius',
    shortDescription:
      'Private Stoic reflections on duty, composure, gratitude, and living with integrity.',
    fullDescription:
      'Composed as personal notes during Marcus Aurelius’s reign as Roman Emperor, these twelve books of reflections offer calm, enduring guidance on character, perspective, and self-discipline.',
    note: 'Verified classical philosophical text curated for the BookVerse v1.0 showcase.',
  },
  {
    id: 'analytical-engine',
    title: 'Notes on the Analytical Engine',
    author: 'Ada Lovelace',
    category: 'Technology',
    year: 'First published 1843',
    cover: './assets/images/book-ada.svg',
    alt: 'Deep forest green hardcover edition of Notes on the Analytical Engine by Ada Lovelace',
    shortDescription:
      'Visionary nineteenth-century notes anticipating algorithms and general-purpose computing.',
    fullDescription:
      'Appended to Luigi Menabrea’s sketch of Charles Babbage’s Analytical Engine, Ada Lovelace’s celebrated annotations include an algorithm for computing Bernoulli numbers and reflect on symbolic computation.',
    note: 'Verified historical computing document curated for the BookVerse v1.0 showcase.',
  },
  {
    id: 'democracy-and-education',
    title: 'Democracy and Education',
    author: 'John Dewey',
    category: 'Education',
    year: 'First published 1916',
    cover: './assets/images/book-dewey.svg',
    alt: 'Warm parchment beige hardcover edition of Democracy and Education by John Dewey',
    shortDescription:
      'A foundational philosophy of experiential learning, curiosity, and civic education.',
    fullDescription:
      'John Dewey argues that education is not merely memorization, but an active, lifelong social process connecting inquiry, critical thinking, and democratic participation.',
    note: 'Verified public-domain education classic curated for the BookVerse v1.0 showcase.',
  },
  {
    id: 'frankenstein',
    title: 'Frankenstein',
    author: 'Mary Shelley',
    category: 'Fiction',
    year: 'First published 1818',
    cover: './assets/images/book-frankenstein.svg',
    alt: 'Charcoal cloth hardcover edition of Frankenstein by Mary Shelley',
    shortDescription:
      'The pioneering gothic novel exploring ambition, creation, and moral responsibility.',
    fullDescription:
      'Mary Shelley’s enduring story follows Victor Frankenstein and the sentient being he brings to life, raising timeless questions about empathy, isolation, and scientific responsibility.',
    note: 'Verified public-domain literary classic curated for the BookVerse v1.0 showcase.',
  },
  {
    id: 'two-chief-world-systems',
    title: 'Dialogue Concerning the Two Chief World Systems',
    author: 'Galileo Galilei',
    category: 'Science',
    year: 'First published 1632',
    cover: './assets/images/book-galileo.svg',
    alt: 'Forest green hardcover edition of Dialogue Concerning the Two Chief World Systems by Galileo Galilei',
    shortDescription:
      'A landmark astronomical dialogue comparing the Copernican and Ptolemaic models.',
    fullDescription:
      'Presented as a four-day conversation among three interlocutors, Galileo’s masterpiece invites readers to weigh observational evidence, geometry, and motion in understanding the cosmos.',
    note: 'Verified historical science classic curated for the BookVerse v1.0 showcase.',
  },
  {
    id: 'the-histories',
    title: 'The Histories',
    author: 'Herodotus',
    category: 'History',
    year: 'Written c. 440 BCE',
    cover: './assets/images/book-herodotus.svg',
    alt: 'Warm amber terracotta hardcover edition of The Histories by Herodotus',
    shortDescription:
      'An expansive ancient inquiry chronicling cultures, travel, and the Greco-Persian Wars.',
    fullDescription:
      'Often regarded as the first major work of history in Western literature, Herodotus weaves together eyewitness accounts, geography, and storytelling across the ancient Mediterranean world.',
    note: 'Verified classical historical text curated for the BookVerse v1.0 showcase.',
  },
  {
    id: 'self-reliance',
    title: 'Self-Reliance',
    author: 'Ralph Waldo Emerson',
    category: 'Personal Development',
    year: 'First published 1841',
    cover: './assets/images/book-emerson.svg',
    alt: 'Muted sage-cream hardcover edition of Self-Reliance by Ralph Waldo Emerson',
    shortDescription:
      'An inspiring essay championing independent judgment, authenticity, and moral courage.',
    fullDescription:
      'Published in Emerson’s Essays: First Series, this classic work encourages readers to trust their own reasoned conscience, resist unthinking conformity, and cultivate quiet integrity.',
    note: 'Verified public-domain philosophical essay curated for the BookVerse v1.0 showcase.',
  },
];

export const AUTHORS = [
  {
    name: 'Jane Austen',
    years: '1775–1817',
    photo: './assets/images/author-austen.jpg',
    alt: 'Classical portrait illustration of author Jane Austen',
    bio: 'English novelist celebrated for her keen irony, social insight, and enduring portraits of everyday life.',
    popularBook: 'Pride and Prejudice',
  },
  {
    name: 'Charles Darwin',
    years: '1809–1882',
    photo: './assets/images/author-darwin.jpg',
    alt: 'Archival sepia portrait of naturalist Charles Darwin',
    bio: 'English naturalist and biologist whose theory of evolution by natural selection transformed modern science.',
    popularBook: 'On the Origin of Species',
  },
  {
    name: 'Frederick Douglass',
    years: 'c. 1818–1895',
    photo: './assets/images/author-douglass.jpg',
    alt: 'Archival sepia portrait of author and statesman Frederick Douglass',
    bio: 'American abolitionist, orator, and writer whose memoirs stand as defining works of American literature.',
    popularBook: 'Narrative of the Life of Frederick Douglass',
  },
  {
    name: 'Marcus Aurelius',
    years: '121–180 CE',
    photo: './assets/images/author-aurelius.jpg',
    alt: 'Classical marble bust portrait of Marcus Aurelius',
    bio: 'Roman emperor and Stoic philosopher remembered for his candid personal writings on virtue and calm resolve.',
    popularBook: 'Meditations',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Sample Reader A',
    role: 'Literature Student (Placeholder)',
    quote:
      '“BookVerse feels like stepping into a quiet, sunlit reading room. Discovering classic editions by category makes research genuinely enjoyable.”',
    rating: 5,
  },
  {
    name: 'Sample Reader B',
    role: 'University Researcher (Placeholder)',
    quote:
      '“The calm editorial typography and clean book previews keep the focus where it belongs—on the ideas and the books themselves.”',
    rating: 5,
  },
  {
    name: 'Sample Reader C',
    role: 'Lifelong Reader (Placeholder)',
    quote:
      '“From philosophy to natural science, the curated layout makes it effortless to find a thoughtful next read on both desktop and phone.”',
    rating: 5,
  },
];

/** Create an element with optional class name and text content safely. */
function createEl(tag, className = '', text = '') {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

/** Refresh Lucide CDN icons safely. */
export function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

/** Render book cards based on active category filter. */
export function renderBooks(activeCategory, onSelectBook) {
  const grid = document.getElementById('books-grid');
  const emptyState = document.getElementById('empty-filter-state');
  const emptyTitle = document.getElementById('empty-filter-title');
  const status = document.getElementById('filter-status');

  const filtered =
    activeCategory === 'All'
      ? BOOKS
      : BOOKS.filter((book) => book.category === activeCategory);

  grid.innerHTML = '';

  if (filtered.length === 0) {
    emptyState.hidden = false;
    emptyTitle.textContent = `No featured titles in ${activeCategory} yet.`;
    status.textContent = `Showing 0 books in ${activeCategory}`;
    refreshIcons();
    return;
  }

  emptyState.hidden = true;
  status.textContent =
    activeCategory === 'All'
      ? `Showing all ${filtered.length} featured books`
      : `Showing ${filtered.length} book${filtered.length === 1 ? '' : 's'} in ${activeCategory}`;

  const fragment = document.createDocumentFragment();

  filtered.forEach((book) => {
    const card = createEl('article', 'book-card');

    const coverWrap = createEl('div', 'book-cover-wrap');
    const img = createEl('img', 'book-cover');
    img.src = book.cover;
    img.alt = book.alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.width = 450;
    img.height = 600;
    coverWrap.appendChild(img);

    const body = createEl('div', 'book-body');

    const metaRow = createEl('div', 'book-meta-row');
    metaRow.appendChild(createEl('span', 'badge', book.category));
    metaRow.appendChild(createEl('span', 'book-year', book.year));

    body.appendChild(metaRow);
    body.appendChild(createEl('h3', 'book-title', book.title));
    body.appendChild(createEl('p', 'book-author', book.author));
    body.appendChild(createEl('p', 'book-excerpt', book.shortDescription));

    const btn = createEl('button', 'btn btn--outline btn--sm book-card-btn', 'Explore Details');
    btn.type = 'button';
    btn.setAttribute('aria-label', `Explore details for ${book.title}`);
    const icon = createEl('i');
    icon.setAttribute('data-lucide', 'arrow-right');
    icon.setAttribute('aria-hidden', 'true');
    btn.appendChild(icon);
    btn.addEventListener('click', () => onSelectBook(book));

    body.appendChild(btn);
    card.appendChild(coverWrap);
    card.appendChild(body);
    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
  refreshIcons();
}

/** Render filter chips above featured books. */
export function renderFilterChips(activeCategory, onSelectCategory) {
  const container = document.getElementById('filter-chips');
  const options = ['All', ...BOOKS.map((b) => b.category)];
  const unique = [...new Set(options)];

  container.innerHTML = '';
  const fragment = document.createDocumentFragment();

  unique.forEach((cat) => {
    const chip = createEl('button', 'filter-chip', cat === 'All' ? 'All Books' : cat);
    chip.type = 'button';
    chip.setAttribute('aria-pressed', String(activeCategory === cat));
    if (activeCategory === cat) chip.classList.add('is-active');
    chip.addEventListener('click', () => onSelectCategory(cat, false));
    fragment.appendChild(chip);
  });

  container.appendChild(fragment);
}

/** Render the 8 interactive category cards and footer category shortcuts. */
export function renderCategories(activeCategory, onSelectCategory) {
  const grid = document.getElementById('categories-grid');
  const footerList = document.getElementById('footer-categories');

  grid.innerHTML = '';
  footerList.innerHTML = '';

  const gridFrag = document.createDocumentFragment();
  const footerFrag = document.createDocumentFragment();

  CATEGORIES.forEach((cat) => {
    const card = createEl('button', 'category-card');
    card.type = 'button';
    card.dataset.category = cat.id;
    card.setAttribute('aria-pressed', String(activeCategory === cat.id));
    if (activeCategory === cat.id) card.classList.add('is-active');

    const iconWrap = createEl('span', 'category-icon');
    const icon = createEl('i');
    icon.setAttribute('data-lucide', cat.icon);
    icon.setAttribute('aria-hidden', 'true');
    iconWrap.appendChild(icon);

    card.appendChild(iconWrap);
    card.appendChild(createEl('span', 'category-name', cat.id));
    card.appendChild(createEl('span', 'category-desc', cat.description));
    card.appendChild(createEl('span', 'category-count', cat.count));

    card.addEventListener('click', () => onSelectCategory(cat.id, true));
    gridFrag.appendChild(card);

    // Footer shortcut
    const li = createEl('li');
    const footerBtn = createEl('button', 'footer-category-btn', cat.id);
    footerBtn.type = 'button';
    footerBtn.addEventListener('click', () => onSelectCategory(cat.id, true));
    li.appendChild(footerBtn);
    footerFrag.appendChild(li);
  });

  grid.appendChild(gridFrag);
  footerList.appendChild(footerFrag);
  refreshIcons();
}

/** Render the 4 verified historical author profiles. */
export function renderAuthors() {
  const grid = document.getElementById('authors-grid');
  const fragment = document.createDocumentFragment();

  AUTHORS.forEach((author) => {
    const card = createEl('article', 'author-card reveal');

    const photoWrap = createEl('div', 'author-photo-wrap');
    const img = createEl('img', 'author-photo');
    img.src = author.photo;
    img.alt = author.alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.width = 450;
    img.height = 600;
    photoWrap.appendChild(img);

    const body = createEl('div', 'author-body');
    body.appendChild(createEl('span', 'author-years', author.years));
    body.appendChild(createEl('h3', 'author-name', author.name));
    body.appendChild(createEl('p', 'author-bio', author.bio));

    const work = createEl('div', 'author-work');
    work.appendChild(createEl('span', '', 'Popular Work'));
    work.appendChild(document.createTextNode(author.popularBook));

    body.appendChild(work);
    card.appendChild(photoWrap);
    card.appendChild(body);
    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
}

/** Render the 3 clearly labeled sample testimonials. */
export function renderTestimonials() {
  const grid = document.getElementById('testimonials-grid');
  const fragment = document.createDocumentFragment();

  TESTIMONIALS.forEach((item) => {
    const card = createEl('article', 'testimonial-card reveal');

    const top = createEl('div', 'testimonial-top');
    const stars = createEl('div', 'stars');
    stars.setAttribute('aria-label', `${item.rating} out of 5 stars`);
    for (let i = 0; i < item.rating; i += 1) {
      const star = createEl('i');
      star.setAttribute('data-lucide', 'star');
      star.setAttribute('aria-hidden', 'true');
      stars.appendChild(star);
    }
    top.appendChild(stars);
    top.appendChild(createEl('span', 'sample-tag', 'Sample Testimonial'));

    const quote = createEl('blockquote', 'testimonial-quote', item.quote);

    const reader = createEl('div', 'testimonial-reader');
    reader.appendChild(createEl('p', 'reader-name', item.name));
    reader.appendChild(createEl('p', 'reader-role', item.role));

    card.appendChild(top);
    card.appendChild(quote);
    card.appendChild(reader);
    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
  refreshIcons();
}
