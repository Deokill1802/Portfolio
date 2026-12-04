/* Contenu HTML des applications de l'écran. Chaque fonction remplit le corps de la fenêtre. */

import { siteConfig, projects } from './site.config.js';
import { asset } from './lib/frame-player.js';
import { applyLink, el } from './lib/links.js';
import { getSetting, setSetting } from './lib/settings.js';
import { closeWindow } from './lib/window.js';
import { APPS } from './desk-data.js';
import { tx } from './i18n.js';

const CARD_TINTS = ['#dfe6ff', '#ffe0e0', '#fff7a8', '#dff3ea'];
const START_BOARD = ['♜♞♝♛♚♝♞♜', '♟♟♟♟♟♟♟♟', '', '', '', '', '♙♙♙♙♙♙♙♙', '♖♘♗♕♔♗♘♖'];

const heading = (kicker, text) =>
  el('div', { class: 'app__head' }, el('p', { class: 'app__kicker', text: kicker }), el('p', { class: 'app__lead', text }));

/** Lien « Voir le projet » branché sur la configuration. */
function projectLink(project) {
  const link = el('a', { class: 'app__link', 'aria-label': `${tx('Voir le projet', 'View project')} ${project.name}` }, tx('Voir le projet ↗', 'View project ↗'));
  applyLink(link, siteConfig.projects[project.id]);
  return link;
}

/** Ferme la fenêtre puis fait défiler jusqu'à une section. */
function goToSection(id) {
  closeWindow();
  document.getElementById(id).scrollIntoView();
}

function renderNotes(body) {
  const lines = [
    tx('Des interfaces lisibles et vivantes.', 'Clear, lively interfaces.'),
    tx('Des projets web, du design et des applications.', 'Web projects, design and apps.'),
    tx('Des expériences qui donnent envie d’explorer.', 'Experiences that make you want to explore.'),
    tx('Échecs · LEGO · musique · jeux vidéo', 'Chess · LEGO · music · video games'),
  ];
  body.append(
    heading(tx('Carnet d’idées', 'Idea notebook'), tx('Ce que j’aime construire', 'What I love to build')),
    el('ul', { class: 'app__lines' }, ...lines.map(text => el('li', { text }))),
    el('button', { class: 'pill', type: 'button', onclick: () => goToSection('contact') }, tx('Une idée ? Parlons-en.', 'Got an idea? Let’s talk.')),
  );
}

function renderChrome(body) {
  const cards = projects.map((project, index) =>
    el(
      'li',
      { class: 'app__card', style: `background:${CARD_TINTS[index]}` },
      el('img', { src: asset(`02-projets/livre-${project.id}.png`), alt: '', loading: 'lazy' }),
      el('h3', { text: project.name }),
      projectLink(project),
    ),
  );
  body.append(
    el('p', { class: 'app__address', text: tx('⌕ theo-ruel / projets', '⌕ theo-ruel / projects') }),
    heading(tx('Mes projets', 'My projects'), tx('Du premier croquis à la mise en ligne.', 'From the first sketch to going live.')),
    el('ul', { class: 'app__grid' }, ...cards),
  );
}

/** Échiquier libre : on choisit une pièce puis sa case d'arrivée (pas d'arbitrage des règles). */
function renderChess(body) {
  const board = el('div', { class: 'chess', role: 'group', 'aria-label': tx('Échiquier', 'Chessboard') });
  const status = el('p', { class: 'app__lead', role: 'status', text: tx('Blancs contre noirs', 'White versus black') });
  let cells;
  let selected = -1;

  const draw = () => {
    board.replaceChildren(
      ...cells.map((piece, index) =>
        el('button', {
          class: `chess__cell${(index + Math.floor(index / 8)) % 2 ? ' is-dark' : ''}`,
          type: 'button',
          text: piece,
          'aria-label': `${'abcdefgh'[index % 8]}${8 - Math.floor(index / 8)} ${piece || tx('vide', 'empty')}`,
          'aria-pressed': String(index === selected),
          onclick: () => play(index),
        }),
      ),
    );
  };
  const play = index => {
    if (selected < 0) {
      if (!cells[index]) return;
      selected = index;
    } else {
      if (index !== selected) [cells[index], cells[selected]] = [cells[selected], ''];
      selected = -1;
    }
    draw();
    board.children[index].focus();
  };
  const reset = () => {
    cells = START_BOARD.flatMap(row => [...row.padEnd(8, ' ')].map(c => c.trim()));
    selected = -1;
    draw();
  };

  reset();
  body.append(
    heading(tx('À toi de jouer', 'Your move'), tx('Choisis une pièce, puis sa case d’arrivée.', 'Pick a piece, then the square to move it to.')),
    board,
    el('div', { class: 'app__row' }, status, el('button', { class: 'pill', type: 'button', onclick: reset }, tx('Nouvelle partie', 'New game'))),
  );
}

