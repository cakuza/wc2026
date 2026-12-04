"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { stripLangPrefix } from "@/lib/wwc2027/multilingualSeo";

export type TournamentEdition = "2027" | "2026";

const NEUTRAL_PATHS = new Set([
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/faq",
  "/editorial-policy",
  "/corrections-policy",
]);

function routeEdition(pathname: string | null): TournamentEdition | "home" | "neutral" {
  if (!pathname || pathname === "/") return "home";
  const stripped = stripLangPrefix(pathname);
  if (stripped.startsWith("/womens-world-cup-2027")) return "2027";
  if (NEUTRAL_PATHS.has(stripped)) return "neutral";
  return "2026";
}

interface EditionContextValue {
  edition: TournamentEdition;
  isHome: boolean;
  switchEdition: (next: TournamentEdition) => void;
}

const EditionContext = createContext<EditionContextValue>({
  edition: "2027",
  isHome: true,
  switchEdition: () => {},
});

export function EditionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [preferredEdition, setPreferredEdition] = useState<TournamentEdition>("2027");

  const mode = routeEdition(pathname);

  // Respect #2026 or ?edition=2026 deep links on "/" (client-only after hydration).
  useEffect(() => {
    if (mode !== "home") return;
    const readFromUrl = () => {
      try {
        const hash = window.location.hash.toLowerCase();
        const params = new URLSearchParams(window.location.search);
        if (hash === "#2026" || params.get("edition") === "2026") {
          setPreferredEdition("2026");
        } else if (hash === "#2027" || params.get("edition") === "2027") {
          setPreferredEdition("2027");
        }
      } catch {
        // ignore URL parse errors
      }
    };
    readFromUrl();
    window.addEventListener("hashchange", readFromUrl);
    return () => window.removeEventListener("hashchange", readFromUrl);
  }, [mode]);

  // Keep preferredEdition synced whenever the user lands directly on a 2027 or 2026 route.
  useEffect(() => {
    if (mode === "2027" || mode === "2026") {
      setPreferredEdition(mode);
    }
  }, [mode]);

  const edition: TournamentEdition =
    mode === "2027" ? "2027" : mode === "2026" ? "2026" : preferredEdition;

  const switchEdition = useCallback(
    (next: TournamentEdition) => {
      setPreferredEdition(next);
      if (mode === "home") {
        try {
          const targetUrl = next === "2026" ? "/#2026" : "/";
          window.history.replaceState(null, "", targetUrl);
          window.scrollTo({ top: 0, behavior: "smooth" });
        } catch {
          // ignore history errors
        }
        return;
      }
      if (next === "2027") {
        router.push("/");
      } else {
        router.push("/world-cup-2026");
      }
    },
    [mode, router],
  );

  const value = useMemo<EditionContextValue>(
    () => ({ edition, isHome: mode === "home", switchEdition }),
    [edition, mode, switchEdition],
  );

  return <EditionContext.Provider value={value}>{children}</EditionContext.Provider>;
}

export function useEdition(): EditionContextValue {
  return useContext(EditionContext);
}
