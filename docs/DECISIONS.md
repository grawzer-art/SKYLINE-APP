# DECISIONS — registre (ajouter en haut, ne jamais réécrire l'historique)

| Date | Décision | Auteur | Détail |
|---|---|---|---|
| 2026-12-14 | **SKYLINE V4 « Above the Ordinary »** : prototype sous `/v4` (HOME, navigation, MY FLIGHT) sur la branche `feat/v4-above-the-ordinary` ; `/v3` et ses tests restent intacts ; EXPLORE et CLUB V4 = pont vers les écrans existants en attendant la phase F | Claude (carte blanche DA) | Direction « Descente » (B × A), motif = échelle d'altitude ; voir `docs/v4/DIRECTION.md` |
| 2026-11-24 | Organisation GRAW / ChatGPT / Claude Code ; GitHub source de vérité | GRAW | `AGENTS.md` |
| 2026-11-24 | Autonomie sur dev, tests, branches, PR, Previews, migrations non destructives sur TEST | GRAW | Production, `main`, STAFF HQ : validation explicite |
| 2026-11-17 | Accès CLUB : inscription autonome ; **Membre CLUB** (inscrit) ≠ **Voyageur vérifié** (réservation vérifiée côté serveur) ; annuaire réservé aux voyageurs vérifiés ayant consenti | GRAW | B4.5 : profil privé créé automatiquement |
| 2026-11-14 | Consentement `club-annuaire-1`, journal en ajout seul, retrait toujours possible | GRAW | B4.4 |
| 2026-11-16 | Mise à jour Next.js 16.4.3 → 16.4.6 (sécurité) | Claude | `npm audit` |
| 2026-11-26 | Empreintes de contrôle des fonctions insensibles aux retours chariot | Claude | Copier-coller iPhone convertit en CRLF |
| 2026-11-26 | Pas de workflow de déploiement GitHub : Vercel déploie déjà les Previews | Claude | Évite les doublons ; la CI ne fait que contrôler |
