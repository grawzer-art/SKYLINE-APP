// `node --experimental-strip-types --no-warnings tests/paths.test.mts`
import assert from "node:assert/strict";
import { safeStaffNext } from "../src/lib/staff/paths.ts";

let n = 0; const t = (name: string, fn: () => void) => { fn(); n++; console.log("PASS", name); };
t("chemins STAFF internes acceptés", () => { for (const p of ["/staff", "/staff/missions", "/staff/team/tom", "/staff/comms/general"]) assert.equal(safeStaffNext(p), p); });
t("redirection ouverte refusée (URL externe, protocole-relatif, autre espace, traversée)", () => {
  for (const bad of ["https://evil.example", "//evil.example", "/\\evil", "/v3/club", "/", "/staff/../v3", "/staffx", "javascript:alert(1)", "/staff//evil", "/staff?x=//evil", "", null, undefined]) assert.equal(safeStaffNext(bad as string), "/staff", String(bad));
});
import { safeParticipantNext, resolveLoginNext, PARTICIPANT_HOME } from "../src/lib/participant/paths.ts";
t("retour de connexion PARTICIPANTS : /v3 et /v4 acceptés ; tout le reste retombe sur le compte (aucune redirection ouverte)", () => {
  for (const ok of ["/v3/club/space", "/v4", "/v4/flight", "/v4/club/members"]) assert.equal(safeParticipantNext(ok), ok);
  for (const bad of ["https://evil.example/v4", "//evil.example", "/v44/x", "/v4/../staff", "/v4//evil", "/v5", "/staff", "javascript:alert(1)", "", null, undefined]) assert.equal(safeParticipantNext(bad as string | null | undefined), PARTICIPANT_HOME, String(bad));
  assert.deepEqual(resolveLoginNext("/v4/club", true), { kind: "participant", path: "/v4/club" }); assert.equal(resolveLoginNext("/v4/club", false).kind, "staff");
});
console.log(`${n} tests REDIRECTIONS : OK`);
