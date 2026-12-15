"use client";
import { useRouter } from "next/navigation";
import { toV4 } from "@/lib/v4/bridge";

/**
 * PONT V3 → V4. Les écrans fonctionnels hérités (profil CLUB, annuaire, souvenirs, messages, SKYLINE SOUND) contiennent des liens `/v3/...`.
 * À l'intérieur de V4, un clic sur un tel lien est redirigé (en capture, avant Next) vers l'équivalent `/v4/...` SI cet équivalent existe : l'utilisateur
 * ne quitte jamais le cadre V4. Les liens restent de VRAIS `<a href="/v3/...">` : sans JavaScript ou clic modifié (nouvel onglet), ils fonctionnent à l'identique.
 * Hors liste (connexion, compte, profil, inscription) : navigation normale.
 */
export function LinkBridge({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  return (
    <div onClickCapture={(e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest?.("a[href]") as HTMLAnchorElement | null; if (!a || a.target === "_blank") return;
      const href = a.getAttribute("href") ?? ""; const to = href.startsWith("/") ? toV4(href) : null; if (!to) return;
      e.preventDefault(); e.stopPropagation(); router.push(to);
    }}>{children}</div>
  );
}
