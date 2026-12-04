/* Lecteur de séquences d'images à 30 fps : chargement à la demande, frame calculée par temps écoulé. */

const FPS = 30;
const MAX_CACHED = 3;
const ASSETS = `${import.meta.env.BASE_URL}assets/`;
const cache = new Map();

/** Chemin public d'un asset. */
export const asset = path => ASSETS + path;

/** Séquences converties en WebP (livre ≈ 10× plus léger, lettre ≈ 2×) ; les autres restent en PNG. */
const WEBP_SEQUENCES = ['livre-', 'lettre-'];

/** Extension des frames d'une séquence. */
const frameFormat = id => (WEBP_SEQUENCES.some(prefix => id.startsWith(prefix)) ? 'webp' : 'png');

/** URL d'une frame d'une séquence. */
export const frameUrl = (id, index) =>
  asset(`animations/${id}/frames/${String(index).padStart(4, '0')}.${frameFormat(id)}`);

/** Charge et décode toutes les frames d'une séquence (par lots parallèles). */
async function fetchFrames(id) {
  const meta = await fetch(asset(`animations/${id}/sequence.json`)).then(r => r.json());
  const frames = new Array(meta.frameCount);
  let cursor = 0;
  const worker = async () => {
    while (cursor < frames.length) {
      const index = cursor++;
      const img = new Image();
      img.src = frameUrl(id, index);
      await img.decode();
      frames[index] = img;
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  return frames;
}

/**
 * Renvoie les frames d'une séquence, depuis le cache si possible.
 * Seules les dernières séquences utilisées restent en mémoire.
 * @param {string} id identifiant du dossier dans assets/animations
 * @returns {Promise<HTMLImageElement[]>}
 */
export function loadSequence(id) {
  if (cache.has(id)) {
    const hit = cache.get(id);
    cache.delete(id);
    cache.set(id, hit);
    return hit;
  }
  const promise = fetchFrames(id);
  cache.set(id, promise);
  promise.catch(() => cache.delete(id));
  while (cache.size > MAX_CACHED) cache.delete(cache.keys().next().value);
  return promise;
}

/**
 * Joue une séquence dans une balise <img>, une seule fois.
 * @param {HTMLImageElement} image cible
 * @param {HTMLImageElement[]} frames frames décodées
 * @param {{reverse?: boolean, isCancelled?: () => boolean}} [options]
 * @returns {Promise<boolean>} false si la lecture a été annulée
 */
export function playFrames(image, frames, { reverse = false, isCancelled = () => false } = {}) {
  const last = frames.length - 1;
  const duration = (frames.length / FPS) * 1000;
  return new Promise(resolve => {
    let start;
    const tick = time => {
      if (isCancelled()) return resolve(false);
      start ??= time;
      const index = Math.min(last, Math.floor(((time - start) * FPS) / 1000));
      image.src = frames[reverse ? last - index : index].src;
      if (time - start < duration) requestAnimationFrame(tick);
      else resolve(true);
    };
    requestAnimationFrame(tick);
  });
}
