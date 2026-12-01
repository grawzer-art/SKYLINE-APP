#!/usr/bin/env node
// Vérifie la configuration d'environnement SANS JAMAIS AFFICHER DE VALEUR (seulement : présent / absent / conforme / non conforme).
// Usage : node scripts/check-env.mjs [--target=preview-test|production]   (les variables sont lues dans l'environnement du processus)
// Règle d'isolation : une cible « preview-test » DOIT pointer vers SKYLINE-TEST ; elle ne doit JAMAIS pointer vers la production ni exposer de clé secrète.
const PROD_REF = "nyneujukydxjvbwcoste", TEST_REF = "tbjzzrlidtkclvhwudhb";
const target = (process.argv.find((a) => a.startsWith("--target=")) ?? "--target=preview-test").split("=")[1];
const e = process.env, out = [], bad = [];
const check = (name, ok, why) => { out.push(`${ok ? "OK   " : "ÉCART"} ${name}${ok ? "" : " — " + why}`); if (!ok) bad.push(name); };
const url = e.NEXT_PUBLIC_SUPABASE_URL ?? "", key = e.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";
const ref = (url.match(/^https:\/\/([a-z0-9]{20})\.supabase\.co\/?$/) ?? [])[1] ?? null;
check("NEXT_PUBLIC_SUPABASE_URL présente et de forme valide", !!ref, "absente ou invalide");
if (target === "preview-test") check("NEXT_PUBLIC_SUPABASE_URL cible SKYLINE-TEST (jamais la production)", ref === TEST_REF, ref === PROD_REF ? "POINTE VERS LA PRODUCTION" : "ne cible pas SKYLINE-TEST");
else check("production : cible la base de production attendue", ref === PROD_REF, "ne cible pas la production");
check("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY présente (clé publique)", key.length > 20, "absente");
// Une clé « service_role » (JWT dont le rôle est service_role) ou une clé secrète sb_secret ne doit JAMAIS être exposée au navigateur.
const jwtRole = (() => { try { return JSON.parse(Buffer.from(key.split(".")[1] ?? "", "base64url").toString()).role; } catch { return null; } })();
check("la clé NEXT_PUBLIC n'est pas une clé secrète / service_role", !key.startsWith("sb_secret_") && jwtRole !== "service_role", "CLÉ SECRÈTE EXPOSÉE AU NAVIGATEUR");
for (const n of Object.keys(e).filter((k) => k.startsWith("NEXT_PUBLIC_"))) check(`${n} ne contient pas de secret évident`, !/service_role|sb_secret_|smtp|password/i.test(e[n] + n), "valeur ou nom suspect");
if (e.PARTICIPANT_SIGNUP === "on") {
  check("inscription : PARTICIPANT_AUTH=supabase", e.PARTICIPANT_AUTH === "supabase", "inscription ouverte sans authentification Supabase");
  check("inscription : version des CGU définie", /^[A-Za-z0-9._-]{1,40}$/.test(e.PARTICIPANT_TERMS_VERSION ?? ""), "PARTICIPANT_TERMS_VERSION absente ou invalide");
  check("inscription : adresse des CGU définie", !!e.PARTICIPANT_TERMS_URL, "PARTICIPANT_TERMS_URL absente");
  check("inscription : CAPTCHA réel (turnstile ou hcaptcha), jamais « none »", ["turnstile", "hcaptcha"].includes(e.PARTICIPANT_CAPTCHA_PROVIDER ?? ""), "CAPTCHA absent ou « none »");
  check("inscription : clé de site CAPTCHA définie", /^[A-Za-z0-9_-]{8,100}$/.test(e.PARTICIPANT_CAPTCHA_SITE_KEY ?? ""), "PARTICIPANT_CAPTCHA_SITE_KEY absente ou invalide");
  const age = Number(e.PARTICIPANT_MIN_AGE ?? "18"); check("inscription : majorité ≥ 18 ans", Number.isInteger(age) && age >= 18, "PARTICIPANT_MIN_AGE < 18");
}
console.log(`Cible : ${target}\n` + out.join("\n") + `\n${bad.length ? bad.length + " écart(s) — AUCUNE VALEUR N'EST AFFICHÉE." : "Conforme."}`);
process.exit(bad.length ? 1 : 0);
