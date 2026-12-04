/* Fenêtre modale partagée (fiches d'objets et applications), basée sur <dialog>. */

const dialog = document.getElementById('fenetre');
const title = dialog.querySelector('.window__title');
const body = dialog.querySelector('.window__body');
const intro = dialog.querySelector('.window__intro');
let generation = 0;

/**
 * Ouvre la fenêtre (ou remplace son contenu si elle est déjà ouverte).
 * Le focus est piégé par <dialog> et rendu à l'élément d'origine à la fermeture.
 * @param {{title: string, kind?: string, render: (body: HTMLElement, isStale: () => boolean) => void}} options
 * @returns {() => boolean} fonction indiquant si ce contenu a été remplacé ou fermé
 */
export function openWindow({ title: text, kind = 'fiche', render }) {
  const token = ++generation;
  const isStale = () => token !== generation;
  title.textContent = text;
  dialog.dataset.kind = kind;
  dialog.classList.remove('is-intro');
  body.replaceChildren();
  render(body, isStale);
  if (!dialog.open) dialog.showModal();
  body.scrollTop = 0;
  return isStale;
}

/** Ferme la fenêtre. */
export function closeWindow() {
  if (dialog.open) dialog.close();
}

/** Image servant à jouer la séquence d'ouverture d'une application. */
export const introImage = intro;

/** Affiche ou masque le mode « séquence d'ouverture » (cadre HTML caché). */
export function setIntro(active) {
  dialog.classList.toggle('is-intro', active);
}

dialog.querySelector('.window__close').addEventListener('click', closeWindow);
// Clic sur le fond assombri : fermeture.
dialog.addEventListener('click', event => {
  if (event.target === dialog) closeWindow();
});
dialog.addEventListener('close', () => {
  generation++;
  body.replaceChildren();
  dialog.classList.remove('is-intro');
});
