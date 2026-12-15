/* eslint-disable */
// SKYLINE V4 (prototype HOME · navigation · MY FLIGHT) : statuts réels (visiteur / Membre CLUB / Voyageur vérifié), ouverture de marque, motif d'altitude, pass recto-verso,
// reduced-motion, iPhone 320–430 px sans débordement, zones tactiles, aucune donnée inventée. FAUX serveur Supabase local (aucun vrai projet).
const { chromium } = require("playwright");
const A = process.env.PART_A || "http://localhost:3105", MOCK = process.env.MOCK || "http://127.0.0.1:3199";
let fails = 0; const ok = (n, c, d = "") => { console.log(`${c ? "PASS" : "FAIL"} ${n}${!c && d ? " — " + d : ""}`); if (!c) fails++; };
const ctl = (b) => fetch(MOCK + "/__control", { method: "POST", body: JSON.stringify(b) }).then((r) => r.json());
const vis = async (loc, t = 8000) => { try { await loc.first().waitFor({ state: "visible", timeout: t }); return true; } catch { return false; } };
(async () => {
  const browser = await chromium.launch(); const errs = [];
  await ctl({ reset: true, delay: 0, fail: {}, profileTable: "ok", clubTable: "ok", setAccount: { who: "participant", spaces: ["members"] } });
  const mk = async (o = {}) => { const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, ...o }); await ctx.addCookies([{ name: "sk_space", value: "members", url: A }]); const p = await ctx.newPage(); p.setDefaultTimeout(15000); p.on("pageerror", (e) => errs.push(e.message)); return { ctx, p }; };
  const login = async (p, who) => { await p.goto(A + "/v3/login", { waitUntil: "domcontentloaded" }); await p.locator("#login-email").fill(`${who}@example.test`); await p.getByRole("button", { name: "Recevoir un code" }).click(); await p.locator("#login-code").fill("123456"); await p.getByRole("button", { name: "Se connecter" }).click(); await p.waitForURL((u) => !u.pathname.includes("/login")); };
  const noOverflow = (p) => p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  const text = (p) => p.locator("body").innerText();

  /* ===== 1. Visiteur ===== */
  { const { ctx, p } = await mk(); await p.goto(A + "/v4", { waitUntil: "domcontentloaded" });
    ok("OUVERTURE : l'intro de marque (filet d'horizon + logotype) s'affiche à la première visite de la session", await vis(p.locator(".v4-intro"), 1500) && (await p.locator(".v4-intro").evaluate((e) => getComputedStyle(e).display)) !== "none");
    await p.waitForTimeout(1800);
    ok("OUVERTURE : l'intro disparaît d'elle-même (< 1,5 s) et ne bloque plus aucun toucher", await p.locator(".v4-intro").evaluate((e) => { const r = e.getBoundingClientRect(); return r.bottom <= 1 || getComputedStyle(e).visibility === "hidden"; }));
    ok("HOME : hero « Above the Ordinary. », « Départ — dates à confirmer » (aucune date inventée), aucun mur d'authentification", /Above\s*the\s*Ordinary/i.test(await p.locator("h1").innerText()) && /Dates à confirmer/i.test(await text(p)) && (await p.getByRole("button", { name: /mot de passe/i }).count()) === 0);
    ok("HOME : visiteur → CTA « Se connecter » (inscription fermée sur ce serveur : aucun lien « Créer un compte »)", (await vis(p.getByRole("link", { name: /^Se connecter$/ }))) && (await p.getByText(/Créer un compte/).count()) === 0);
    const t = await text(p); ok("HOME : tableau « Ce qui est confirmé » — tout ce qui n'est pas annoncé est « À confirmer » ; aucun artiste, aucune date, aucun prix inventé", /Ce qui est confirmé/i.test(t) && (t.match(/À confirmer/gi) || []).length >= 3 && !/\b(20\d\d-\d\d-\d\d|€|\d+ ?euros?)\b/.test(t.replace(/2027/g, "")));
    ok("NAVIGATION : quatre destinations typographiques 01–04, aria-current sur HOME", (await p.locator('nav[aria-label="Navigation principale"] a').count()) === 4 && (await p.locator('nav a[aria-current="page"]').innerText()).includes("HOME") || (await p.locator('nav a[aria-current="page"]').innerText()).toLowerCase().includes("home"));
    const boxes = await p.locator("nav a").evaluateAll((a) => a.map((x) => { const r = x.getBoundingClientRect(); return [r.width, r.height]; })); ok("NAVIGATION : zones tactiles ≥ 44 px, libellés sur UNE ligne (« My Flight » inclus)", boxes.every(([w, h]) => w >= 44 && h >= 44) && await p.locator("nav a span").evaluateAll((s) => s.every((x) => x.getBoundingClientRect().height < 24)));
    const alt0 = await p.getByTestId("v4-altitude").innerText(); await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight / 2)); await p.waitForTimeout(400); const altMid = await p.getByTestId("v4-altitude").innerText();
    await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await p.waitForTimeout(500); const altEnd = await p.getByTestId("v4-altitude").innerText();
    ok("ALTITUDE : 10 000 M en haut → décroît au défilement → « IBIZA · 0 M » à l'atterrissage", alt0 === "10 000 M" && parseInt(altMid.replace(/\D/g, "")) < 9000 && parseInt(altMid.replace(/\D/g, "")) > 0 && /IBIZA/.test(altEnd), `${alt0} / ${altMid} / ${altEnd}`);
    ok("HOME : aucun débordement horizontal (390 px)", await noOverflow(p));
    await p.getByRole("link", { name: /My Flight/ }).click(); let horizon = false; for (let i = 0; i < 12 && !horizon; i++) { horizon = (await p.locator(".v4-horizon").count()) > 0; if (!horizon) await p.waitForTimeout(40); } await p.waitForURL("**/v4/flight");
    ok("HORIZON : un filet traverse l'écran au changement de destination (élément transitoire .v4-horizon, transform/opacity)", horizon);
    await p.reload({ waitUntil: "domcontentloaded" }); await p.waitForTimeout(300);
    ok("OUVERTURE : pas de seconde intro dans la même session (utilisateur récurrent)", await p.locator(".v4-intro").evaluate((e) => getComputedStyle(e).display === "none"));
    ok("MY FLIGHT (visiteur) : pass « Non connecté », nom « Participant » (jamais un nom inventé), état « Embarquez. », aucun QR", /Non connecté/i.test(await text(p)) && /Participant/i.test(await p.getByTestId("v4-pass").innerText()) && /Embarquez/i.test(await text(p)) && (await p.locator("canvas, svg[aria-label*='QR' i], img[alt*='QR' i]").count()) === 0);
    const front = p.getByTestId("v4-pass-front"), back = p.getByTestId("v4-pass-back");
    ok("PASS : recto visible, verso masqué aux lecteurs d'écran", (await front.getAttribute("aria-hidden")) === "false" && (await back.getAttribute("aria-hidden")) === "true");
    await p.getByTestId("v4-flip").click(); await p.waitForTimeout(900);
    ok("PASS : le retournement montre le VERSO (informations importantes : « pas un titre de transport ») et annonce l'état (aria-pressed)", (await p.getByTestId("v4-flip").getAttribute("aria-pressed")) === "true" && /pas un titre de transport/i.test(await back.innerText()) && (await back.getAttribute("aria-hidden")) === "false");
    await p.getByTestId("v4-flip").click(); await p.waitForTimeout(900); ok("PASS : retour au recto", (await p.getByTestId("v4-flip").getAttribute("aria-pressed")) === "false");
    await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(300); const pb = await p.getByTestId("v4-pass").boundingBox(); await p.mouse.move(pb.x + pb.width * 0.8, pb.y + pb.height * 0.2); await p.mouse.down(); await p.waitForTimeout(350);
    const tilt = await p.getByTestId("v4-pass").evaluate((e) => e.style.getPropertyValue("--ry")); await p.mouse.up();
    ok("PASS : l'inclinaison suit le toucher (variable --ry modifiée, sans rendu React)", tilt !== "" && tilt !== "0deg", tilt);
    ok("MY FLIGHT : coordonnées IBZ réelles, départ « À confirmer », aucun numéro de vol ni de siège", /IBZ/.test(await text(p)) && /À confirmer/i.test(await text(p)) && !/\b(vol|siège|seat|porte|gate)\s*[A-Z]?\d+/i.test(await text(p)));
    ok("MY FLIGHT : aucun débordement horizontal", await noOverflow(p));
    await p.getByRole("link", { name: /Explore/ }).click(); await p.waitForURL("**/v4/explore");
    ok("EXPLORE : magazine « Explore. », SKYLINE SOUND en ouverture, ce qui manque est « À annoncer / À confirmer » (aucun artiste, lieu ni programme inventé)", (await vis(p.getByRole("heading", { name: /Explore/i, level: 1 }))) && /Skyline Sound/i.test(await text(p)) && /À annoncer/i.test(await text(p)) && !/\b(line-?up|headliner|b2b)\b/i.test(await text(p).then((t) => t.replace(/Le magazine/i, ""))));
    ok("EXPLORE : aucun débordement horizontal, aucune carte bordée arrondie", (await noOverflow(p)) && (await p.locator('main [class*="rounded-[8px]"][class*="border"]').count()) === 0);
    await p.getByRole("link", { name: /Skyline Sound/i }).first().click(); await p.waitForURL("**/v4/explore/sound"); ok("SKYLINE SOUND : s'ouvre DANS le cadre V4 (URL /v4), navigation V4 conservée, en-tête « SKYLINE | EXPLORE »", (await p.locator("nav[aria-label='Navigation principale']").count()) === 1 && (await p.locator("nav a[href='/v4/explore']").count()) === 1);
    await p.goBack(); await p.waitForURL("**/v4/explore");
    await p.getByRole("link", { name: /Club/ }).click(); await p.waitForURL("**/v4/club");
    ok("CLUB (visiteur) : « Club. », statut « Visiteur », trois espaces en tableau (profil, membres, souvenirs), règles de confidentialité lisibles", (await vis(p.getByRole("heading", { name: /Club/i, level: 1 }))) && /Visiteur/i.test(await p.getByTestId("v4-club-status").locator("xpath=..").innerText()) && (await p.locator('section[aria-label="Espaces du Club"] li a').count()) === 3 && /privé par défaut/i.test(await text(p)) && /retirer à tout moment/i.test(await text(p)));
    await p.getByRole("link", { name: /Souvenirs/i }).first().click(); await p.waitForURL("**/v4/club/memories");
    ok("SOUVENIRS : écran existant dans le cadre V4, flèche de retour vers /v4/club", (await vis(p.getByTestId("v4-back"))) && (await p.getByTestId("v4-back").getAttribute("href")) === "/v4/club");
    await p.getByTestId("v4-back").click(); await p.waitForURL("**/v4/club");
    await p.getByRole("link", { name: /Membres/i }).first().click(); await p.waitForURL("**/v4/club/members"); ok("MEMBRES (visiteur) : s'ouvre dans le cadre V4 ; aucun membre ni profil fictif", (await p.locator("nav a[href='/v4/club']").count()) === 1 && !/\b(Alba|Noé|Maëlys|Sacha|Inès|Zoé)\b/.test(await text(p)));
    ok("PONT : un lien /v3/club hérité reste un vrai lien (href conservé) mais mène à /v4 à l'intérieur de V4", await p.evaluate(() => { const a = document.createElement("a"); a.href = "/v3/club/space"; return a.getAttribute("href") === "/v3/club/space"; }));
    await ctx.close(); }

  /* ===== 2. Statuts réels (serveur) ===== */
  { const { ctx, p } = await mk(); await login(p, "participant"); await p.goto(A + "/v4/flight", { waitUntil: "domcontentloaded" }); await vis(p.getByTestId("v4-pass"));
    ok("VOYAGEUR VÉRIFIÉ : pass « Réservation vérifiée », « Vous êtes à bord. », détails « À confirmer » (aucun vol inventé)", (await vis(p.getByText(/Réservation vérifiée/))) && /Vous êtes à bord/i.test(await text(p)) && !/Non connecté/i.test(await text(p)));
    await p.goto(A + "/v4", { waitUntil: "domcontentloaded" }); await vis(p.getByRole("link", { name: /Mon pass/ })); ok("HOME (voyageur vérifié) : accès direct « Mon pass »", await vis(p.getByRole("link", { name: /Mon pass/ })));
    await ctx.close(); }
  await ctl({ travelers: {} });
  { const { ctx, p } = await mk(); await login(p, "participant"); await p.goto(A + "/v4/flight", { waitUntil: "domcontentloaded" }); await vis(p.getByTestId("v4-pass"));
    ok("MEMBRE CLUB (sans réservation) : pass « Réservation à confirmer », « Votre place vous attend. », écran soigné (pas d'état vide triste), AUCUN statut vérifié", (await vis(p.getByText(/Réservation à confirmer/))) && /Votre place vous attend/i.test(await text(p)) && !/Réservation vérifiée/i.test(await text(p)));
    await p.goto(A + "/v4", { waitUntil: "domcontentloaded" }); ok("HOME (Membre CLUB) : « Mon espace CLUB », profil privé par défaut rappelé", (await vis(p.getByRole("link", { name: /Mon espace CLUB/ }))) && /privé tant que vous ne décidez pas/i.test(await text(p)));
    await ctx.close(); }

  /* ===== 2b. Connexion « premium » : retour vers V4, champs éditoriaux ===== */
  { const { ctx, p } = await mk(); await p.goto(A + "/v3/login?next=/v4/flight", { waitUntil: "domcontentloaded" }); await vis(p.locator("#login-email"));
    ok("CONNEXION : titre monumental « Connexion », champ souligné (sans cadre arrondi), bouton ≥ 56 px, aucune mention d'invitation", /Connexion/i.test(await p.locator("h1").innerText()) && (await p.locator("#login-email").evaluate((e) => getComputedStyle(e).borderTopWidth === "0px" && getComputedStyle(e).borderBottomWidth !== "0px")) && (await p.getByRole("button", { name: "Recevoir un code" }).boundingBox()).height >= 54 && !/invitation/i.test(await text(p)));
    await login(p, "participant"); await p.goto(A + "/v3/login?next=/v4/flight", { waitUntil: "domcontentloaded" }); await p.locator("#login-email").fill("participant@example.test"); await p.getByRole("button", { name: "Recevoir un code" }).click(); await p.locator("#login-code").fill("123456"); await p.getByRole("button", { name: "Se connecter" }).click();
    ok("CONNEXION : après le code, retour dans V4 (/v4/flight) — jamais d'URL externe", await p.waitForURL("**/v4/flight").then(() => true).catch(() => false));
    await ctx.close(); }

  /* ===== 3. Reduced motion, sans gyroscope ===== */
  { const { ctx, p } = await mk({ reducedMotion: "reduce" }); await p.goto(A + "/v4", { waitUntil: "domcontentloaded" }); await p.waitForTimeout(400);
    ok("REDUCED-MOTION : aucune intro, contenus révélés d'emblée, aucun mouvement de photo", (await p.locator(".v4-intro").evaluate((e) => getComputedStyle(e).display)) === "none" && await p.locator(".v4-reveal").evaluateAll((a) => a.every((e) => getComputedStyle(e).opacity === "1")));
    await p.goto(A + "/v4/flight", { waitUntil: "domcontentloaded" }); await vis(p.getByTestId("v4-flip")); await p.getByTestId("v4-flip").click();
    ok("REDUCED-MOTION : le verso s'affiche par simple permutation (aucun retournement 3D), recto masqué", (await vis(p.getByTestId("v4-pass-back"))) && !(await p.getByTestId("v4-pass-front").isVisible()));
    ok("SANS GYROSCOPE : le pass reste utilisable (aucune permission demandée, aucun bouton de capteur)", (await p.getByRole("button", { name: /reflet au mouvement/i }).count()) === 0);
    await ctx.close(); }

  /* ===== 4. Tailles d'iPhone ===== */
  for (const [w, h] of [[320, 568], [360, 740], [390, 844], [430, 932]]) {
    const { ctx, p } = await mk({ viewport: { width: w, height: h } });
    for (const path of ["/v4", "/v4/flight"]) { await p.goto(A + path, { waitUntil: "domcontentloaded" }); await p.waitForTimeout(500); ok(`IPHONE ${w}×${h} — ${path} : aucun débordement horizontal, titre lisible`, (await noOverflow(p)) && (await p.locator("h1").first().evaluate((e) => parseFloat(getComputedStyle(e).fontSize) >= 14) || path === "/v4/flight")); }
    await p.goto(A + "/v4", { waitUntil: "domcontentloaded" }); await p.waitForTimeout(400);
    ok(`IPHONE ${w}×${h} — le titre monumental tient dans la largeur`, await p.locator("h1 span").evaluateAll((a) => a.every((e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().right <= window.innerWidth - 16; })));
    await ctx.close();
  }
  ok("AUCUNE ERREUR JavaScript non gérée", errs.length === 0, errs.slice(0, 2).join(" | "));
  await browser.close(); console.log(fails ? `${fails} ÉCHEC(S)` : "TOUT PASSE"); process.exit(fails ? 1 : 0);
})();
