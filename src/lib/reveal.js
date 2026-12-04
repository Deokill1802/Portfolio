/* Apparition douce des blocs quand ils entrent dans l'écran. */

import { reduceMotion } from './settings.js';

const TARGETS =
  '.projects__head, .book, .projects__legend, .about__title, .desk, .path__head, .timeline, .path__card, .contact__intro, .letter';

/** Masque les blocs hors écran puis les révèle à leur entrée (désactivé sans animations). */
export function initReveal() {
  if (reduceMotion() || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
  );
  document.querySelectorAll(TARGETS).forEach(node => {
    node.classList.add('reveal');
    observer.observe(node);
  });
}
