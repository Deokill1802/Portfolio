/* Contenu détaillé des fiches projet (textes bilingues fr / en). */

/** Liste des captures d'un projet : 01.webp à 04.webp dans son dossier. */
const shots = (id, alts) =>
  alts.map((alt, i) => ({ src: `02-projets/screens/${id}/0${i + 1}.webp`, alt }));

export const projectDetails = {
  atlas: {
    techs: ['html', 'css', 'js', 'threejs'],
    description: {
      fr: 'Un site immersif autour de la randonnée : on monte vers un sommet enneigé en 3D au fil du défilement, en suivant un randonneur et son chien, jusqu’au message final « La suite se passe dehors. »',
      en: 'An immersive hiking website: you climb towards a snowy 3D summit as you scroll, following a hiker and their dog, until the closing line: “The rest happens outside.”',
    },
    context: {
      fr: 'Projet de L3 (2025). L’idée de départ : faire ressentir une ascension plutôt que la raconter, et voir jusqu’où la 3D temps réel peut porter un site vitrine.',
      en: 'Third-year bachelor project (2025). The starting idea: make visitors feel a climb instead of describing it, and see how far real-time 3D can carry a showcase website.',
    },
    did: {
      fr: 'Conception, direction artistique et développement complet : scène 3D, mise en page, animations, écran de chargement.',
      en: 'Concept, art direction and the whole build: 3D scene, layout, animations and loading screen.',
    },
    realisation: {
      fr: 'Three.js sans framework, chargé par une importmap. Le relief enneigé est généré en code, la caméra suit le défilement, avec brouillard et tone mapping ACES. Le randonneur et le chien sont des modèles importés (GLTFLoader, ColladaLoader). Une galerie de photos flotte en parallaxe au-dessus du paysage, une barre suit la progression du trajet, et la page reste lisible sans JavaScript.',
      en: 'Plain Three.js loaded through an import map. The snowy terrain is generated in code, the camera follows the scroll, with fog and ACES tone mapping. The hiker and the dog are imported models (GLTFLoader, ColladaLoader). A photo gallery floats in parallax over the landscape, a bar tracks the journey, and the page still reads without JavaScript.',
    },
    learned: {
      fr: 'Garder une scène 3D fluide pendant le scroll : alléger la géométrie, charger progressivement avec un pourcentage, synchroniser la caméra et le défilement. Et faire cohabiter la 3D et le HTML sans que l’un gêne l’autre.',
      en: 'Keeping a 3D scene smooth while scrolling: lighter geometry, progressive loading with a percentage, camera synced to the scroll. And making 3D and HTML live together without getting in each other’s way.',
    },
    screens: shots('atlas', [
      { fr: 'Accueil : le sommet en 3D et le randonneur', en: 'Home: the 3D summit and the hiker' },
      { fr: 'Galerie de photos en parallaxe au-dessus des montagnes', en: 'Photo gallery in parallax over the mountains' },
      { fr: 'Suite de la galerie pendant la montée', en: 'More of the gallery during the climb' },
      { fr: 'Fin du parcours : « La suite se passe dehors. »', en: 'End of the journey: “The rest happens outside.”' },
    ]),
  },

  volute: {
    techs: ['vite', 'js', 'threejs', 'gsap', 'lenis', 'd3', 'blender'],
    description: {
      fr: 'La vitrine d’un torréfacteur de la Croix-Rousse, à Lyon : une tasse entourée de grains en 3D, la carte des origines, trois cafés à découvrir et les étapes de la torréfaction.',
      en: 'The website of a coffee roaster in Lyon’s Croix-Rousse: a cup surrounded by 3D beans, a map of origins, three coffees to discover and the roasting steps.',
    },
    context: {
      fr: 'Projet de L3 (2025). Un site de marque pour un petit torréfacteur, avec un défi : rendre le produit appétissant à l’écran sans tomber dans la boutique en ligne classique.',
      en: 'Third-year bachelor project (2025). A brand website for a small roaster, with one challenge: make the product look tasty on screen without turning it into a standard online shop.',
    },
    did: {
      fr: 'Identité visuelle, modélisation de la tasse et des grains dans Blender, intégration et toutes les animations.',
      en: 'Visual identity, modelling the cup and the beans in Blender, front-end build and every animation.',
    },
    realisation: {
      fr: 'Vite pour le build, Three.js pour les grains qui tournent autour de la tasse, GSAP et Lenis pour un défilement doux et des scènes calées sur le scroll. La carte des origines est dessinée avec d3-geo et TopoJSON. La couleur des grains change au fil de la torréfaction, puis viennent la brûlerie et l’abonnement.',
      en: 'Vite for the build, Three.js for the beans orbiting the cup, GSAP and Lenis for smooth scrolling and scroll-driven scenes. The origins map is drawn with d3-geo and TopoJSON. The beans change colour as the roast goes on, followed by the roastery and the subscription.',
    },
    learned: {
      fr: 'Exporter des modèles Blender assez légers pour le web, caler des animations sur le défilement sans saccades, et tracer une carte SVG à partir de vraies données géographiques.',
      en: 'Exporting Blender models light enough for the web, syncing animations to the scroll without stutter, and drawing an SVG map from real geographic data.',
    },
    screens: shots('volute', [
      { fr: 'Accueil : la tasse et les grains en 3D', en: 'Home: the cup and the 3D beans' },
      { fr: 'Carte des origines des cafés', en: 'Map of the coffee origins' },
      { fr: 'Les trois cafés de la maison', en: 'The three house coffees' },
      { fr: 'Les étapes de la torréfaction', en: 'The roasting steps' },
    ]),
  },

  'fete-des-gosses': {
    techs: ['nextjs', 'react', 'typescript', 'tailwind', 'supabase', 'postgresql', 'stripe', 'php'],
    description: {
      fr: 'Une plateforme qui met en relation des parents et des animateurs pour les anniversaires d’enfants : annonces, réservation, paiement sécurisé et messagerie. En ligne sur fete-des-gosses.fr.',
      en: 'A platform connecting parents with entertainers for children’s birthday parties: listings, booking, secure payment and messaging. Live at fete-des-gosses.fr.',
    },
    context: {
      fr: 'Projet de M1 (2026), mené de A à Z, du besoin des familles jusqu’à la mise en production. Il fallait un site rapide, bien référencé, et un paiement qui protège autant les parents que les animateurs.',
      en: 'First-year master project (2026), built end to end, from what families needed to going live. It had to be fast, well indexed, with a payment flow that protects parents and entertainers alike.',
    },
    did: {
      fr: 'Tout : maquettes, base de données, back-end, front-end, paiement, SEO et déploiement. Trois espaces séparés (parent, animateur, admin), avec la modération des annonces.',
      en: 'Everything: mock-ups, database, back end, front end, payments, SEO and deployment. Three separate areas (parent, entertainer, admin), including listing moderation.',
    },
    realisation: {
      fr: 'Next.js 16 en export statique avec React 19, TypeScript et Tailwind v4. Supabase gère l’authentification et la base PostgreSQL, protégée par des règles RLS et des vues. Les paiements passent par Stripe Connect en séquestre, via des endpoints PHP hébergés chez OVH, et les prix sont recalculés côté serveur. Pages villes et guides pour le référencement, politique CSP, déploiement en SFTP.',
      en: 'Next.js 16 static export with React 19, TypeScript and Tailwind v4. Supabase handles authentication and the PostgreSQL database, locked down with RLS policies and views. Payments go through Stripe Connect escrow via PHP endpoints hosted on OVH, with prices recomputed server-side. City and guide pages for SEO, a CSP policy, SFTP deployment.',
    },
    learned: {
      fr: 'Penser la sécurité dès le départ (RLS, prix jamais confiés au navigateur, secrets hors du code), gérer un vrai flux de paiement jusqu’au versement des animateurs, et organiser un projet assez gros pour qu’il reste maintenable.',
      en: 'Building security in from day one (RLS, prices never trusted to the browser, secrets kept out of the code), running a real payment flow all the way to entertainer payouts, and organising a large project so it stays maintainable.',
    },
    screens: shots('fete-des-gosses', [
      { fr: 'Page d’accueil', en: 'Home page' },
      { fr: 'Liste des annonces', en: 'Listings' },
      { fr: 'Page ville : Albertville', en: 'City page: Albertville' },
      { fr: 'Guide pour organiser un anniversaire', en: 'Guide to planning a birthday party' },
    ]),
  },

  'mur-du-web': {
    techs: ['html', 'css', 'js'],
    description: {
      fr: 'Mon mur d’affiches en ligne : chaque site que je crée y est épinglé comme un poster, avec son nom, son univers et un lien pour l’ouvrir. Volute, Atlas, Géonosis et La Nuit Ambrée y sont déjà.',
      en: 'My online poster wall: every website I build is pinned up like a print, with its name, its theme and a link to open it. Volute, Atlas, Géonosis and La Nuit Ambrée are already up.',
    },
    context: {
      fr: 'Projet personnel. Je voulais un seul endroit pour montrer mes sites vitrines, sans multiplier les déploiements : un hub qui les héberge tous et donne envie de cliquer.',
      en: 'Personal project. I wanted one place to show my showcase websites without multiplying deployments: a hub that hosts them all and makes people want to click.',
    },
    did: {
      fr: 'Direction artistique (fond jaune pâle, titre XXL, annotations manuscrites en bleu, affiches posées de travers), intégration et ajout des sites un par un dans le catalogue.',
      en: 'Art direction (pale yellow background, XXL title, handwritten blue notes, slightly tilted posters), front-end build and adding each website to the catalogue.',
    },
    realisation: {
      fr: 'Site statique sans dépendance, en HTML, CSS et JavaScript natif. Les affiches sont générées depuis un catalogue JSON, avec des filtres Tout / Création / Outils. Chaque site vit dans son propre dossier ; un script valide le catalogue et des tests tournent avec node --test. Déployé sur Vercel.',
      en: 'Dependency-free static site in plain HTML, CSS and JavaScript. The posters are generated from a JSON catalogue, with All / Creative / Tools filters. Each website lives in its own folder; a script validates the catalogue and tests run with node --test. Deployed on Vercel.',
    },
    learned: {
      fr: 'Penser un site comme un système : ajouter un projet doit prendre deux minutes (un dossier, une capture, une ligne dans le catalogue). Et garder une mise en page vivante, de travers, sans qu’elle casse sur mobile.',
      en: 'Thinking of a website as a system: adding a project should take two minutes (a folder, a screenshot, one line in the catalogue). And keeping a lively, tilted layout that doesn’t break on mobile.',
    },
    screens: shots('mur-du-web', [
      { fr: 'Page d’accueil du Mur du Web', en: 'Le Mur du Web home page' },
    ]),
  },
};
