# SKYLINE V4 — Design system

Source de vérité : `src/design/v4.ts` (mouvement, constantes) et `src/app/v4/v4.css` (classes `.v4-*`). Composants : `src/components/v4/`.

## Couleurs (inchangées, usage réglé)
Jet Black `#080A0D` (fond, dominant) · Cloud White `#F5F5F3` (texte, filets) · Silver `#C0C0C0` (métal, mentions) · Sky Blue `#8FB8FF` (**un seul accent actif par écran** : repère d'altitude, état actif, dernier mot du titre) · Ibiza Sunset `#FF7A45` (**uniquement** « à confirmer » et alertes). Le métal argenté est réservé au pass.

## Typographie
Titres : Archivo Variable (OFL), poids 800–900, `font-stretch: 125%`, capitales, approche serrée — substitut légal de Helvetica Now Extended / Druk Wide, **inchangé tant que les fichiers licenciés ne sont pas fournis** (`public/fonts/README.md` explique le branchement). Texte : Helvetica Neue / Arial. Données et signalétique : JetBrains Mono, capitales, chasse tabulaire.
| Classe | Usage | Taille (320→480 px) |
|---|---|---|
| `.v4-mega` | titre monumental (hero, « À bord. », « Ibiza. ») | 2,0 → 3,8 rem (12,4 vw) |
| `.v4-title` | titres de section | 1,7 → 2,5 rem |
| `.v4-lede` | phrases de récit (poids 300) | 1,15 → 1,45 rem |
| `.v4-body` | texte courant | 0,98 rem / 1,55 |
| `.v4-label` / `.v4-mono` | signalétique, données, navigation | 0,68 / 0,7 rem, tracking 0,18–0,24 em |

## Motif signature : l'échelle d'altitude
Filet vertical gradué (`.v4-scale`, une graduation / 8 px, grand trait / 40 px) avec repère Sky Blue. **HOME descend de 10 000 M (l'accroche officielle) à IBIZA · 0 M** : la lecture est en en-tête, le repère glisse le long de l'échelle. Le même filet gradué se retrouve sur le pass (échelle + trajectoire) ; le filet horizontal est repris par la navigation (indicateur actif), la transition de page (« Horizon ») et l'ouverture de marque. Ce n'est **pas** une donnée de vol : récit éditorial, indiqué comme tel dans le code.

## Composition
Gouttière 20 px, filets 1 px (`--v4-rule`), photographies bord à bord, **pas de cartes** : sections séparées par filets et échelle typographique ; une section sur deux est presque uniquement typographique. Zones tactiles ≥ 44 px, safe areas (`--safe-top/bottom`), colonne 480 px.

## Mouvement
Seules `transform` et `opacity` s'animent (+ `stroke-dashoffset` statique sur la trajectoire). Durées : tap 120 ms · quick 220 ms · base 380 ms · slow 700 ms · intro 1,1 s. Courbe unique « out » `cubic-bezier(.22,1,.36,1)` (+ inOut pour le retournement du pass). Révélations par IntersectionObserver (une fois), parallaxe photo par variable CSS (une mise à jour / image). **Chaque animation a une variante `prefers-reduced-motion`** : intro absente, révélations immédiates, parallaxe nulle, retournement 3D remplacé par permutation. Sans gyroscope : le doigt incline le pass ; sans vibration : aucune n'est utilisée.

## Composants V4
`V4Shell` (en-tête, navigation 01–04, transition Horizon, ouverture de marque) · `Altitude` · `Reveal` · `Parallax` · `V4Pass` (recto / verso / reflet) · `V4Home` · `V4Flight`. Navigation : filet actif partagé (`layoutId`) qui glisse entre les destinations ; le mini-lecteur SKYLINE SOUND existant se pose au-dessus de la barre (hauteur 60 px partagée).
Reste à extraire en composants génériques (phase F) : boutons, champs, bottom sheet, notifications, états de chargement / vide / erreur (les versions V3 restent en service).

## Phase F — généralisation (2026-12-15)
- **EXPLORE** : magazine — ouverture photographique (SKYLINE SOUND), texte seul, destination décalée avec données réelles (IBZ) et lignes « À annoncer / À confirmer », révélations officielles, archives.
- **CLUB** : « Statut » (Visiteur / Membre CLUB / Voyageur vérifié, lu côté serveur), trois entrées en tableau (filets, pas de cartes), règles de confidentialité en trois phrases.
- **Connexion** : titre monumental, champs soulignés, boutons carrés, filet d'horizon ; libellés et identifiants de test inchangés ; le retour après code peut viser `/v4`.
- **Écrans hérités** sous `/v4/...` + pont de liens : chrome V4 (en-tête avec libellé et flèche de retour, navigation 01–04) autour du contenu V3, restylage intérieur à suivre.
