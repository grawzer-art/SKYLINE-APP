# SKYLINE — matière pour l'étude de cas OVRA Studio
(Aucune publicité OVRA dans l'application ; ce dossier sert au portfolio.)
- **Avant / après** : `shots/before-sheet.jpg` · `shots/after-final.jpg` · `shots/after-intro.jpg`.
- **Parti pris** : « descente » du ciel vers Ibiza ; l'échelle d'altitude comme signature ; pas de cartes ; 3 interactions (altitude, horizon, pass objet) plutôt que 20 animations. Voir `DIRECTION.md`, `DESIGN-SYSTEM.md`.
- **Défis techniques** : rendu 60 ips sur iPhone (transform/opacity, variables CSS, aucun rendu React pendant le geste) ; verso 3D avec repli reduced-motion ; vérité des données (statuts serveur : visiteur / Membre CLUB / Voyageur vérifié, aucun vol inventé) ; cohabitation avec STAFF HQ et les protections (RLS, consentement) ; intro une fois par session sans flash.
- **Résultats mesurés** (build de production local, iPhone 13 émulé, médiane de 5 chargements) : voir `PERFORMANCE.md`.
- **Tests** : 40 contrôles E2E V4 + suite existante (532 réussis, 0 échec), 4 tailles d'iPhone (320→430 px), reduced-motion, sans gyroscope.
- **À produire** : vidéo de démonstration (capture écran iPhone réel), captures finales après phase F.
