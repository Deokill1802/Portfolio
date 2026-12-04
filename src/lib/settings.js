/* Préférences de visite : animations, sons d'interface, contraste. */

const KEY = 'portfolio-preferences';
const defaults = { animations: true, sounds: false, contrast: false };
const systemReduced = matchMedia('(prefers-reduced-motion: reduce)');
let settings = { ...defaults };
let audio;

function read() {
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return { ...defaults };
  }
}

/** Applique les préférences au document. */
function apply() {
  const root = document.documentElement;
  root.classList.toggle('no-motion', reduceMotion());
  root.classList.toggle('contrast', settings.contrast);
}

/** Petit clic sonore, uniquement si l'option est activée. */
function clickSound() {
  audio ??= new AudioContext();
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.frequency.value = 660;
  gain.gain.setValueAtTime(0.06, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.08);
  osc.connect(gain).connect(audio.destination);
  osc.start();
  osc.stop(audio.currentTime + 0.08);
}

/** Vrai si les animations doivent être évitées (système ou choix du visiteur). */
export const reduceMotion = () => systemReduced.matches || !settings.animations;

/** Valeur courante d'une préférence. */
export const getSetting = name => settings[name];

/** Modifie une préférence et la mémorise. */
export function setSetting(name, value) {
  settings[name] = value;
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch { /* stockage indisponible : la préférence vaut pour la visite */ }
  apply();
}

/** Initialise les préférences au chargement de la page. */
export function initSettings() {
  settings = read();
  apply();
  systemReduced.addEventListener('change', apply);
  document.addEventListener('click', event => {
    if (settings.sounds && event.target.closest('button, a[href]')) clickSound();
  });
}
