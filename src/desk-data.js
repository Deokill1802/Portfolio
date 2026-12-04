/* Données du bureau : repère de la scène, calques, fiches d'objets, applications. */

import { tx } from './i18n.js';

/** Dimensions de référence de la scène (toutes les positions sont en pixels de ce repère). */
export const SCENE = { width: 1448, height: 1200 };

/** Zone de l'écran dans la scène, et taille de référence de son contenu. */
export const SCREEN = { x: 477, y: 435, width: 448, height: 255, contentWidth: 1600, contentHeight: 1000 };

/** Calques dans l'ordre d'empilement : [id, x, y, largeur, hauteur, rotation en degrés (facultative)]. */
export const LAYERS = [
  ['lego-et-r2', 15, 185, 500, 185],
  ['skills', 915, 10, 510, 320],
  ['post-it', 530, 190, 345, 190],
  ['skadis', 20, 400, 380, 390],
  ['nintendo-ds', 65, 425, 165, 155],
  ['pokemon-platine', 235, 430, 135, 150],
  ['gravity-falls', 65, 610, 135, 170],
  ['trophee-foot', 220, 620, 110, 150],
  ['photo-ski', 1025, 350, 160, 160],
  ['photo-chat', 1240, 350, 160, 160],
  ['photo-barcelone', 1025, 520, 160, 160],
  ['photo-mer', 1240, 520, 160, 160],
  ['ecran', 425, 390, 555, 480],
  ['marguerite', 335, 700, 90, 180],
  ['plante', 1270, 700, 150, 190],
  ['montre', 345, 820, 230, 190],
  ['pot-crayons', 950, 770, 125, 185],
  ['casque', 40, 875, 260, 220],
  ['cv', 1180, 910, 225, 195],
  ['clavier', 475, 940, 540, 150],
  ['souris', 1015, 956, 132, 95, 110],
  ['main-gauche-clavier', 265, 950, 400, 330],
  ['main-droite-souris', 1000, 940, 400, 330],
];

/** Calques purement décoratifs (les mains ne doivent pas masquer clavier et souris). */
export const DECOR = new Set(['main-gauche-clavier', 'main-droite-souris']);

