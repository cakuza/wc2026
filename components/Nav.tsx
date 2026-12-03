"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useLang } from "@/components/LanguageProvider";
import { getDesktopLinks, getPrimaryLinks, getSecondaryLinks, isActive } from "@/lib/navLinks";
import { getTodayHref } from "@/lib/todaySelection";
import { useTimezone } from "@/components/TimezoneProvider";

function PrimaryIcon({ href }: { href: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-5 w-5",
    "aria-hidden": true,
  };
  switch (href) {
    case "/today":
      return (
        <svg {...common} xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      );
    case "/schedule":
      return (
        <svg {...common} xmlns="http://www.w3.org/2000/svg">
          <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
        </svg>
      );
    case "/groups":
      return (
        <svg {...common} xmlns="http://www.w3.org/2000/svg">
          <path d="M3 3v18h18" />
          <rect x="7" y="11" width="3" height="6" />
          <rect x="13" y="7" width="3" height="10" />
        </svg>
      );
    case "/teams":
      return (
        <svg {...common} xmlns="http://www.w3.org/2000/svg">
          <path d="M12 3l8 3v5c0 4.5-3 8-8 10-5-2-8-5.5-8-10V6z" />
        </svg>
      );
    case "/bracket":
      return (
        <svg {...common} xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="3" width="6" height="4" rx="1" />
          <rect x="2" y="10" width="6" height="4" rx="1" />
          <rect x="2" y="17" width="6" height="4" rx="1" />
          <rect x="16" y="6" width="6" height="4" rx="1" />
          <rect x="16" y="14" width="6" height="4" rx="1" />
          <path d="M8 5h2v12H8" />
          <path d="M10 11h4" />
          <path d="M14 8h2" />
          <path d="M14 16h2" />
        </svg>
      );
    case "/world-cup-2026":
      return (
        <svg {...common} xmlns="http://www.w3.org/2000/svg">
          <path d="M8 21h8M12 17v4M6 4h12v3a6 6 0 0 1-12 0V4z" />
          <path d="M6 5H3a3 3 0 0 0 3 5M18 5h3a3 3 0 0 1-3 5" />
        </svg>
      );
    case "/world-cup-2026/results":
      return (
        <svg {...common} xmlns="http://www.w3.org/2000/svg">
          <path d="M9 11l2 2 4-4M4 4h16v16H4z" />
        </svg>
      );
    case "/stats":
      return (
        <svg {...common} xmlns="http://www.w3.org/2000/svg">
          <path d="M4 20h16M7 20v-7M12 20V7M17 20v-4" />
        </svg>
      );
    case "/womens-world-cup-2027":
      return (
        <svg {...common} xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18" />
        </svg>
      );
    default:
      return null;
  }
}

