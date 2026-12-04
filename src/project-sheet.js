/* Fiche détaillée d'un projet, ouverte en cliquant sur le livre. */

import { siteConfig } from './site.config.js';
import { projectDetails } from './project-details.js';
import { techItem } from './tech.js';
import { pick } from './i18n.js';
import { asset } from './lib/frame-player.js';
import { applyLink, el } from './lib/links.js';
import { openWindow } from './lib/window.js';

/** Libellés fixes de la fiche. */
const LABELS = {
  techs: { fr: 'Technologies utilisées', en: 'Tech stack' },
  open: { fr: 'Voir le projet ↗', en: 'View the project ↗' },
  soon: { fr: 'Bientôt disponible', en: 'Coming soon' },
  context: { fr: 'Contexte', en: 'Context' },
  did: { fr: 'Ce que j’ai fait', en: 'What I did' },
  realisation: { fr: 'Réalisation', en: 'How it was built' },
  learned: { fr: 'Ce que j’ai appris', en: 'What I learned' },
  gallery: { fr: 'Captures d’écran', en: 'Screenshots' },
  thumb: { fr: 'Afficher la capture', en: 'Show screenshot' },
};

/** Bouton vers le projet en ligne, neutralisé tant qu'il n'est pas publié. */
function projectLink(project) {
  const url = siteConfig.projects[project.id];
  const link = el('a', { class: 'pill sheet__link', text: pick(url ? LABELS.open : LABELS.soon) });
  applyLink(link, url);
  return link;
}

/** En-tête : type de projet, description, rangée de technologies et lien. */
function sheetIntro(project, details) {
  return el('header', { class: 'sheet__intro' },
    el('p', { class: 'sheet__kind', text: pick(project.kind) }),
    el('p', { class: 'sheet__description', text: pick(details.description) }),
    el('ul', { class: 'sheet__techs', 'aria-label': pick(LABELS.techs) }, ...details.techs.map(techItem)),
    projectLink(project),
  );
}

/** Les quatre blocs de texte : contexte, rôle, réalisation, apprentissages. */
function sheetSections(details) {
  const blocks = ['context', 'did', 'realisation', 'learned'].map(key =>
    el('section', { class: 'sheet__block' },
      el('h3', { text: pick(LABELS[key]) }),
      el('p', { text: pick(details[key]) }),
    ));
  return el('div', { class: 'sheet__grid' }, ...blocks);
}

/** Galerie : une grande capture et des vignettes qui la remplacent au clic. */
function sheetGallery(details) {
  const [first] = details.screens;
  const main = el('img', { class: 'sheet__shot', src: asset(first.src), alt: pick(first.alt), width: 1440, height: 900 });
  const thumbs = details.screens.map((shot, i) => {
    const button = el('button', {
      type: 'button',
      class: 'sheet__thumb',
      'aria-label': `${pick(LABELS.thumb)} ${i + 1} : ${pick(shot.alt)}`,
      'aria-pressed': i === 0 ? 'true' : 'false',
      onclick: () => showShot(main, shot, button),
    }, el('img', { src: asset(shot.src), alt: '', loading: 'lazy' }));
    return el('li', {}, button);
  });
  return el('section', { class: 'sheet__gallery' },
    el('h3', { text: pick(LABELS.gallery) }),
    el('figure', {}, main, el('figcaption', { text: pick(first.alt) })),
    // Pas de vignettes quand il n'y a qu'une capture.
    thumbs.length > 1 ? el('ul', { class: 'sheet__thumbs' }, ...thumbs) : null,
  );
}

/** Affiche une capture en grand et marque sa vignette comme active. */
function showShot(main, shot, button) {
  main.src = asset(shot.src);
  main.alt = pick(shot.alt);
  main.nextElementSibling.textContent = pick(shot.alt);
  button.closest('.sheet__thumbs').querySelectorAll('.sheet__thumb')
    .forEach(thumb => thumb.setAttribute('aria-pressed', String(thumb === button)));
}

/** Remplit la fenêtre avec toutes les parties de la fiche. */
function renderSheet(project, body) {
  const details = projectDetails[project.id];
  body.append(sheetIntro(project, details), sheetSections(details), sheetGallery(details));
}

/**
 * Ouvre la fiche détaillée d'un projet dans la fenêtre partagée.
 * @param {{id: string, name: string, kind: string | {fr: string, en: string}}} project
 */
export function openProjectSheet(project) {
  openWindow({ title: project.name, kind: 'projet', render: body => renderSheet(project, body) });
}
