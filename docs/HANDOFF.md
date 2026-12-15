# HANDOFF — transmission entre agents

## Dernier état (2026-12-14, Claude Code) — SKYLINE V4
- Branche **`feat/v4-above-the-ordinary`** (issue de `chore/agent-coordination`) : prototype V4 sous `/v4` (HOME narratif + échelle d'altitude, navigation typographique, ouverture de marque, transition Horizon, MY FLIGHT avec pass recto/verso). Docs : `docs/v4/` (DIRECTION, DESIGN-SYSTEM, ASSETS, WALLET, PERFORMANCE, CASE-STUDY). E2E : `tests/e2e-v4.cjs` (40 contrôles) dans `tests/run-participant.sh`.
- **Phase F (2026-12-15)** : EXPLORE (magazine), CLUB (tableau d'entrées, statut réel, règles de confidentialité lisibles), connexion « premium » (retour `next` vers `/v4` autorisé, liste fermée `/v3` et `/v4`), écrans hérités (profil CLUB, annuaire, souvenirs, messages, SKYLINE SOUND) servis sous `/v4/...` avec **pont de liens** (`src/lib/v4/bridge.ts`, `LinkBridge`) : on ne quitte jamais le cadre V4. Suite : 539 contrôles réussis, 0 échec.
- **Reste (phase F suite)** : recomposer le contenu intérieur des écrans hérités (profil CLUB, annuaire, souvenirs, SOUND, compte, profil, inscription) dans le langage V4 ; composants génériques (champs, sheets, notifications) ; basculer `/` vers `/v4` **après validation de GRAW**.
- À valider visuellement par GRAW sur iPhone (Preview Vercel de la branche, non indexée). Phase F (EXPLORE, CLUB, connexion, composants génériques) **après** validation de la direction.
- Contrainte : droits de diffusion des archives photo à confirmer avant lancement public (`docs/v4/ASSETS.md`).

## État précédent (2026-11-26, Claude Code)
- Branche de coordination : `chore/agent-coordination` (docs + CI + modèles), issue de `feat/b4-4-club-consent` (`2033090`). Rien de poussé sur `main`.
- Le clone local de l'agent a été réinitialisé sur `main` : toujours repartir de `origin/<branche>`.
- Accès de l'agent : Supabase TEST (SQL/migrations/logs via MCP) ; `gh` REST de dépôt ; **aucun** accès Vercel, Brevo, Cloudflare, API Actions, GraphQL.
- **SKYLINE-TEST est en pause (statut `INACTIVE`, constaté le 2026-11-28)** : toute lecture/écriture échoue (« Database is possibly not accessible »). À relancer par GRAW (tableau de bord Supabase → projet → Restore) ; l'agent ne le fait pas (coût potentiel = validation). Après reprise : relancer `supabase/test-env/postcheck_after_b44.sql`, vérifier B4.5, puis poursuivre.

## Prochaines actions
0. (GRAW) Relancer SKYLINE-TEST (en pause).
1. (ChatGPT/GRAW) Vérifier et renseigner dans `INFRASTRUCTURE.md` : SMTP Brevo de TEST, modèles d'e-mail avec `{{ .Token }}`, URL de redirection Auth, Turnstile, variables Vercel de la branche, projet utilisé par STAFF HQ.
2. (GRAW) Enregistrer la version CGU sur TEST (une ligne SQL, voir `PROJECT_STATUS.md`).
3. (Claude) Quand 1 et 2 sont faits : activer `PARTICIPANT_SIGNUP` sur la Preview de la branche, valider les parcours réels (phase 3), préparer le dossier de production.
4. (Claude) Compléter la CI (rapports, préparation de versions) ; ouvrir les Issues de suivi.

## Dette connue (STAFF, non touchée par l'agent)
`tests/missions.test.mts` échoue sur `main` comme sur la branche : il décrit l'ancien flux « proposition d'attribution » alors que `src/domain/missions.ts` (commit `0cdaf39`, 2026-11-07) permet l'attribution directe. Décision STAFF à confirmer (mettre le test à jour **ou** rétablir le flux) ; la CI l'exécute en étape non bloquante pour que l'écart reste visible.

## Verrou
Aucun agent n'a de travail « en cours » sur une branche à cet instant.

## Actions que ChatGPT peut faire directement (accès Vercel/Supabase)
1. Vérifier les variables du projet Vercel utilisé pour la Preview de `feat/b4-4-club-consent` **sans révéler les valeurs** : exporter dans un environnement éphémère et lancer `node scripts/check-env.mjs --target=preview-test` (échoue si l'URL vise la production, si une clé secrète est exposée, ou si l'inscription est ouverte sans CAPTCHA réel / CGU / majorité).
2. Confirmer le SMTP Brevo, les modèles d'e-mail (`{{ .Token }}`) et les URL de redirection de SKYLINE-TEST ; consigner le résultat dans `INFRASTRUCTURE.md`.
3. Poser `PARTICIPANT_SIGNUP=on` (+ CGU `cgu-test-1`, `/legal/cgu`, majorité 18, Turnstile) **sur la branche de test uniquement**, redéployer, puis tester une vraie inscription.
4. Fournir l'URL exacte de la dernière Preview Ready (inaccessible à Claude).
