/**
 * Configuration du site : toutes les valeurs externes sont centralisées ici.
 * Une valeur vide désactive proprement le lien ou le service correspondant.
 */
export const siteConfig = {
  /**
   * Adresse publique du site, sans « / » final (ex. 'https://theoruel.fr').
   * Utilisée au build pour l'URL canonique, l'aperçu de partage et le sitemap ; vide = non générés.
   */
  siteUrl: 'https://www.theoruel.fr',

  /** URL ou chemin du CV (ex. './cv-theo-ruel.pdf' placé dans public/). */
  cvUrl: './cv-theo-ruel.pdf',

  /** Adresse email de contact (sans « mailto: »). */
  email: 'pro.theoruel@gmail.com',

  /** Profils publics. */
  social: {
    github: 'https://github.com/Deokill1802',
    linkedin: 'https://www.linkedin.com/in/th%C3%A9o-ruel-3290452b5/',
  },

  /** URL de chaque projet (site en ligne ou dépôt). */
  projects: {
    atlas: 'https://agence-rubrave-volute.vercel.app/site/atlas/',
    volute: 'https://agence-rubrave-volute.vercel.app/site/volute/dist/',
    'fete-des-gosses': 'https://fete-des-gosses.fr/',
    'mur-du-web': 'https://agence-rubrave-volute.vercel.app/',
  },

  /**
   * Point d'entrée du service d'envoi du formulaire (Formspree, Web3Forms, API maison…).
   * Il reçoit un POST JSON { email, message } et doit répondre par un statut 2xx.
   * Tant qu'il est vide, le formulaire affiche une erreur au lieu d'un faux succès.
   */
  contactFormEndpoint: 'https://api.web3forms.com/submit',

  /** Clé d'accès Web3Forms (publique par conception, jointe à chaque envoi). */
  contactFormKey: '2720ed85-407e-4f2b-8a52-260773c16dc9',
};

/** Projets dans l'ordre du livre ; les textes sont bilingues { fr, en } (lus avec pick). */
export const projects = [
  {
    id: 'atlas',
    name: 'Atlas',
    color: 'bleu',
    kind: { fr: 'Site vitrine — voyage & exploration', en: 'Showcase website — travel & exploration' },
    summary: {
      fr: 'Un site immersif qui se parcourt au défilement et invite à lâcher l’écran pour sortir prendre de la hauteur.',
      en: 'An immersive scroll-driven website that invites you to put the screen down and get some fresh perspective.',
    },
    tags: { fr: ['Web design', 'Narration au scroll', 'Animations'], en: ['Web design', 'Scroll storytelling', 'Animations'] },
  },
  {
    id: 'volute',
    name: 'Volute',
    color: 'rouge',
    kind: { fr: 'Site vitrine — torréfacteur à Lyon', en: 'Showcase website — coffee roaster in Lyon' },
    summary: {
      fr: 'La vitrine d’un torréfacteur de la Croix-Rousse : origine des cafés, trois références et les étapes de la torréfaction.',
      en: 'The website of a Croix-Rousse coffee roaster: where the beans come from, three blends and the roasting steps.',
    },
    tags: { fr: ['Web design', 'Identité de marque', 'Animations'], en: ['Web design', 'Brand identity', 'Animations'] },
  },
  {
    id: 'fete-des-gosses',
    name: 'Fête des Gosses',
    color: 'menthe',
    kind: { fr: 'Plateforme web — parents & animateurs', en: 'Web platform — parents & entertainers' },
    summary: {
      fr: 'Plateforme de mise en relation développée de A à Z : tableaux de bord multi-rôles, messagerie en temps réel et système de réservation.',
      en: 'A matchmaking platform built from scratch: multi-role dashboards, real-time messaging and a booking system.',
    },
    tags: ['React', 'Next.js', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
  },
  {
    id: 'mur-du-web',
    name: 'Le Mur du Web',
    color: 'bleu',
    kind: { fr: 'Site galerie — mes projets web', en: 'Gallery website — my web projects' },
    summary: {
      fr: 'Un mur d’affiches où mes sites sont épinglés comme des posters : Volute, Atlas, Géonosis, La Nuit Ambrée…',
      en: 'A poster wall where my websites are pinned up like prints: Volute, Atlas, Géonosis, La Nuit Ambrée…',
    },
    tags: { fr: ['Web design', 'Galerie', 'Site statique'], en: ['Web design', 'Gallery', 'Static site'] },
  },
];
