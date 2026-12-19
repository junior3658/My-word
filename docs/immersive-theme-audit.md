# Audit des thèmes du carrousel immersif

## Sources et méthode

Les cinq captures WebP utilisées sont celles déjà présentes dans `public/projects/` :
`nova.webp`, `sos-connect.webp`, `pixelforge.webp`, `univote.webp` et `mecano-ai.webp`.

Les couleurs ont été choisies par lecture visuelle des grandes surfaces de chaque capture (fond dominant, couleur de texte et accent de marque), puis ajustées pour garantir la lisibilité. Il ne s'agit pas d'une extraction automatique par clustering de pixels : les couleurs sont des valeurs représentatives de l'identité de chaque interface, pas une prétention à reproduire chaque pixel. Le fond flouté conserve la capture réelle ; le voile `overlay` contrôle sa présence derrière le contenu.

## Contraste WCAG

Ratios calculés avec la luminance relative sRGB et la formule WCAG 2.x :
`(L1 + 0.05) / (L2 + 0.05)`. Le seuil AA utilisé est 4,5:1 pour le texte normal.

| Thème | Fond / texte | Fond / accent | Texte sur bouton accent |
|---|---:|---:|---:|
| NOVA | 13,39:1 | 5,20:1 | 6,05:1 |
| SOS-CONNECT | 16,82:1 | 6,71:1 | 6,81:1 |
| PixelForge | 13,77:1 | 4,81:1 | 5,85:1 |
| UniVote | 15,66:1 | 9,23:1 | 10,26:1 |
| MÉCANO AI | 18,57:1 | 18,57:1 | 18,57:1 |

Les autres projets déjà décrits dans le portfolio reçoivent un thème neutre de l'enveloppe globale tant qu'une capture dédiée n'est pas disponible.

## Reproduction

Lancer `npm run check:themes`. Le script `scripts/check-immersive-contrast.mjs` recalcule les trois ratios pour chaque entrée de `src/data/project-themes.json` et retourne un code d'erreur si un ratio passe sous AA.