/** Fiches des objets : nom accessible, titre, phrase (dans la langue du site). */
export const OBJECTS = {
  casque: tx(['Casque audio', 'Musique', 'La bande-son du bureau.'], ['Headphones', 'Music', 'The soundtrack of the desk.']),
  clavier: tx(['Clavier', 'Le clavier', 'Des idées au code.'], ['Keyboard', 'The keyboard', 'From ideas to code.']),
  cv: tx(['CV', 'Mon CV', 'Mon parcours dans un document.'], ['Résumé', 'My résumé', 'My journey in one document.']),
  'gravity-falls': tx(
    ['Journal Gravity Falls', 'Gravity Falls', 'Mystères, animation et imagination.'],
    ['Gravity Falls journal', 'Gravity Falls', 'Mysteries, animation and imagination.'],
  ),
  'lego-et-r2': tx(
    ['Faucon Millenium et R2-D2 en LEGO', 'LEGO Star Wars', 'Construire, pièce après pièce.'],
    ['LEGO Millennium Falcon and R2-D2', 'LEGO Star Wars', 'Building, brick by brick.'],
  ),
  marguerite: tx(['Marguerite', 'La marguerite', 'Une touche de couleur sur le bureau.'], ['Daisy', 'The daisy', 'A touch of colour on the desk.']),
  montre: tx(['Montre', 'La montre', 'Le goût des détails.'], ['Watch', 'The watch', 'An eye for detail.']),
  'nintendo-ds': tx(
    ['Nintendo DS', 'Jeux vidéo', 'Une place pour les univers qui inspirent.'],
    ['Nintendo DS', 'Video games', 'A spot for the worlds that inspire me.'],
  ),
  'photo-barcelone': tx(
    ['Photo de Barcelone', 'Barcelone', 'Une ville, des formes, des souvenirs.'],
    ['Photo of Barcelona', 'Barcelona', 'A city, its shapes, its memories.'],
  ),
  'photo-chat': tx(['Photo du chat', 'Le chat', 'Le petit compagnon du mur.'], ['Photo of the cat', 'The cat', 'The little companion on the wall.']),
  'photo-mer': tx(['Photo de la mer', 'La mer', 'Un coucher de soleil à garder.'], ['Photo of the sea', 'The sea', 'A sunset worth keeping.']),
  'photo-ski': tx(['Photo au ski', 'Au ski', 'Une escapade dans les montagnes.'], ['Skiing photo', 'Skiing', 'A getaway in the mountains.']),
  plante: tx(['Plante', 'Un peu de vert', 'Le petit coin végétal du bureau.'], ['Plant', 'A bit of green', 'The desk’s little green corner.']),
  'pokemon-platine': tx(
    ['Jeu Pokémon Platine', 'Pokémon Platine', 'Un classique de la Nintendo DS.'],
    ['Pokémon Platinum game', 'Pokémon Platinum', 'A Nintendo DS classic.'],
  ),
  'post-it': tx(['Notes murales', 'Le carnet mural', 'Des idées, des essais, des jeux.'], ['Wall notes', 'The wall notebook', 'Ideas, experiments, games.']),
  'pot-crayons': tx(['Pot à crayons', 'Les croquis', 'Dessiner les premières idées.'], ['Pencil pot', 'Sketches', 'Drawing the first ideas.']),
  skadis: tx(['Panneau de collection', 'Ma collection', 'Des objets qui racontent mes passions.'], ['Collection board', 'My collection', 'Objects that tell my passions.']),
  skills: tx(['Tiroir de compétences', 'Mes compétences', 'Les outils que j’utilise au quotidien.'], ['Skills drawer', 'My skills', 'The tools I use every day.']),
  souris: tx(['Souris', 'La souris', 'Explorer, sélectionner, construire.'], ['Mouse', 'The mouse', 'Explore, select, build.']),
  'trophee-foot': tx(
    ['Trophée de football', 'Football', 'Le football parmi mes centres d’intérêt.'],
    ['Football trophy', 'Football', 'Football, one of my interests.'],
  ),
};

/** Compétences rangées dans le tiroir : [id du visuel, nom]. */
export const SKILLS = [
  ['react', 'React'],
  ['nextjs', 'Next.js'],
  ['typescript', 'TypeScript'],
  ['php', 'PHP'],
  ['kotlin', 'Kotlin'],
  ['python', 'Python'],
  ['docker', 'Docker'],
  ['blender', 'Blender'],
  ['ia', tx('IA', 'AI')],
];

/** Notes du carnet mural : [id du visuel, nom]. */
export const NOTES = [
  ['idees', tx('Idées', 'Ideas')],
  ['a-tester', tx('À tester', 'To try')],
  ['jeux', tx('Jeux', 'Games')],
];

/** Applications : titre de fenêtre et zone de l'icône dans le contenu de l'écran. */
export const APPS = {
  steam: { name: 'Steam', title: tx('Steam — mes jeux', 'Steam — my games'), zone: [60, 60, 100, 100] },
  netflix: { name: 'Netflix', title: tx('Netflix — inspirations', 'Netflix — inspiration'), zone: [210, 60, 100, 100] },
  chrome: { name: 'Chrome', title: tx('Chrome — projets', 'Chrome — projects'), zone: [60, 210, 100, 100] },
  echecs: { name: tx('Échecs', 'Chess'), title: tx('Échecs', 'Chess'), zone: [210, 210, 100, 100] },
  windows: { name: tx('Menu Démarrer', 'Start menu'), title: tx('Démarrer', 'Start'), zone: [530, 922, 62, 62] },
  parametres: { name: tx('Paramètres', 'Settings'), title: tx('Paramètres', 'Settings'), zone: [620, 923, 62, 62] },
  'bloc-notes': { name: tx('Bloc-notes', 'Notepad'), title: tx('Bloc-notes', 'Notepad'), zone: [712, 923, 62, 62] },
  fichiers: { name: tx('Fichiers', 'Files'), title: tx('Explorateur de fichiers', 'File Explorer'), zone: [804, 923, 62, 62] },
};
