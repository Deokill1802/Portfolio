/* Bureau « À propos » : scène en calques, objets cliquables, fiches et applications. */

import { siteConfig } from './site.config.js';
import { asset, frameUrl, loadSequence, playFrames } from './lib/frame-player.js';
import { reduceMotion } from './lib/settings.js';
import { applyLink, el } from './lib/links.js';
import { closeWindow, introImage, openWindow, setIntro } from './lib/window.js';
import { APPS, DECOR, LAYERS, NOTES, OBJECTS, SCENE, SCREEN, SKILLS } from './desk-data.js';
import { APP_RENDERERS } from './apps.js';
import { tx } from './i18n.js';

const REACTION_MS = 260;
const scene = document.getElementById('bureau');
const context = { openApp, openObject };

/** Position en pourcentage d'un rectangle dans un repère donné. */
const place = (x, y, width, height, ref = SCENE) =>
  `left:${(x / ref.width) * 100}%;top:${(y / ref.height) * 100}%;` +
  `width:${(width / ref.width) * 100}%;height:${(height / ref.height) * 100}%`;

const pause = ms => new Promise(resolve => setTimeout(resolve, ms));

/** Joue la séquence d'un objet dans l'image de la fiche (état fixe pendant le chargement). */
async function animateObject(image, id, isStale) {
  if (reduceMotion()) return;
  try {
    const frames = await loadSequence(`objet-${id}`);
    if (!isStale()) await playFrames(image, frames, { isCancelled: isStale });
  } catch {
    /* séquence indisponible : l'image fixe reste affichée */
  }
}

/** Rangée de vignettes (compétences ou notes), chacune rejouant son animation au clic. */
function thumbnails(items, prefix, isStale) {
  return el(
    'ul',
    { class: 'fiche__badges' },
    ...items.map(([id, name]) => {
      const image = el('img', { src: asset(`03-bureau/objets/${prefix}-${id}.png`), alt: '' });
      const replay = () => animateObject(image, `${prefix}-${id}`, isStale);
      return el('li', {}, el('button', { type: 'button', onclick: replay }, image, el('span', { text: name })));
    }),
  );
}

/** Bouton principal d'une fiche : retour au bureau, ou ouverture du CV. */
function ficheAction(id) {
  if (id !== 'cv') {
    return el('button', { class: 'pill', type: 'button', onclick: closeWindow }, tx('Revenir au bureau', 'Back to the desk'));
  }
  const link = el('a', { class: 'pill' }, tx('Ouvrir le CV ↗', 'Open my résumé ↗'));
  applyLink(link, siteConfig.cvUrl);
  return link;
}

function renderFiche(id, body, isStale) {
  const [, , sentence] = OBJECTS[id];
  const image = el('img', { class: 'fiche__media', src: asset(`03-bureau/objets/${id}.png`), alt: '' });
  const extra =
    id === 'skills' ? thumbnails(SKILLS, 'skill', isStale) : id === 'post-it' ? thumbnails(NOTES, 'note', isStale) : null;
  body.append(image, el('p', { class: 'fiche__text', text: sentence }), extra, ficheAction(id));
  animateObject(image, id, isStale);
}

/** Ouvre la fiche d'un objet du bureau. */
function openObject(id) {
  openWindow({
    title: OBJECTS[id][1],
    kind: id.startsWith('photo-') ? 'photo' : 'fiche',
    render: (body, isStale) => renderFiche(id, body, isStale),
  });
}

/** Joue la séquence d'ouverture d'une application avant de révéler la fenêtre HTML. */
async function playAppIntro(id, isStale) {
  if (reduceMotion()) return;
  introImage.src = frameUrl(`app-${id}`, 0);
  setIntro(true);
  try {
    const frames = await loadSequence(`app-${id}`);
    if (!isStale()) await playFrames(introImage, frames, { isCancelled: isStale });
  } catch {
    /* séquence indisponible : on affiche directement la fenêtre */
  }
  if (!isStale()) setIntro(false);
}

/** Ouvre une application de l'écran. */
function openApp(id) {
  const isStale = openWindow({
    title: APPS[id].title,
    kind: 'app',
    render: body => APP_RENDERERS[id](body, context),
  });
  playAppIntro(id, isStale);
}

/** Petite réaction de l'objet, puis ouverture de sa fiche ou de l'écran. */
async function activate(button, id) {
  if (button.classList.contains('is-reacting')) return;
  if (!reduceMotion()) {
    button.classList.add('is-reacting');
    await pause(REACTION_MS);
    button.classList.remove('is-reacting');
  }
  if (id === 'ecran') openApp('windows');
  else openObject(id);
}

function buildLayer([id, x, y, width, height, angle = 0], index) {
  const image = el('img', { src: asset(`03-bureau/objets/${id}.png`), alt: '', draggable: 'false' });
  if (angle) image.style.rotate = `${angle}deg`;
  const style = `${place(x, y, width, height)};z-index:${index + 1}`;
  if (DECOR.has(id)) return el('div', { class: 'desk__item desk__item--decor', style }, image);
  const label = id === 'ecran' ? tx('Écran : ouvrir le menu des applications', 'Screen: open the apps menu') : OBJECTS[id][0];
  const button = el('button', { class: 'desk__item', type: 'button', style, 'aria-label': label }, image);
  button.addEventListener('click', () => activate(button, id));
  return button;
}

/** Contenu de l'écran et zones cliquables alignées sur ses icônes. */
function buildScreen() {
  const ref = { width: SCREEN.contentWidth, height: SCREEN.contentHeight };
  const screen = el(
    'div',
    { class: 'desk__screen', style: `${place(SCREEN.x, SCREEN.y, SCREEN.width, SCREEN.height)};z-index:14` },
    el('img', { src: asset('03-bureau/interfaces/windows-bureau.png'), alt: '', draggable: 'false' }),
  );
  for (const [id, app] of Object.entries(APPS)) {
    screen.append(
      el('button', {
        class: 'desk__app',
        type: 'button',
        style: place(...app.zone, ref),
        'aria-label': `${tx('Ouvrir', 'Open')} ${app.name}`,
        onclick: () => openApp(id),
      }),
    );
  }
  return screen;
}

/** Construit la scène du bureau. */
export function initDesk() {
  scene.append(
    el('img', { class: 'desk__background', src: asset('03-bureau/fond-bureau.png'), alt: '', draggable: 'false' }),
    ...LAYERS.map(buildLayer),
    buildScreen(),
  );
}
