/**
 * BookVerse — Application Entry Point
 * Wires rendering, category filtering, modals, newsletter validation, and navigation.
 */

import {
  renderBooks,
  renderFilterChips,
  renderCategories,
  renderAuthors,
  renderTestimonials,
  refreshIcons,
} from './books.js';
import { initNavigation, initScrollReveal } from './navigation.js';

let activeCategory = 'All';
let lastFocusedElement = null;

const INFO_CONTENT = {
  about: {
    eyebrow: 'About BookVerse',
    title: 'Our Library Charter',
    paragraphs: [
      'BookVerse brings together the quiet poise of a traditional reading room and the clarity of a modern digital catalog. Every visual choice—from generous margins to serif editorial typography—serves focused reading and discovery.',
      'This v1.0 release is a static editorial landing page featuring verified public-domain classics and historical authors. Future phases may introduce live catalog search, reading lists, and backend newsletter delivery if requested.',
    ],
  },
  privacy: {
    eyebrow: 'Legal Notice',
    title: 'Privacy Policy (Preview)',
    paragraphs: [
      'BookVerse v1.0 is a frontend-only landing page. It does not set tracking cookies, run analytics scripts, create user accounts, or store personal data on any server.',
      'Email addresses entered into the newsletter validation form remain strictly in your browser memory for client-side feedback and are not transmitted or saved.',
    ],
  },
  terms: {
    eyebrow: 'Legal Notice',
    title: 'Terms and Conditions (Preview)',
    paragraphs: [
      'BookVerse v1.0 is provided as a demonstration landing page. Statistics, category totals, contact details, and labeled reader testimonials serve as illustrative placeholders until replaced with verified institutional data.',
      'Featured classic works and historical author entries reflect verified public-domain literature. No borrowing, payment, or account services are active in this version.',
    ],
  },
};

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  lastFocusedElement = document.activeElement;
  modal.hidden = false;
  document.body.classList.add('modal-open');
  requestAnimationFrame(() => modal.classList.add('is-open'));
  const closeBtn = modal.querySelector('.modal-close');
  if (closeBtn) closeBtn.focus();
}

function closeModal(modal) {
  if (!modal || modal.hidden) return;
  modal.classList.remove('is-open');
  document.body.classList.remove('modal-open');
  window.setTimeout(() => {
    modal.hidden = true;
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }, 240);
}

function openBookModal(book) {
  document.getElementById('modal-book-cover').src = book.cover;
  document.getElementById('modal-book-cover').alt = book.alt;
  document.getElementById('modal-book-category').textContent = book.category;
  document.getElementById('modal-book-title').textContent = book.title;
  document.getElementById('modal-book-author').textContent = book.author;
  document.getElementById('modal-book-year').textContent = book.year;
  document.getElementById('modal-book-description').textContent = book.fullDescription;
  document.getElementById('modal-book-note').textContent = book.note;
  openModal('book-modal');
}

function openInfoModal(key) {
  const data = INFO_CONTENT[key];
  if (!data) return;
  document.getElementById('info-modal-eyebrow').textContent = data.eyebrow;
  document.getElementById('info-modal-title').textContent = data.title;
  const body = document.getElementById('info-modal-body');
  body.innerHTML = '';
  data.paragraphs.forEach((text) => {
    const p = document.createElement('p');
    p.textContent = text;
    body.appendChild(p);
  });
  openModal('info-modal');
}

function selectCategory(category, shouldScroll = false) {
  activeCategory = category;
  renderFilterChips(activeCategory, selectCategory);
  renderCategories(activeCategory, selectCategory);
  renderBooks(activeCategory, openBookModal);

  if (shouldScroll) {
    const booksSection = document.getElementById('books');
    if (booksSection) {
      booksSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

function initModals() {
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.closeModal);
      closeModal(target);
    });
  });

  document.querySelectorAll('.modal-overlay').forEach((overlay) => {
    overlay.addEventListener('click', (event) => {
      if (event.target === overlay) closeModal(overlay);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    document.querySelectorAll('.modal-overlay:not([hidden])').forEach((modal) => {
      closeModal(modal);
    });
  });

  const learnMoreBtn = document.getElementById('about-learn-more-btn');
  if (learnMoreBtn) {
    learnMoreBtn.addEventListener('click', () => openInfoModal('about'));
  }

  document.querySelectorAll('[data-info-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openInfoModal(btn.dataset.infoModal));
  });
}

function initNewsletter() {
  const form = document.getElementById('newsletter-form');
  const input = document.getElementById('newsletter-email');
  const feedback = document.getElementById('newsletter-feedback');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = input.value.trim();

    input.classList.remove('is-error');
    feedback.className = 'newsletter-feedback';

    if (!value) {
      input.classList.add('is-error');
      feedback.classList.add('is-error');
      feedback.textContent = 'Please enter your email address before subscribing.';
      input.focus();
      return;
    }

    if (!emailPattern.test(value)) {
      input.classList.add('is-error');
      feedback.classList.add('is-error');
      feedback.textContent = 'Please enter a valid email address (for example, reader@example.com).';
      input.focus();
      return;
    }

    feedback.classList.add('is-info');
    feedback.textContent = `Valid email format (${value}). Demo only: no backend is connected yet, so this email was not stored or sent.`;
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  // Dynamic copyright year
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Render collections
  renderFilterChips(activeCategory, selectCategory);
  renderCategories(activeCategory, selectCategory);
  renderBooks(activeCategory, openBookModal);
  renderAuthors();
  renderTestimonials();

  // Reset filter button inside empty-category state
  const resetBtn = document.getElementById('reset-filter-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => selectCategory('All', false));
  }

  // Initialize interactions
  initModals();
  initNewsletter();
  initNavigation();
  initScrollReveal();
  refreshIcons();
});