function renderFiles(body, ctx) {
  const cv = el('a', { class: 'app__folder' }, tx('CV ↗', 'Résumé ↗'));
  applyLink(cv, siteConfig.cvUrl);
  const folder = (label, action) => el('button', { class: 'app__folder', type: 'button', onclick: action }, label);
  body.append(
    heading(tx('Mes dossiers', 'My folders'), tx('Projets · parcours · compétences', 'Projects · career · skills')),
    el(
      'div',
      { class: 'app__folders' },
      folder(tx('Projets', 'Projects'), () => goToSection('projets')),
      folder(tx('Parcours', 'Career'), () => goToSection('parcours')),
      folder(tx('Compétences', 'Skills'), () => ctx.openObject('skills')),
      cv,
    ),
  );
}

function renderNetflix(body) {
  const tiles = [
    ['Gravity Falls', 'art-gravity-falls'],
    [tx('Le Chat Potté', 'Puss in Boots'), 'art-chat-potte'],
    [tx('Science-fiction', 'Science fiction'), null],
  ];
  body.append(
    heading(tx('Mes univers favoris', 'My favourite worlds'), tx('À regarder, à revoir, à dessiner.', 'To watch, rewatch and draw.')),
    el(
      'ul',
      { class: 'app__grid app__grid--three' },
      ...tiles.map(([name, art]) =>
        el(
          'li',
          { class: 'app__card app__card--dark' },
          art ? el('img', { src: asset(`03-bureau/interfaces/${art}.png`), alt: '', loading: 'lazy' }) : el('div', { class: 'app__stars', 'aria-hidden': 'true' }),
          el('h3', { text: name }),
        ),
      ),
    ),
  );
}

/** Bascule accessible reliée à une préférence de visite. */
function toggle(label, name) {
  const input = el('input', { type: 'checkbox', role: 'switch' });
  input.checked = getSetting(name);
  input.addEventListener('change', () => setSetting(name, input.checked));
  return el('label', { class: 'app__switch' }, el('span', { text: label }), input);
}

function renderSettings(body) {
  body.append(
    heading(tx('Paramètres', 'Settings'), tx('Une visite à ton rythme.', 'Explore at your own pace.')),
    toggle('Animations', 'animations'),
    toggle(tx('Sons d’interface', 'Interface sounds'), 'sounds'),
    toggle(tx('Contraste renforcé', 'High contrast'), 'contrast'),
    el('p', { class: 'app__note', text: tx('Navigation au clavier : Tab pour parcourir, Entrée pour ouvrir, Échap pour fermer, flèches pour tourner les pages du livre.', 'Keyboard navigation: Tab to move around, Enter to open, Esc to close, arrow keys to turn the pages of the book.') }),
  );
}

function renderSteam(body, ctx) {
  const game = (name, art, action) =>
    el(
      'li',
      { class: 'app__card' },
      art ? el('img', { src: asset(`03-bureau/interfaces/${art}.png`), alt: '', loading: 'lazy' }) : el('div', { class: 'app__bricks', 'aria-hidden': 'true' }),
      el('h3', { text: name }),
      action,
    );
  body.append(
    heading(tx('Ma bibliothèque', 'My library'), tx('Des univers à explorer, des idées à garder.', 'Worlds to explore, ideas to keep.')),
    el(
      'ul',
      { class: 'app__grid app__grid--three' },
      game('Lucky Pip', 'art-lucky-pip', projectLink({ id: 'lucky-pip', name: 'Lucky Pip' })),
      game(tx('Échecs', 'Chess'), 'art-echecs', el('button', { class: 'app__link', type: 'button', onclick: () => ctx.openApp('echecs') }, tx('Découvrir →', 'Discover →'))),
      game(tx('Construction', 'Building'), null, el('button', { class: 'app__link', type: 'button', onclick: () => ctx.openObject('lego-et-r2') }, tx('Découvrir →', 'Discover →'))),
    ),
    el('p', { class: 'app__note', text: tx('Le jeu comme source d’inspiration. Collection personnelle · contenus illustratifs.', 'Games as a source of inspiration. Personal collection · illustrative content.') }),
  );
}

/** Menu Démarrer : lance les autres applications. */
function renderStart(body, ctx) {
  const entries = Object.entries(APPS).filter(([id]) => id !== 'windows');
  body.append(
    heading(tx('Démarrer', 'Start'), tx('Ouvre une application pour explorer.', 'Open an app to explore.')),
    el(
      'ul',
      { class: 'app__launcher' },
      ...entries.map(([id, app]) =>
        el(
          'li',
          {},
          el(
            'button',
            { type: 'button', onclick: () => ctx.openApp(id) },
            el('img', { src: asset(`03-bureau/icones/${id}.svg`), alt: '' }),
            el('span', { text: app.name }),
          ),
        ),
      ),
    ),
  );
}

/** Fonction de rendu de chaque application. */
export const APP_RENDERERS = {
  'bloc-notes': renderNotes,
  chrome: renderChrome,
  echecs: renderChess,
  fichiers: renderFiles,
  netflix: renderNetflix,
  parametres: renderSettings,
  steam: renderSteam,
  windows: renderStart,
};
