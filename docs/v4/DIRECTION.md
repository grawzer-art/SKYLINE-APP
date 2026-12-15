# SKYLINE V4 — « ABOVE THE ORDINARY » — Analyse, directions, sélection

## A. Analyse de l'existant (captures du 2026-12-14, iPhone 13, build de production)
Écrans : HOME, MY FLIGHT, EXPLORE, CLUB (captures : `docs/v4/shots/before-*.png`).
**Acquis à préserver** : quatre espaces, états vides honnêtes (« à confirmer »), pass avec reflet au mouvement (`useMetal`), cadrage iPhone (safe areas, zones ≥ 44 px, aucun débordement), RLS / consentement / inscription.
**Faiblesses** :
1. HOME = une seule photo et un titre ; aucune narration, aucun défilement, une seule archive exploitée sur treize disponibles.
2. Navigation = barre d'onglets à icônes génériques (maison, avion, boussole, carte) : interchangeable avec n'importe quelle app.
3. Pass = carte arrondie à bord fin : belle mais « objet UI », pas objet de collection ; pas de verso, pas de trajectoire.
4. EXPLORE et CLUB = piles de cartes bordées (vignette + titre + flèche) : le motif « liste de cartes » que le cahier des charges refuse.
5. Aucun motif graphique propre : on reconnaît le logo, pas SKYLINE.
6. Aucune ouverture de marque ; mouvement limité à des fondus.
**Ressources** : 13 photographies d'archives (1200×1800, `public/photos`), 6 visuels (`public/visuals`), emblème et logotype. Pas de vidéo. Polices officielles absentes (substituts OFL).

## B. Trois directions
**A — HORIZON.** Minimalisme cinématographique : photographies plein cadre, texte rare, lumière et ciel. Force : émotion immédiate. Faiblesse : repose entièrement sur la qualité des photos ; peu de système graphique propre ; risque de ressembler à un site de voyage.
**B — ALTITUDE.** Identité graphique et typographique : titres monumentaux, filets, signalétique aérienne, **l'échelle d'altitude** comme motif. Force : reconnaissable sans logo, très systémique. Faiblesse : peut devenir froid, « cockpit », sans la photographie.
**C — AFTER HOURS.** Nuit, noir profond, argent, bruit et lumière des lasers (palette des archives de cabine). Force : l'énergie de la fête. Faiblesse : exclut le ciel de jour, fatigue visuelle, contraste dur à tenir sur toute l'app.

## C. Sélection
| Critère | A | B | C |
|---|---|---|---|
| Identité | 3 | 5 | 3 |
| Originalité | 3 | 5 | 3 |
| Qualité visuelle | 5 | 4 | 4 |
| Ergonomie | 5 | 4 | 3 |
| Cohérence SKYLINE | 5 | 5 | 4 |
| Faisabilité / performance | 5 | 4 | 4 |
| Potentiel portfolio | 4 | 5 | 4 |

**Retenu : B × A — « DESCENTE ».** La typographie et le motif d'altitude de B portent le système ; la photographie plein cadre de A porte l'émotion ; C n'intervient que dans les archives de cabine (couleur des photos), jamais comme thème.
**Idée directrice : on descend du ciel vers Ibiza.** HOME commence à 10 000 M (la photo du hublot) et le défilement *descend* jusqu'à IBIZA · 0 M. Une échelle d'altitude en filet vertical, fine, indique la progression : c'est le **motif signature** (ticks réguliers + lecture en JetBrains Mono), repris sur le pass (trajectoire), la navigation (filet actif qui glisse) et la radio (fréquence). Rien n'est inventé : « 10 000 M » est l'accroche officielle ; les dates et la programmation restent « à confirmer ».

## Interactions retenues (3, et pas plus)
1. **Altitude** — échelle de descente liée au défilement de HOME (transformations seules, sans re-rendu React).
2. **Horizon** — transition de page : un filet horizontal traverse l'écran (transform), 380 ms.
3. **Pass objet** — inclinaison + reflet (doigt ou gyroscope, permission iOS au toucher), **verso** par retournement 3D (informations importantes réelles), trajectoire IBZ.
Ouverture de marque : filet d'horizon + logotype, 1,1 s, **une fois par session**, absente en reduced-motion. Écartées : Cloud Reveal, Flight Mode, compte à rebours (aucune date officielle), easter eggs (à plus tard).
