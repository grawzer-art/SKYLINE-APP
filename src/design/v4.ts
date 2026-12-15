/**
 * SKYLINE V4 — tokens de mouvement et de composition (source unique ; le CSS correspondant est dans `src/app/v4/v4.css`).
 * Règle : seules `transform` et `opacity` s'animent. Toute animation a une variante `prefers-reduced-motion`.
 */
export const v4Ease = { out: [0.22, 1, 0.36, 1], inOut: [0.65, 0, 0.35, 1], sharp: [0.4, 0, 0.2, 1] } as const;
export const v4Dur = { tap: 0.12, quick: 0.22, base: 0.38, slow: 0.7, intro: 1.1 } as const;
/** Altitude de croisière de l'accroche officielle (« à 10 000 mètres »). Récit éditorial, pas une donnée de vol. */
export const CRUISE_M = 10000;
/** Aéroport d'Ibiza (IBZ) : coordonnées publiques. */
export const IBZ = { code: "IBZ", lat: "38°52′N", lon: "001°22′E" } as const;
export const fmtAlt = (m: number) => `${Math.round(m / 10) * 10}`.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
