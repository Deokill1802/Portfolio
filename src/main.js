/* Point d'entrée : préférences, liens de configuration, puis chaque section. */

import { applyStatic, initLangToggle } from './i18n.js';
import { siteConfig } from './site.config.js';
import { initSettings } from './lib/settings.js';
import { applyLink } from './lib/links.js';
import { initBook } from './book.js';
import { initProfile } from './profile.js';
import { initTimeline } from './timeline.js';
import { initContact } from './contact.js';
import { initReveal } from './lib/reveal.js';

/** Branche les liens marqués data-link sur les valeurs de la configuration. */
function initConfigLinks() {
  const urls = {
    cv: siteConfig.cvUrl,
    github: siteConfig.social.github,
    linkedin: siteConfig.social.linkedin,
  };
  document.querySelectorAll('[data-link]').forEach(link => applyLink(link, urls[link.dataset.link]));
}

/** Bascule le libellé « Email » : un clic affiche l'adresse, un second la masque. */
function initEmailReveal() {
  const link = document.querySelector('[data-email-toggle]');
  if (!link || !siteConfig.email) return;
  const toggle = () => {
    const revealed = link.classList.toggle('is-revealed');
    link.firstChild.textContent = revealed ? siteConfig.email : 'Email ';
    link.setAttribute('aria-expanded', String(revealed));
  };
  link.addEventListener('click', toggle);
  link.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    toggle();
  });
}

applyStatic();
initLangToggle();
initSettings();
initConfigLinks();
initEmailReveal();
initBook();
initProfile();
initTimeline();
initContact();
initReveal();
