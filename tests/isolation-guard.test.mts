// Garde-fou d'isolation TEST / PRODUCTION : `node --experimental-strip-types --no-warnings tests/isolation-guard.test.mts`
// 1) aucune référence à la base de production dans le code applicatif, les migrations et les scripts SQL ; 2) check-env.mjs rejette une cible mal isolée, sans jamais afficher de valeur.
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const PROD = "nyneujukydxjvbwcoste"; let n = 0; const t = (name: string, fn: () => void) => { fn(); n++; console.log("PASS", name); };
const walk = (d: string): string[] => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? (f === "node_modules" || f.startsWith(".next") ? [] : walk(p)) : [p]; });
t("aucune référence à l'identifiant de la base de production dans src/, supabase/, tests/ (hors ce garde-fou) et scripts/", () => {
  const hits = ["src", "supabase", "tests", "scripts"].flatMap(walk).filter((f) => !f.endsWith("isolation-guard.test.mts") && !f.endsWith("check-env.mjs") && /\.(ts|tsx|mts|cjs|mjs|sql|json|sh|js)$/.test(f)).filter((f) => readFileSync(f, "utf8").includes(PROD));
  assert.deepEqual(hits, []);
});
const run = (env: Record<string, string>, target = "preview-test") => { const r = spawnSync("node", ["scripts/check-env.mjs", `--target=${target}`], { env: { PATH: process.env.PATH ?? "", ...env }, encoding: "utf8" }); return { code: r.status, out: r.stdout + r.stderr }; };
const OKENV = { NEXT_PUBLIC_SUPABASE_URL: "https://tbjzzrlidtkclvhwudhb.supabase.co", NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_exemple_pas_un_secret_0001" };
t("cible preview-test conforme : SKYLINE-TEST + clé publique", () => { assert.equal(run(OKENV).code, 0); });
t("cible preview-test refusée si l'URL pointe vers la production ; la valeur n'est jamais affichée", () => {
  const r = run({ ...OKENV, NEXT_PUBLIC_SUPABASE_URL: `https://${PROD}.supabase.co` }); assert.equal(r.code, 1); assert.match(r.out, /POINTE VERS LA PRODUCTION/); assert.ok(!r.out.includes(PROD) && !r.out.includes("supabase.co"));
});
t("clé secrète exposée (sb_secret_ ou JWT service_role) : refusée, sans afficher la clé", () => {
  const jwt = "x." + Buffer.from(JSON.stringify({ role: "service_role" })).toString("base64url") + ".y";
  for (const k of ["sb_secret_abcdefghijklmnopqrstuvwxyz", jwt]) { const r = run({ ...OKENV, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: k }); assert.equal(r.code, 1); assert.match(r.out, /CLÉ SECRÈTE EXPOSÉE/); assert.ok(!r.out.includes(k)); }
});
t("inscription ouverte : exige authentification, CGU, majorité ≥ 18 et vrai CAPTCHA (jamais « none »)", () => {
  const base = { ...OKENV, PARTICIPANT_SIGNUP: "on", PARTICIPANT_AUTH: "supabase", PARTICIPANT_TERMS_VERSION: "cgu-test-1", PARTICIPANT_TERMS_URL: "/legal/cgu", PARTICIPANT_MIN_AGE: "18", PARTICIPANT_CAPTCHA_PROVIDER: "turnstile", PARTICIPANT_CAPTCHA_SITE_KEY: "0x4AAAAAAAexemple" };
  assert.equal(run(base).code, 0);
  assert.equal(run({ ...base, PARTICIPANT_CAPTCHA_PROVIDER: "none" }).code, 1); assert.equal(run({ ...base, PARTICIPANT_MIN_AGE: "16" }).code, 1); assert.equal(run({ ...base, PARTICIPANT_TERMS_VERSION: "" }).code, 1); assert.equal(run({ ...base, PARTICIPANT_AUTH: "off" }).code, 1);
});
void execFileSync;
console.log(`${n} tests ISOLATION TEST / PRODUCTION : OK`);
