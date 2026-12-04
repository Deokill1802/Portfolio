# Mise en ligne

Le site est 100 % statique : on publie le dossier `dist/` (≈ 20 Mo), jamais les sources
(`public/` garde les PNG d'origine, plusieurs centaines de Mo).

## 1. Domaine
- Acheter le domaine (ex. chez OVH, déjà utilisé pour fete-des-gosses.fr).
- Le renseigner dans `src/site.config.js` → `siteUrl: 'https://mon-domaine.fr'`.
  Au build, ça ajoute l'URL canonique, les liens FR/EN, l'image d'aperçu absolue et `sitemap.xml`.

## 2. Build
```
npm run build
```

## 3. Hébergement (Vercel, gratuit)
Le dépôt GitHub `Deokill1802/Portfolio` est relié à Vercel : chaque `git push` sur `main`
redéploie le site (Vercel lance `npm run build` et publie `dist/`).
- `vercel.json` (racine) impose Vite + `dist/` et règle le cache : `build/` 1 an, `assets/` 7 jours.
- `.gitignore` écarte les sources lourdes inutilisées (même liste que `UNUSED_ASSETS`) :
  un nouvel asset utilisé par le site doit rester hors de ces motifs.
- Dans Vercel → Settings → Domains : ajouter le domaine, puis chez le registrar
  créer les enregistrements DNS indiqués (A `@` et CNAME `www`).

Alternative OVH : envoyer le contenu de `dist/` en SFTP dans le dossier du multisite.

## 4. Après la mise en ligne
- Web3Forms : si une restriction de domaine est active, y ajouter le nouveau domaine.
- Google Search Console : propriété « Préfixe d'URL » `https://www.theoruel.fr/`, validée par la
  balise HTML (`google-site-verification` dans `index.html` ; le fichier `.html` est redirigé par
  `cleanUrls`), puis soumettre `/sitemap.xml` et demander l'indexation de la page d'accueil.
- Tester l'aperçu de partage (LinkedIn Post Inspector) et le formulaire de contact.
