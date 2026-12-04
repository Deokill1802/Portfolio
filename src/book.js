/* Livre des projets : couverture, pages projet puis dos ; une feuille tourne, la légende suit. */

import { siteConfig, projects } from './site.config.js';
import { frameUrl, loadSequence, playFrames } from './lib/frame-player.js';
import { reduceMotion } from './lib/settings.js';
import { applyLink, el } from './lib/links.js';
import { openProjectSheet } from './project-sheet.js';
import { t, tx } from './i18n.js';

// Pages du livre dans l'ordre de lecture (cycle : le dos revient à la couverture).
const PAGES = [
  { id: 'couverture', label: t('projects.title'), alt: tx('Livre des projets fermé, vu de face', 'Closed project book, front view') },
  ...projects.map(project => ({ id: project.id, project })),
  { id: 'dos', label: tx('Fin du livre', 'End of the book'), alt: tx('Dos du livre des projets', 'Back cover of the project book') },
];
const COUNT = PAGES.length;
const stage = document.getElementById('livre');
const image = document.getElementById('livre-image');
const marks = document.getElementById('livre-marque-pages');
const number = document.getElementById('projet-numero');
const title = document.getElementById('projet-titre');
const link = document.getElementById('projet-lien');

// Zone cliquable posée sur le livre : ouvre le livre, la fiche du projet, ou revient à la couverture.
const sheetButton = el('button', { class: 'book__open', type: 'button', onclick: openCurrent });

let current = 0; // page réellement affichée
let target = 0; // page demandée
let running = false;

const poster = index => frameUrl(`livre-${PAGES[index].id}`, 0);
const pad = index => String(index).padStart(2, '0');

/** Action du clic sur le livre selon la page demandée. */
function openCurrent() {
  const page = PAGES[target];
  if (page.project) openProjectSheet(page.project);
  else goTo(target === 0 ? 1 : 0);
}

/** Légende d'une page projet : numéro, titre, lien. */
function syncProjectLegend(project) {
  number.textContent = pad(target);
  title.textContent = `${pad(target)} / ${project.name}`;
  applyLink(link, siteConfig.projects[project.id]);
  link.setAttribute('aria-label', `${t('project.view')} ${project.name}`);
  image.alt = tx(`Livre ouvert sur le projet ${project.name}`, `Book open on the ${project.name} project`);
  sheetButton.setAttribute('aria-label', tx(`Ouvrir la fiche du projet ${project.name}`, `Open the ${project.name} project sheet`));
  sheetButton.dataset.hint = tx('Voir la fiche', 'View details');
}

/** Légende de la couverture ou du dos : pas de lien, le clic ouvre ou referme le livre. */
function syncCoverLegend(page) {
  number.textContent = '—';
  title.textContent = page.label;
  image.alt = page.alt;
  const opening = target === 0;
  sheetButton.setAttribute('aria-label', opening ? tx('Ouvrir le livre', 'Open the book') : tx('Revenir à la couverture', 'Back to the cover'));
  sheetButton.dataset.hint = opening ? tx('Ouvrir le livre', 'Open the book') : tx('Refermer', 'Close');
}

/** Met à jour marque-page actif, numéro, titre et lien pour la page demandée. */
function syncLegend() {
  const page = PAGES[target];
  [...marks.children].forEach((mark, index) =>
    mark.setAttribute('aria-pressed', String(index + 1 === target)),
  );
  link.style.visibility = page.project ? '' : 'hidden';
  if (page.project) syncProjectLegend(page.project);
  else syncCoverLegend(page);
}

/** Prochaine page sur le plus court chemin vers la cible. */
function nextStep() {
  const forward = (target - current + COUNT) % COUNT <= COUNT / 2;
  return { forward, next: (current + (forward ? 1 : -1) + COUNT) % COUNT };
}

/** Tourne une feuille ; la séquence est lue à l'envers pour reculer. */
async function turnPage({ forward, next }) {
  if (reduceMotion()) return;
  const [from, to] = forward ? [current, next] : [next, current];
  const frames = await loadSequence(`livre-transition-${PAGES[from].id}-vers-${PAGES[to].id}`);
  await playFrames(image, frames, { reverse: !forward });
}

/** Rejoint la page cible feuille par feuille, sans jamais superposer deux lectures. */
async function drain() {
  if (running) return;
  running = true;
  try {
    while (current !== target) {
      const step = nextStep();
      await turnPage(step);
      current = step.next;
      image.src = poster(current);
    }
  } catch {
    // Séquence indisponible : on affiche directement la page demandée.
    current = target;
    image.src = poster(current);
  } finally {
    running = false;
  }
}

function goTo(index) {
  target = (index + COUNT) % COUNT;
  syncLegend();
  drain();
}

/** Un bouton par projet (accès direct au clavier et aux lecteurs d'écran). */
function buildMarks() {
  projects.forEach((project, index) =>
    marks.append(
      el('button', {
        class: 'book__mark',
        type: 'button',
        text: project.name,
        'aria-label': `${tx('Projet', 'Project')} ${project.name}`,
        'aria-pressed': 'false',
        onclick: () => goTo(index + 1),
      }),
    ),
  );
}

/** Initialise le livre : image fixe d'abord, séquences chargées à la demande. */
export function initBook() {
  buildMarks();
  marks.before(sheetButton);
  image.src = poster(0);
  syncLegend();
  stage.querySelector('.book__arrow--prev').addEventListener('click', () => goTo(target - 1));
  stage.querySelector('.book__arrow--next').addEventListener('click', () => goTo(target + 1));
  stage.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') goTo(target - 1);
    else if (event.key === 'ArrowRight') goTo(target + 1);
    else return;
    event.preventDefault();
  });
}
