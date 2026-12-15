# Performance — mesures réelles (2026-12-14)
Méthode : `next build` de production + `next start` local, iPhone 13 émulé (Playwright/Chromium), sans limitation réseau, médiane de 5 chargements à froid. **Mesures relatives** (boucle locale) : elles comparent V3 et V4, elles ne remplacent pas un test sur appareil réel / réseau mobile.
| Page | LCP | CLS | JS transféré | Images | Total |
|---|---|---|---|---|---|
| `/v3` (HOME actuel) | 88 ms | 0 | 747 ko | 51 ko | 1 047 ko |
| `/v4` (HOME V4) | 100 ms | 0 | 806 ko | 183 ko | 1 258 ko |
Lecture : V4 ajoute ≈ 59 ko de JavaScript (shell, échelle, pass, révélations) et charge davantage d'images (le récit en compte 3 + une pellicule différée). **Aucun décalage de mise en page (CLS 0)**. Aucune bibliothèque ajoutée (la lib de mouvement existante est réutilisée). À mesurer ensuite : Lighthouse mobile sur la Preview Vercel, fluidité sur iPhone réel.
