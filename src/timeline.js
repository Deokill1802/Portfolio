/* Frise du parcours : la sélection d'une année met à jour état actif, texte et illustration. */

import { asset } from './lib/frame-player.js';
import { el } from './lib/links.js';
import { pick } from './i18n.js';

// Étapes de la frise ; les textes sont bilingues { fr, en } (lus avec pick).
const steps = [
  {
    year: '2023',
    title: { fr: 'Début de ma licence informatique', en: 'Starting my Computer Science degree' },
    subtitle: { fr: 'Licence informatique', en: 'Bachelor’s in Computer Science' },
    detail: { fr: 'Technolac — Université Savoie Mont Blanc', en: 'Technolac — Savoie Mont Blanc University' },
  },
  {
    year: '2024',
    title: { fr: 'L2 · Projet Libdocto', en: 'Year 2 · Libdocto project' },
    subtitle: { fr: 'Deuxième année de licence', en: 'Second year of the bachelor’s' },
    detail: { fr: 'Projet Libdocto', en: 'Libdocto project' },
    extra: {
      fr: 'Enseignement en école : cours éducatifs dans le cadre du projet Partenaire Scientifique pour la classe',
      en: 'Teaching in schools: educational classes as part of the “Scientific Partner for the Classroom” programme',
    },
  },
  {
    year: '2025',
    title: { fr: 'L3 · Volute & Atlas', en: 'Year 3 · Volute & Atlas' },
    subtitle: { fr: 'Troisième année de licence', en: 'Third year of the bachelor’s' },
    detail: { fr: 'Projets Volute et Atlas', en: 'Volute and Atlas projects' },
  },
  {
    year: '2026',
    title: { fr: 'M1 · Fête des Gosses', en: 'Master’s Year 1 · Fête des Gosses' },
    subtitle: { fr: 'Première année de master', en: 'First year of the master’s' },
    detail: { fr: 'Projet Fête des Gosses', en: 'Fête des Gosses project' },
  },
];

const rail = document.getElementById('frise');
const card = document.getElementById('parcours-carte');
const fields = {
  year: document.getElementById('parcours-annee'),
  title: document.getElementById('parcours-titre'),
  subtitle: document.getElementById('parcours-sous-titre'),
  detail: document.getElementById('parcours-detail'),
  extra: document.getElementById('parcours-extra'), // ligne optionnelle
};
const art = document.getElementById('parcours-illustration');

/** Affiche l'étape choisie et rejoue la transition de la carte. */
function select(index) {
  const step = steps[index];
  [...rail.children].forEach((button, i) =>
    button.setAttribute('aria-pressed', String(i === index)),
  );
  for (const key of Object.keys(fields)) fields[key].textContent = pick(step[key] ?? '');
  fields.extra.hidden = !step.extra;
  art.src = asset(`04-parcours/illustration-${step.year}.webp`);
  card.classList.remove('is-changing');
  void card.offsetWidth; // relance l'animation CSS
  card.classList.add('is-changing');
}

/** Construit la frise et sélectionne la première année. */
export function initTimeline() {
  steps.forEach((step, index) =>
    rail.append(
      el(
        'button',
        { class: 'timeline__year', type: 'button', 'aria-pressed': 'false', onclick: () => select(index) },
        el('span', { class: 'timeline__label', text: step.year }),
        el('i', { class: 'timeline__dot' }),
      ),
    ),
  );
  select(0);
}