function MobileDrawer({
  open,
  onClose,
  pathname,
  lang,
  t,
  todayHref,
  isTournamentComplete,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
  lang: string;
  t: (key: string) => string;
  todayHref: string;
  isTournamentComplete: boolean;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    restoreFocusRef.current = (document.activeElement as HTMLElement) ?? null;
    const panel = panelRef.current;
    const getFocusable = () =>
      panel
        ? Array.from(
            panel.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
          )
        : [];

    getFocusable()[0]?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const items = getFocusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      restoreFocusRef.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label={t("nav_more")}>
      <button
        type="button"
        aria-label={t("nav_more")}
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 h-full w-full bg-black/60"
      />
      <div
        ref={panelRef}
        className="absolute right-0 top-0 flex h-full w-72 max-w-[85vw] flex-col overflow-y-auto border-l border-line bg-surface shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <span className="font-heading text-sm font-extrabold uppercase tracking-wide text-ink">
            {t("nav_more")}
          </span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center rounded border border-line bg-hover text-ink transition hover:border-lineStrong"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden>
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav aria-label="Secondary" className="flex flex-col gap-1 px-3 py-3">
          {getSecondaryLinks(isTournamentComplete).map((l) => {
            const actualHref = l.href;
            const active = isActive(pathname, l.href);
            return (
              <Link
                key={l.href}
                href={actualHref}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-[44px] items-center rounded-lg px-4 font-heading text-sm font-bold uppercase tracking-wide transition ${
                  active ? "bg-accent text-onAccent" : "text-muted hover:bg-hover hover:text-ink"
                }`}
              >
                {lang === "en" ? (l.label ?? t(l.key)) : t(l.key)}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export function Nav({ isTournamentComplete }: { isTournamentComplete: boolean }) {
  const { lang, t } = useLang();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const navText = useCallback(
    (l: { key: string; label?: string }) => (lang === "en" ? (l.label ?? t(l.key)) : t(l.key)),
    [lang, t],
  );

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const { timeZone } = useTimezone();
  const tz = timeZone || "UTC";
  const todayHref = getTodayHref(tz);
  const isWwc2027Route = pathname?.startsWith("/womens-world-cup-2027") ?? false;

  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-accent bg-header">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-1.5 px-3 sm:gap-4 sm:px-4">
        <div className="flex min-w-0 items-center gap-6">
          <Link href="/" className="flex min-w-0 items-center gap-1.5 sm:gap-2" onClick={closeMenu}>
            <span className="truncate font-heading text-[15px] font-extrabold tracking-tight text-ink sm:text-xl">WorldCupMatchDay</span>
            {isWwc2027Route ? (
              <span className="shrink-0 font-sans text-[10px] font-black tracking-wider bg-accent text-onAccent px-1.5 py-0.5 rounded sm:text-[11px] sm:tracking-widest">2027</span>
            ) : (
              <span className="shrink-0 font-sans text-[10px] font-black tracking-wider bg-red-600 text-white px-1.5 py-0.5 rounded sm:text-[11px] sm:tracking-widest">2026</span>
            )}
          </Link>
          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {getDesktopLinks(isTournamentComplete).map((l) => {
              const actualHref = l.href;
              const active = isActive(pathname, l.href);
              const isWwc2027 = l.href === "/womens-world-cup-2027";
              return (
                <span key={l.href} className="inline-flex items-center">
                  {isWwc2027 ? (
                    <span className="mx-1.5 h-4 w-px bg-lineStrong" aria-hidden="true" />
                  ) : null}
                  <Link
                    href={actualHref}
                    aria-current={active ? "page" : undefined}
                    className={`whitespace-nowrap rounded px-2.5 py-2 font-heading text-sm font-bold uppercase tracking-wide transition ${
                      active
                        ? "bg-accent text-onAccent"
                        : isWwc2027
                          ? "border border-accent/60 text-accentText hover:bg-hover hover:text-ink"
                          : "text-muted hover:bg-hover hover:text-ink"
                    }`}
                  >
                    {navText(l)}
                  </Link>
                </span>
              );
            })}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <ThemeToggle />
          <LanguageSwitcher />
          {/* Hamburger button — mobile only, opens the secondary drawer */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="flex h-11 w-11 items-center justify-center rounded border border-line bg-hover text-ink transition hover:border-lineStrong lg:hidden"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden>
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Persistent mobile primary nav — visible without opening any menu */}
      <nav aria-label="Primary" className="border-t border-line bg-header lg:hidden">
        <div className="mx-auto grid max-w-7xl grid-cols-4">
          {getPrimaryLinks(isTournamentComplete).map((l) => {
            const actualHref = l.href;
            const active = isActive(pathname, l.href);
            return (
              <Link
                key={l.href}
                href={actualHref}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 px-1 py-1.5 font-heading text-[11px] font-bold uppercase tracking-wide transition ${
                  active
                    ? "text-ink"
                    : "text-muted hover:text-ink"
                }`}
              >
                <PrimaryIcon href={l.href} />
                <span className="w-full truncate text-center">{navText(l)}</span>
                <span
                  aria-hidden
                  className={`h-0.5 w-6 rounded-full ${active ? "bg-accent" : "bg-transparent"}`}
                />
              </Link>
            );
          })}
        </div>
      </nav>

      <MobileDrawer open={menuOpen} onClose={closeMenu} pathname={pathname} lang={lang} t={t} todayHref={todayHref} isTournamentComplete={isTournamentComplete} />
    </header>
  );
}
