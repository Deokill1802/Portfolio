/* Langue du site (fr / en) : paramètre ?lang=, sinon choix mémorisé, sinon langue du navigateur. */

const KEY = 'portfolio-lang';
const SUPPORTED = ['fr', 'en'];

/** Textes fixes de la page (index.html), par langue. */
const STRINGS = {
  fr: {
    'meta.title': 'Théo Ruel — Portfolio Développeur Full Stack, Master Informatique',
    'meta.description': 'Théo Ruel, développeur full stack en master informatique à l’Université Savoie Mont Blanc : sites web animés, plateforme Next.js + Supabase, parcours, contact.',
    'lang.switch': 'Switch to English',
    skip: 'Aller au contenu',
    'nav.home': 'Théo Ruel — accueil',
    'nav.label': 'Navigation principale',
    'nav.projects': 'Projets',
    'nav.about': 'À propos',
    'nav.contact': 'Contact',
    'hero.main': 'Etudiant Master Informatique',
    'hero.sub': 'Développeur Full Stack',
    'hero.alt': 'Théo, illustré, qui salue de la main',
    'hero.cta': 'Découvrir mes projets',
    'projects.scroll': 'ou faites défiler',
    'projects.title': 'Projets',
    'book.label': 'Livre des projets — flèches gauche et droite pour tourner les pages',
    'book.prev': 'Projet précédent',
    'book.next': 'Projet suivant',
    'project.view': 'Voir le projet',
    'about.title': 'À propos de moi',
    'about.hint': 'Cliquez sur les objets pour explorer.',
    'path.title': 'Mon parcours',
    'path.hint': 'Sélectionnez une année',
    'path.label': 'Années du parcours',
    'contact.title': 'Me contacter',
    'letter.write': 'Écris-moi',
    'letter.close': 'Fermer la lettre',
    'letter.email': 'Votre email',
    'letter.message': 'Votre message',
    'letter.send': 'Envoyer',
    footer: 'Théo Ruel — Etudiant Master Informatique · Développeur Full Stack',
    'footer.top': 'Retour en haut',
    'window.close': 'Fermer la fenêtre',
  },
  en: {
    'meta.title': 'Théo Ruel — Full Stack Developer Portfolio, Computer Science Master’s Student',
    'meta.description': 'Théo Ruel, full stack developer and computer science master’s student at Savoie Mont Blanc University: animated websites, a Next.js + Supabase platform, background, contact.',
    'lang.switch': 'Passer en français',
    skip: 'Skip to content',
    'nav.home': 'Théo Ruel — home',
    'nav.label': 'Main navigation',
    'nav.projects': 'Projects',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'hero.main': 'Master’s Student in Computer Science',
    'hero.sub': 'Full Stack Developer',
    'hero.alt': 'Illustrated Théo waving hello',
    'hero.cta': 'Explore my projects',
    'projects.scroll': 'or scroll',
    'projects.title': 'Projects',
    'book.label': 'Project book — use the left and right arrows to turn the pages',
    'book.prev': 'Previous project',
    'book.next': 'Next project',
    'project.view': 'View project',
    'about.title': 'About me',
    'about.hint': 'Click the objects to explore.',
    'path.title': 'Career',
    'path.hint': 'Pick a year',
    'path.label': 'Career years',
    'contact.title': 'Contact me',
    'letter.write': 'Write to me',
    'letter.close': 'Close the letter',
    'letter.email': 'Your email',
    'letter.message': 'Your message',
    'letter.send': 'Send',
    footer: 'Théo Ruel — Master’s Student in Computer Science · Full Stack Developer',
    'footer.top': 'Back to top',
    'window.close': 'Close window',
  },
};

/** Robots d'indexation : ils voient la version française, celle du HTML et de l'URL canonique. */
const CRAWLER = /bot|crawl|spider|slurp|lighthouse|inspectiontool/i;

/** Lit la langue demandée dans l'URL, mémorisée, ou déduite du navigateur. */
function detect() {
  const asked = new URLSearchParams(location.search).get('lang');
  if (SUPPORTED.includes(asked)) return asked;
  try {
    const saved = localStorage.getItem(KEY);
    if (SUPPORTED.includes(saved)) return saved;
  } catch { /* stockage indisponible */ }
  if (CRAWLER.test(navigator.userAgent)) return 'fr';
  return navigator.language?.toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

const current = detect();

/** Langue active du site. */
export const lang = () => current;

/**
 * Renvoie la version dans la langue active d'un texte bilingue.
 * @param {string | {fr: string, en: string}} value
 */
export const pick = value =>
  typeof value === 'string' || Array.isArray(value) ? value : value[current] ?? value.fr;

/** Choisit entre un texte français et son équivalent anglais. */
export const tx = (fr, en) => (current === 'en' ? en : fr);

/**
 * Texte fixe traduit ; `{nom}` est remplacé par vars.nom.
 * @param {string} key
 * @param {Record<string, string>} [vars]
 */
export function t(key, vars = {}) {
  const text = STRINGS[current][key] ?? STRINGS.fr[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? '');
}

/** Mémorise la langue choisie puis recharge la page dans cette langue. */
export function setLang(next) {
  const url = new URL(location.href);
  url.searchParams.delete('lang');
  try {
    localStorage.setItem(KEY, next);
  } catch {
    url.searchParams.set('lang', next);
  }
  location.replace(url);
}

/** Traduit les attributs listés dans data-i18n-attr="attribut:clé;attribut:clé". */
function translateAttributes(node) {
  node.dataset.i18nAttr.split(';').forEach(pair => {
    const [attribute, key] = pair.split(':').map(part => part.trim());
    node.setAttribute(attribute, t(key));
  });
}

/** Traduit le HTML statique : textes, attributs, lettrages, langue et métadonnées. */
export function applyStatic() {
  document.querySelectorAll('[data-i18n]').forEach(node => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-attr]').forEach(translateAttributes);
  if (current === 'en') {
    document.querySelectorAll('img[data-i18n-src]').forEach(img => {
      img.src = img.getAttribute('src').replace(/\.png$/, '-en.png');
    });
  }
  document.documentElement.lang = current;
  document.title = t('meta.title');
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));
}

/** Ajoute dans la barre de navigation le bouton FR / EN (langue active en surbrillance). */
export function initLangToggle() {
  const target = current === 'fr' ? 'en' : 'fr';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'nav__lang';
  button.setAttribute('aria-label', t('lang.switch'));
  SUPPORTED.forEach(code => {
    const label = document.createElement('span');
    label.textContent = code.toUpperCase();
    label.className = code === current ? 'is-active' : '';
    button.append(label);
  });
  button.addEventListener('click', () => setLang(target));
  document.querySelector('.nav__cv-wrap')?.prepend(button);
}
