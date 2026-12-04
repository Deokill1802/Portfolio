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

/** Balises qui ont besoin de l'adresse absolue du site : canonique, langues, aperçu de partage. */
function absoluteHeadTags(url) {
  const link = (rel, href, extra = {}) => ({ tag: 'link', attrs: { rel, href, ...extra } });
  const meta = (property, content) => ({ tag: 'meta', attrs: { property, content } });
  return [
    link('canonical', `${url}/`),
    link('alternate', `${url}/?lang=fr`, { hreflang: 'fr' }),
    link('alternate', `${url}/?lang=en`, { hreflang: 'en' }),
    link('alternate', `${url}/`, { hreflang: 'x-default' }),
    meta('og:url', `${url}/`),
    meta('og:image', `${url}/og-image.png`),
    meta('og:image:width', '1200'),
    meta('og:image:height', '630'),
    { tag: 'meta', attrs: { name: 'twitter:image', content: `${url}/og-image.png` } },
  ];
}

/** Contenu du sitemap : une seule page, déclinée en FR et EN. */
function sitemap(url) {
  const alt = lang => `<xhtml:link rel="alternate" hreflang="${lang}" href="${url}/?lang=${lang}"/>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url><loc>${url}/</loc>${alt('fr')}${alt('en')}</url>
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
