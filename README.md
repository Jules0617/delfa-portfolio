# Delfa Frost — Portfolio

Portfolio premium de **Delfa Frost**, développeur API & intelligence artificielle.
Refonte intégrale : identité « Frost Signal », motion design avancé, fond WebGL interactif.

**En ligne : https://delfa-portfolio.vercel.app**

## Projets présentés

| Projet | Description | Lien |
| --- | --- | --- |
| **Delfa API Studio** | Portail développeur REST API — 302 API vérifiées, test en direct, exemples JS/Python/cURL | https://delfa-api-studio.vercel.app/ |
| **Delfa API** | Plateforme REST API gratuite — 98+ endpoints, IA, médias, anime, outils développeur | https://delfaapi.vercel.app/ |
| **PixelForge** | Génération et édition d'images par IA en 4K | https://delfa-web.vercel.app/ |
| **Delfa API Tester** | Testeur HTTP complet dans le navigateur (méthodes, en-têtes, JSON, historique) | https://delfa-portfolio.vercel.app/projets/api-tester/ |
| **Delfa DevTools** | 7 outils développeur 100 % locaux (JSON, Base64, URL, UUID, mot de passe, timestamp, compteur) | https://delfa-portfolio.vercel.app/projets/devtools/ |
| **Delfa QR Studio** | Générateur de QR codes personnalisables, export PNG jusqu'à 2048 px | https://delfa-portfolio.vercel.app/projets/qr-studio/ |
| **Delfa Image Studio** | Compresseur et redimensionneur d'images 100 % local (JPEG/PNG/WebP) | https://delfa-portfolio.vercel.app/projets/image-studio/ |

## Expérience & motion design

- Préloader cinématographique (logo, compteur, rideau)
- Hero typographique géant animé lettre par lettre (GSAP)
- Fond **WebGL** custom (shader aurore glacée réactif à la souris, fallback statique mobile)
- Smooth scroll **Lenis**, révélations et parallax **GSAP ScrollTrigger**
- Curseur personnalisé, boutons magnétiques, cartes projets en tilt 3D avec reflet
- Marquee infini, compteurs animés, menu mobile plein écran animé
- Respect de `prefers-reduced-motion`, contenu visible sans JS (amélioration progressive)

## Architecture

Site statique moderne, sans build — servi directement par Vercel avec déploiement
continu depuis GitHub (`main`). Pas de framework : GSAP, ScrollTrigger et Lenis
sont chargés via CDN, le reste est du code maison léger et maintenable.

```
index.html            Structure et contenu (SEO, Open Graph, JSON-LD)
assets/styles.css     Identité visuelle, responsive, accessibilité
assets/app.js         Motion design, WebGL, interactions
assets/logo.svg       Logo original Delfa Frost (nav, footer, favicon)
assets/project-*.svg  Visuels originaux des 7 projets
assets/tools.css      Style partagé des 4 outils (identité Frost Signal)
projets/api-tester/   Testeur HTTP (fetch, historique localStorage)
projets/devtools/     Boîte à outils développeur locale
projets/qr-studio/    Générateur QR (canvas, export PNG)
projets/image-studio/ Compression/redimensionnement d'images local
vercel.json           Headers de sécurité, clean URLs
```

## Développement local

```bash
npx serve .
# ou
python3 -m http.server 8000
```

## Contact

- GitHub : [@Jules0617](https://github.com/Jules0617)
