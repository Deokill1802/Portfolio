/* Technologies affichées dans les fiches projet : nom et pictogramme monochrome (SVG en ligne). */

import { el } from './lib/links.js';

/** Badge carré avec un sigle (JS, TS…). */
const badge = (text, size = 13) =>
  `<rect x="3" y="3" width="26" height="26" rx="4"/><text x="16" y="21" font-size="${size}">${text}</text>`;

/** Bouclier HTML / CSS. */
const shield = inner => `<path d="M5 3h22l-2 22-9 4-9-4z"/><path d="${inner}"/>`;

const TECHS = {
  html: { label: 'HTML', svg: shield('M21 9H11l.5 5h9l-.7 7-3.8 1.3-3.8-1.3-.2-2.5') },
  css: { label: 'CSS', svg: shield('M11 9h10l-.5 5h-9M20.5 14l-.7 7-3.8 1.3-3.8-1.3-.2-2.5') },
  js: { label: 'JavaScript', svg: badge('JS') },
  typescript: { label: 'TypeScript', svg: badge('TS') },
  react: {
    label: 'React',
    svg: '<circle cx="16" cy="16" r="2.4" class="fill"/><ellipse cx="16" cy="16" rx="13" ry="5"/>'
      + '<ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(60 16 16)"/>'
      + '<ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(120 16 16)"/>',
  },
  nextjs: { label: 'Next.js', svg: '<circle cx="16" cy="16" r="13"/><path d="M11 22V10l11 14M21 10v8"/>' },
  tailwind: {
    label: 'Tailwind CSS',
    svg: '<path d="M4 14c2-5 5-6.5 9-4.5s5 3 9-1c-2 5-5 6.5-9 4.5s-5-3-9 1z'
      + 'M10 22c2-5 5-6.5 9-4.5s5 3 9-1c-2 5-5 6.5-9 4.5s-5-3-9 1z"/>',
  },
  supabase: { label: 'Supabase', svg: '<path d="M18 3 6 18h10l-2 11 12-15H16z"/>' },
  postgresql: {
    label: 'PostgreSQL',
    svg: '<ellipse cx="16" cy="8" rx="10" ry="4"/>'
      + '<path d="M6 8v16c0 2.2 4.5 4 10 4s10-1.8 10-4V8M6 16c0 2.2 4.5 4 10 4s10-1.8 10-4"/>',
  },
  stripe: {
    label: 'Stripe Connect',
    svg: '<rect x="3" y="3" width="26" height="26" rx="6"/>'
      + '<path d="M20 11.5c-1-1-2.5-1.5-4-1.5-2 0-3.5 1-3.5 2.7 0 3.8 7.5 2.3 7.5 6.3 0 1.8-1.6 3-4 3-1.7 0-3.3-.6-4.5-1.7"/>',
  },
  php: { label: 'PHP', svg: '<ellipse cx="16" cy="16" rx="14" ry="9"/><text x="16" y="20" font-size="10">php</text>' },
  vite: { label: 'Vite', svg: '<path d="M3 6l13 22L29 6"/><path d="M18 3l-6 11h5l-3 9"/>' },
  gsap: { label: 'GSAP', svg: badge('GSAP', 8.5) },
  threejs: { label: 'Three.js', svg: '<path d="M4 28 10 4l18 18zM7 16l12 3M10 4l9 15M19 19l-4 7"/>' },
  d3: {
    label: 'D3 / TopoJSON',
    svg: '<path d="M3 7h5a9 9 0 0 1 0 18H3zM18 7h5a4.5 4.5 0 0 1 0 9h-2M21 16h2a4.5 4.5 0 0 1 0 9h-5"/>',
  },
  lenis: { label: 'Lenis', svg: '<rect x="9" y="3" width="14" height="26" rx="7"/><path d="M16 9v5"/>' },
  blender: {
    label: 'Blender',
    svg: '<circle cx="19" cy="18" r="8"/><circle cx="19" cy="18" r="3" class="fill"/><path d="M3 12h10M6 18h5M10 5l7 6"/>',
  },
  godot: {
    label: 'Godot',
    svg: '<path d="M6 12c0-4 4-7 10-7s10 3 10 7v9c0 3-2 5-5 5H11c-3 0-5-2-5-5z"/>'
      + '<circle cx="12" cy="16" r="2.5"/><circle cx="20" cy="16" r="2.5"/><path d="M13 22h6"/>',
  },
  canvas: {
    label: 'Canvas 2D',
    svg: '<rect x="4" y="4" width="24" height="18" rx="2"/><path d="M9 28l4-6M23 28l-4-6M8 17l5-5 4 3 6-6"/>',
  },
};

/** Crée le pictogramme SVG d'une technologie (contenu statique défini ci-dessus). */
function techIcon(svg) {
  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  icon.setAttribute('viewBox', '0 0 32 32');
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML = svg;
  return icon;
}

/**
 * Élément de liste « pictogramme + nom » pour une technologie connue.
 * @param {keyof typeof TECHS} id
 */
export function techItem(id) {
  const tech = TECHS[id];
  return el('li', { class: 'tech' }, techIcon(tech.svg), el('span', { text: tech.label }));
}
