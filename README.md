# Delfa Frost — Portfolio

Portfolio de **Delfa Frost**, développeur API & intelligence artificielle.
Interface éditoriale claire : papier chaud, encre, un accent, typographie serif.
Conçue avec les principes de Refactoring UI, On Web Typography, Don't Make Me
Think, The Design of Everyday Things, les Human Interface Guidelines,
Microinteractions, Top Design, Lean UX et la Steve Jobs Design Review.

**En ligne : https://delfa-portfolio.vercel.app**

## Projets présentés

| Projet | Description | Lien |
| --- | --- | --- |
| **Delfa API Studio** | Portail développeur REST API — 302 API vérifiées, test en direct, exemples JS/Python/cURL | https://delfa-api-studio.vercel.app/ |
| **Delfa API** | Plateforme REST API gratuite — 98+ endpoints, IA, médias, anime, outils développeur | https://delfaapi.vercel.app/ |
| **PixelForge** | Génération et édition d'images par IA en 4K | https://delfa-web.vercel.app/ |

## Choix d'interface

- Hiérarchie par taille, poids et espace — pas par effets
- Un seul accent de couleur, utilisé avec parcimonie
- Aucun préloader, aucun fond animé, aucun curseur personnalisé
- Micro-interactions fonctionnelles uniquement (150–250 ms)
- Cibles tactiles ≥ 44 px, contrastes AA, focus visibles
- `prefers-reduced-motion` respecté, contenu lisible sans JavaScript

## Architecture

Site statique sans build, servi par Vercel avec déploiement continu depuis
GitHub (`main`). JavaScript minimal : menu mobile et année du pied de page.

```
index.html                 Structure et contenu (SEO, Open Graph, JSON-LD)
assets/styles.css          Interface éditoriale, responsive, accessibilité
assets/app.js              Menu mobile, année
assets/logo.svg            Logo Delfa Frost (monochrome + accent)
assets/project-*.svg       Visuels des trois projets
vercel.json                En-têtes de sécurité, URLs propres
```

## Contact

- GitHub : [@Jules0617](https://github.com/Jules0617)
