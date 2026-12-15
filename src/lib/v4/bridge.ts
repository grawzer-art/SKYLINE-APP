/** Correspondance V3 → V4 (pure, testée). Seuls les écrans qui EXISTENT en V4 sont redirigés ; tout le reste (connexion, compte, profil, inscription, STAFF) est laissé tel quel. */
const BRIDGED = /^\/v3(\/club(\/(space|members|memories|community|messages)(\/[A-Za-z0-9-]+)?)?|\/explore(\/sound)?|\/flight)?\/?$/;
export const toV4 = (href: string): string | null => { const u = href.split(/[?#]/)[0]; return BRIDGED.test(u) ? href.replace(/^\/v3/, "/v4") : null; };
