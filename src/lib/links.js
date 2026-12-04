/* Liens pilotés par la configuration : actifs si renseignés, neutralisés sinon. */

const MISSING_HINT = 'Bientôt disponible';

/**
 * Active un lien si son URL est connue, sinon le désactive visiblement.
 * @param {HTMLAnchorElement} link
 * @param {string} url
 */
export function applyLink(link, url) {
  if (!url) {
    link.removeAttribute('href');
    link.setAttribute('aria-disabled', 'true');
    link.classList.add('is-missing');
    link.title = MISSING_HINT;
    return;
  }
  link.href = url;
  link.removeAttribute('aria-disabled');
  link.classList.remove('is-missing');
  link.removeAttribute('title');
  if (/^https?:/.test(url) || /\.pdf$/i.test(url)) {
    link.target = '_blank';
    link.rel = 'noopener';
  }
}

/** Crée un élément avec classes, attributs et enfants. */
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (value !== false && value != null) node.setAttribute(key, value === true ? '' : value);
  }
  node.append(...children.filter(Boolean));
  return node;
}
