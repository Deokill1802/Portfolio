import { readdirSync, rmdirSync, rmSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { defineConfig } from 'vite';
import { siteConfig } from './src/site.config.js';

/**
 * Assets copiés depuis public/ mais jamais chargés par le site : bureau retiré,
 * PNG remplacés par leur version WebP. Les sources dans public/ ne sont pas touchées.
 */
const UNUSED_ASSETS = [
  /^animations\/(objet|app|parcours)-/,
  /^animations\/(livre|lettre)-[^/]+\/(frames\/\d+\.png|poster\.png)$/,
  /^03-bureau\//,
  /^01-hero\/(?!personnage-(tete|corps|bras)\.webp$)/,
  /^02-projets\/(livre|legende)-[^/]+\.(png|svg)$/,
  /^04-parcours\/[^/]+\.png$/,
];

/** Parcourt récursivement un dossier et renvoie le chemin de chaque fichier. */
function* walkFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walkFiles(path);
    else yield path;
  }
}

/** Supprime les dossiers devenus vides ; renvoie true si `dir` lui-même est vide. */
function removeEmptyDirs(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  const remaining = entries.filter(e => !(e.isDirectory() && removeEmptyDirs(join(dir, e.name))));
  if (remaining.length) return false;
  rmdirSync(dir);
  return true;
}

/** Plugin : retire de dist/assets les fichiers listés dans UNUSED_ASSETS après le build. */
function pruneUnusedAssets() {
  let outDir;
  return {
    name: 'prune-unused-assets',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const assets = join(outDir, 'assets');
      let count = 0;
      for (const file of walkFiles(assets)) {
        const path = relative(assets, file).split(sep).join('/');
        if (UNUSED_ASSETS.some(pattern => pattern.test(path))) {
          rmSync(file);
          count += 1;
        }
      }
      removeEmptyDirs(assets);
      console.log(`prune-unused-assets : ${count} fichiers retirés de dist/assets`);
    },
  };
}

/**
 * Données structurées schema.org (JSON-LD) : le site, la page de profil et la personne,
 * pour que Google relie le nom « Théo Ruel » à ce site et à ses profils publics.
 */
function structuredData(url) {
  // Vignette du petit perso, en 1:1, 4:3 et 16:9 : Google choisit le ratio selon l'affichage.
  const persoImages = [
    ['1x1', 1200, 1200],
    ['4x3', 1200, 900],
    ['16x9', 1200, 675],
  ].map(([ratio, width, height]) => ({
    '@type': 'ImageObject',
    url: `${url}/perso-${ratio}.png`,
    width,
    height,
    caption: 'Théo Ruel — Portfolio',
  }));
  const person = {
    '@type': 'Person',
    '@id': `${url}/#theo`,
    name: 'Théo Ruel',
    givenName: 'Théo',
    familyName: 'Ruel',
    url: `${url}/`,
    image: persoImages,
    jobTitle: 'Développeur Full Stack',
    description: 'Développeur full stack et étudiant en master informatique à l’Université Savoie Mont Blanc.',
    email: `mailto:${siteConfig.email}`,
    sameAs: Object.values(siteConfig.social).filter(Boolean),
    affiliation: { '@type': 'CollegeOrUniversity', name: 'Université Savoie Mont Blanc' },
    knowsLanguage: ['fr', 'en', 'es'],
    knowsAbout: [
      'Développement web full stack', 'JavaScript', 'TypeScript', 'React', 'Next.js',
      'Node.js', 'Supabase', 'PostgreSQL', 'PHP', 'Java', 'Spring Boot', 'Python', 'Kotlin',
      'Docker', 'Three.js', 'GSAP',
    ],
  };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${url}/#site`,
        url: `${url}/`,
        name: 'Théo Ruel',
        alternateName: 'Portfolio de Théo Ruel',
        inLanguage: 'fr-FR',
      },
      {
        '@type': 'ProfilePage',
        '@id': `${url}/#page`,
        url: `${url}/`,
        name: 'Théo Ruel — Portfolio Développeur Full Stack, Master Informatique',
        inLanguage: 'fr-FR',
        isPartOf: { '@id': `${url}/#site` },
        primaryImageOfPage: persoImages[0],
        thumbnailUrl: persoImages[0].url,
        mainEntity: person,
      },
    ],
  };
}

/** Balises qui ont besoin de l'adresse absolue du site : canonique, aperçu de partage, JSON-LD. */
function absoluteHeadTags(url) {
  const meta = (property, content) => ({ tag: 'meta', attrs: { property, content } });
  return [
    { tag: 'link', attrs: { rel: 'canonical', href: `${url}/` } },
    meta('og:url', `${url}/`),
    meta('og:image', `${url}/og-image.png`),
    meta('og:image:width', '1200'),
    meta('og:image:height', '630'),
    meta('og:image:alt', 'Théo Ruel — Développeur Full Stack'),
    { tag: 'meta', attrs: { name: 'twitter:image', content: `${url}/og-image.png` } },
    {
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      children: JSON.stringify(structuredData(url)),
    },
  ];
}

/**
 * Contenu du sitemap : une seule page. Pas de variantes ?lang= : le même HTML sert
 * les deux langues, donc seule l'URL canonique doit être indexée.
 */
function sitemap(url) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${url}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>
</urlset>
`;
}

/** Plugin : SEO dépendant du domaine (balises absolues, robots.txt, sitemap.xml) quand siteUrl est renseigné. */
function seoFiles(url) {
  return {
    name: 'seo-files',
    apply: 'build',
    transformIndexHtml: () => (url ? absoluteHeadTags(url) : []),
    generateBundle() {
      const robots = `User-agent: *\nAllow: /\n${url ? `Sitemap: ${url}/sitemap.xml\n` : ''}`;
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
      if (url) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap(url) });
    },
  };
}

export default defineConfig({
  base: './',
  build: { assetsDir: 'build' },
  plugins: [pruneUnusedAssets(), seoFiles(siteConfig.siteUrl.replace(/\/$/, ''))],
});
