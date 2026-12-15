// Pont V3 → V4 : `node --experimental-strip-types --no-warnings tests/v4-bridge.test.mts`
import assert from "node:assert/strict";
import { toV4 } from "../src/lib/v4/bridge.ts";
import { headerBack, headerLabel, headerMode } from "../src/components/v3/headerMode.ts";
let n = 0; const t = (name: string, fn: () => void) => { fn(); n++; console.log("PASS", name); };
t("les écrans qui existent en V4 sont redirigés vers /v4 (requête et ancre conservées)", () => {
  for (const [a, b] of [["/v3", "/v4"], ["/v3/flight", "/v4/flight"], ["/v3/explore", "/v4/explore"], ["/v3/explore/sound", "/v4/explore/sound"], ["/v3/club", "/v4/club"], ["/v3/club/space", "/v4/club/space"], ["/v3/club/members", "/v4/club/members"], ["/v3/club/members/abc-1", "/v4/club/members/abc-1"], ["/v3/club/messages/x", "/v4/club/messages/x"], ["/v3/club/memories?a=1#z", "/v4/club/memories?a=1#z"]]) assert.equal(toV4(a), b, a);
});
t("connexion, compte, profil, inscription, STAFF et liens externes ne sont JAMAIS redirigés", () => {
  for (const h of ["/v3/login", "/v3/login?next=/v4", "/v3/account", "/v3/profile", "/v3/signup", "/v3/signup/complete", "/staff", "/staff/missions", "/auth/callback", "https://evil.example/v3/club", "//evil.example/v3", "/v3/club/../../staff", "/v3/club/space/../x", "/v30/club", "/v3/clubs"]) assert.equal(toV4(h), null, h);
});
t("en-têtes : un chemin /v4 se comporte comme son équivalent /v3 ; la flèche de retour reste dans V4", () => {
  assert.equal(headerMode("/v4", false), "home"); assert.equal(headerMode("/v4/club/members", false), "compact"); assert.equal(headerLabel("/v4/club/memories"), "SOUVENIRS");
  assert.deepEqual(headerBack("/v4/club/space"), { href: "/v4/club", label: "Club" }); assert.deepEqual(headerBack("/v3/club/space"), { href: "/v3/club", label: "Club" }); assert.equal(headerBack("/v4/club"), null);
});
console.log(`${n} tests PONT V4 : OK`);
