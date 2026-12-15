"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Wordmark } from "@/components/ui/Wordmark";
import { useEmailCodeLogin } from "@/lib/auth/useEmailCodeLogin";
import { safeParticipantNext } from "@/lib/participant/paths";
import { rememberSpace } from "@/lib/space";
import { cn } from "@/lib/cn";
import "@/app/v4/v4.css";

const field = "mt-1 min-h-14 w-full rounded-none border-0 border-b border-[var(--v4-rule-strong)] bg-transparent px-0 text-[1.15rem] outline-none transition-colors focus:border-sky";
const btn = "v4-press inline-flex min-h-14 w-full items-center justify-center rounded-none px-6 font-mono text-[0.78rem] uppercase tracking-[0.16em] disabled:opacity-40";
const label = "font-mono text-[0.75rem] uppercase tracking-[0.16em] text-cloud/72";

/**
 * Connexion PARTICIPANTS : même mécanisme que STAFF HQ (code à 6 chiffres reçu par e-mail ; lien magique aussi accepté). Aucun mot de passe.
 * Aucun compte n'est créé ici : la connexion ne crée jamais de compte (l'inscription est un parcours séparé, avec CGU, majorité et CAPTCHA). Messages neutres (jamais d'indice sur l'existence d'une adresse).
 */
export function ParticipantLogin({ signupEnabled = false }: { signupEnabled?: boolean }) {
  const q = useSearchParams(); const next = safeParticipantNext(q.get("next"));
  const denied = q.get("denied") === "1"; const failed = q.get("error") === "1";
  const { email, setEmail, code, setCode, step, busy, msg, err, cool, send, verify, changeEmail } = useEmailCodeLogin({ next, onVerified: () => { rememberSpace("members"); window.location.assign(next); } });
  return (
    <main className="v4 relative mx-auto min-h-dvh w-full max-w-[480px] px-5 pb-12 pt-[calc(var(--safe-top)+2rem)]">
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-[calc(var(--safe-top)+4.6rem)] h-px origin-left bg-gradient-to-r from-cloud/60 via-sky/60 to-transparent" style={{ animation: "v4-horizon 700ms var(--v4-ease) both" }} />
      <Wordmark />
      <p className="v4-label mt-14 text-sky">Mon espace</p>
      <h1 className="v4-mega mt-3" style={{ fontSize: "clamp(1.7rem, 9.4vw, 2.9rem)" }}>Connexion</h1>
      <p className="mt-4 max-w-[34ch] text-[1.02rem] leading-snug text-cloud/85">Connectez-vous avec votre adresse e-mail. Aucun mot de passe : un code vous est envoyé.</p>

      {denied && <p role="alert" className="mt-6 rounded-[8px] border border-sunset/60 p-4 text-[0.95rem] leading-snug">Ce compte n&apos;a pas accès à l&apos;espace participants (inscription non terminée ou compte désactivé). Terminez votre inscription ou contactez l&apos;organisation SKYLINE.</p>}
      {failed && <p role="alert" className="mt-6 rounded-[8px] border border-sunset/60 p-4 text-[0.95rem] leading-snug">Le lien de connexion est invalide ou expiré. Demandez un nouveau code.</p>}

      {step === "email" ? (
        <form onSubmit={send} noValidate className="mt-8">
          <label htmlFor="login-email" className={label}>Adresse e-mail</label>
          <input id="login-email" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!err} aria-describedby={err ? "login-err" : undefined} className={field} />
          {err && <p id="login-err" role="alert" className="mt-2 text-[0.9rem] text-sunset">{err}</p>}
          <button type="submit" disabled={busy} className={cn(btn, "mt-5 bg-cloud text-jet")}>{busy ? "Envoi…" : "Recevoir un code"}</button>
        </form>
      ) : (
        <form onSubmit={verify} noValidate className="mt-8">
          {msg && <p role="status" className="mb-4 text-[0.95rem] leading-snug text-cloud/85">{msg}</p>}
          <label htmlFor="login-code" className={label}>Code reçu</label>
          <input id="login-code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]*" maxLength={10} value={code} onChange={(e) => setCode(e.target.value)} aria-invalid={!!err} aria-describedby={err ? "login-err" : undefined} className={cn(field, "tracking-[0.3em]")} />
          {err && <p id="login-err" role="alert" className="mt-2 text-[0.9rem] text-sunset">{err}</p>}
          <button type="submit" disabled={busy} className={cn(btn, "mt-5 bg-cloud text-jet")}>{busy ? "Vérification…" : "Se connecter"}</button>
          <div className="mt-4 flex items-center justify-between gap-3">
            <button type="button" onClick={() => send()} disabled={busy || cool > 0} className="min-h-11 font-mono text-[0.75rem] uppercase tracking-[0.14em] text-sky underline underline-offset-4 disabled:opacity-40 disabled:no-underline">{cool > 0 ? `Renvoyer le code (${cool} s)` : "Renvoyer le code"}</button>
            <button type="button" onClick={changeEmail} className="min-h-11 font-mono text-[0.75rem] uppercase tracking-[0.14em] text-dim underline underline-offset-4">Changer d&apos;adresse</button>
          </div>
          <p className="mt-3 text-[0.82rem] leading-snug text-dim">Code perdu ou expiré ? Demandez-en un nouveau : c&apos;est ainsi que l&apos;accès se récupère. Vous pouvez aussi ouvrir le lien reçu par e-mail. Dans l&apos;application installée sur l&apos;écran d&apos;accueil, saisissez le code.</p>
        </form>
      )}

      {denied && signupEnabled && <Link href="/v3/signup/complete" data-testid="finish-signup" className={cn(btn, "mt-6 bg-cloud text-jet")}>Terminer mon inscription</Link>}
      {denied && <form method="post" action="/auth/signout" className="mt-6"><input type="hidden" name="to" value="/v3/login" /><button type="submit" className="min-h-11 font-mono text-[0.75rem] uppercase tracking-[0.14em] text-dim underline underline-offset-4">Se déconnecter</button></form>}
      {signupEnabled ? <div className="mt-8 border-t border-line pt-6" data-testid="signup-cta"><p className="text-[0.95rem] text-cloud/85">Nouveau sur SKYLINE ?</p><Link href="/v3/signup" data-testid="signup-link" className={cn(btn, "mt-3 border border-silver/45")}>Créer un compte</Link></div> : <p className="mt-8 border-t border-line pt-6 text-[0.88rem] leading-snug text-dim" data-testid="signup-closed">L&apos;inscription n&apos;est pas encore ouverte. Revenez bientôt.</p>}
      <Link href="/v3" className="mt-2 inline-flex min-h-11 items-center font-mono text-[0.78rem] uppercase tracking-[0.16em] text-sky">Retour à l&apos;application →</Link>
    </main>
  );
}
