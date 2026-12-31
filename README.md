# Delfa Frost — Portfolio

Portfolio premium de **Delfa Frost**, développeur API & intelligence artificielle.
Refonte intégrale : identité « Frost Signal », motion design avancé, fond WebGL interactif.

**En ligne : https://delfa-portfolio.vercel.app** (français) · **English: https://delfa-portfolio.vercel.app/en/**

Site bilingue FR/EN : sélecteur de langue dans la navigation, `hreflang` réciproques, sitemap avec alternates.

## Projets présentés

| Projet | Description | Lien |
| --- | --- | --- |
| **Delfa API Studio** | Portail développeur REST API — 302 API vérifiées, test en direct, exemples JS/Python/cURL | https://delfa-api-studio.vercel.app/ |
| **Delfa API** | Plateforme REST API gratuite — 98+ endpoints, IA, médias, anime, outils développeur | https://delfaapi.vercel.app/ |
| **PixelForge** | Génération et édition d'images par IA en 4K | https://delfa-web.vercel.app/ |

## Expérience & motion design

- Préloader cinématographique (logo, compteur, rideau)
- Hero typographique géant animé lettre par lettre (GSAP)
- Fond **WebGL** custom (shader aurore glacée réactif à la souris, fallback statique mobile)
- Smooth scroll **Lenis**, révélations et parallax **GSAP ScrollTrigger**
- Curseur personnalisé, boutons magnétiques, cartes projets en tilt 3D avec reflet
- Marquee infini, compteurs animés, menu mobile plein écran animé
- Expertise en « explorateur de stack » interactif : 4 domaines en onglets accessibles (clavier inclus), chacun avec compétences et preuve liée à un projet en production
- Respect de `prefers-reduced-motion`, contenu visible sans JS (amélioration progressive)

## Architecture

Site statique moderne, sans build — servi directement par Vercel avec déploiement
continu depuis GitHub (`main`). Pas de framework : GSAP, ScrollTrigger et Lenis
sont chargés via CDN, le reste est du code maison léger et maintenable.

```
index.html            Version française (SEO, Open Graph, JSON-LD)
en/index.html         English version (same design and shared assets)
assets/styles.css     Identité visuelle, responsive, accessibilité
assets/app.js         Motion design, WebGL, interactions
assets/logo.svg       Logo original Delfa Frost (nav, footer, favicon)
assets/project-*.svg  Visuels originaux des 3 projets
vercel.json           Headers de sécurité, clean URLs
```

## Développement local

```bash
npx serve .
# ou
python3 -m http.server 8000
```


## Qualité technique

- SEO : canonical, Open Graph/Twitter avec image de partage dédiée (`assets/og.svg`, 1200×630), JSON-LD (Person, WebSite, ItemList), `sitemap.xml`, `robots.txt`
- PWA : `manifest.webmanifest`, icône SVG, thème sombre
- Sécurité : en-têtes dans `vercel.json` (CSP, X-Frame-Options, Permissions-Policy, COOP, nosniff, Referrer-Policy) et cache des assets
- Performance : préloader court et uniquement à la première visite de session, WebGL économe sur mobile et désactivé en économie de données, images SVG lazy avec dimensions
- Accessibilité : contrastes AA, focus visibles, cibles tactiles élargies, `prefers-reduced-motion`, statut live des produits vérifié sans bloquer l'affichage
- Page 404 personnalisée aux couleurs Frost Signal
