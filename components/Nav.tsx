"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ThemeToggle } from "@/components/ThemeToggle";
import { QuickSearch } from "@/components/QuickSearch";
import { useLang } from "@/components/LanguageProvider";
import { useEdition, type TournamentEdition } from "@/components/EditionProvider";
import { getDesktopLinks, getPrimaryLinks, getSecondaryLinks, isActive } from "@/lib/navLinks";
import { WWC2027_META, WWC2027_QUALIFIED_TEAMS } from "@/lib/wwc2027/data";
import { getWwcCopy } from "@/lib/wwc2027/i18n";
import { extractLangFromPathname, localizedWwcHref, stripLangPrefix } from "@/lib/wwc2027/multilingualSeo";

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
    case "/womens-world-cup-2027/schedule":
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
    case "/womens-world-cup-2027/teams":
      return (
        <svg {...common} xmlns="http://www.w3.org/2000/svg">
          <path d="M12 3l8 3v5c0 4.5-3 8-8 10-5-2-8-5.5-8-10V6z" />
        </svg>
      );
    case "/bracket":
    case "/womens-world-cup-2027/bracket":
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
    case "/womens-world-cup-2027/groups":
      return (
        <svg {...common} xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      );
    case "/womens-world-cup-2027/draw":
      return (
        <svg {...common} xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      );
    case "/womens-world-cup-2027/stadiums":
      return (
        <svg {...common} xmlns="http://www.w3.org/2000/svg">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case "/womens-world-cup-2027/tickets":
      return (
        <svg {...common} xmlns="http://www.w3.org/2000/svg">
          <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
          <path d="M13 5v2M13 17v2M13 11v2" />
        </svg>
      );
    case "/womens-world-cup-2027/how-to-watch":
      return (
        <svg {...common} xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="m17 2-5 5-5-5" />
        </svg>
      );
    default:
      return null;
  }
}

function EditionToggle({
  edition,
  onSelect,
  label2027,
  label2026,
  compact = false,
}: {
  edition: TournamentEdition;
  onSelect: (next: TournamentEdition) => void;
  label2027: string;
  label2026: string;
  compact?: boolean;
}) {
  return (
    <div
      role="group"
      aria-label="Tournament edition"
      className={`inline-flex shrink-0 items-center rounded-md border border-line bg-surfaceRaised p-0.5 ${
        compact ? "gap-0.5" : "gap-0.5"
      }`}
    >
      <button
        type="button"
        aria-pressed={edition === "2027"}
        title={label2027}
        onClick={() => onSelect("2027")}
        className={`whitespace-nowrap rounded font-heading font-extrabold uppercase tracking-wider transition ${
          compact ? "px-1.5 py-0.5 text-[9.5px]" : "px-2 py-1 text-[10.5px] xl:px-2.5 xl:text-[11px]"
        } ${
          edition === "2027"
            ? "bg-accent text-onAccent shadow-sm"
            : "text-muted hover:text-ink"
        }`}
      >
        {compact ? "2027 W" : label2027}
      </button>
      <button
        type="button"
        aria-pressed={edition === "2026"}
        title={label2026}
        onClick={() => onSelect("2026")}
        className={`whitespace-nowrap rounded font-heading font-extrabold uppercase tracking-wider transition ${
          compact ? "px-1.5 py-0.5 text-[9.5px]" : "px-2 py-1 text-[10.5px] xl:px-2.5 xl:text-[11px]"
        } ${
          edition === "2026"
            ? "bg-accent text-onAccent shadow-sm"
            : "text-muted hover:text-ink"
        }`}
      >
        {compact ? "2026 M" : label2026}
      </button>
    </div>
  );
}

function MobileDrawer({
  open,
  onClose,
  pathname,
  lang,
  t,
  isTournamentComplete,
  edition,
  onSwitchEdition,
  label2027,
  label2026,
  wwcLinks,
  showWinnersHistoryLink,
  vaultLinks,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
  lang: string;
  t: (key: string) => string;
  isTournamentComplete: boolean;
  edition: TournamentEdition;
  onSwitchEdition: (next: TournamentEdition) => void;
  label2027: string;
  label2026: string;
  wwcLinks: { href: string; label: string }[];
  showWinnersHistoryLink: boolean;
  vaultLinks: { href: string; label: string }[];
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

  const secondary2026 = getSecondaryLinks(isTournamentComplete);
  const drawer2026Links = [
    ...vaultLinks,
    ...secondary2026
      .filter((s) => !vaultLinks.some((v) => v.href === s.href))
      .map((s) => ({
        href: s.href,
        label: lang === "en" ? (s.label ?? t(s.key)) : t(s.key),
      })),
  ];

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={t("nav_more")}>
      <button
        type="button"
        aria-label={t("nav_more")}
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 h-full w-full bg-black/60"
      />
      <div
        ref={panelRef}
        className="absolute end-0 top-0 flex h-full w-72 max-w-[85vw] flex-col overflow-y-auto border-s border-line bg-surface shadow-2xl"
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

        {/* Edition switcher + mobile search inside mobile drawer */}
        <div className="space-y-2.5 border-b border-line px-4 py-3">
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              aria-pressed={edition === "2027"}
              onClick={() => {
                onSwitchEdition("2027");
                onClose();
              }}
              className={`min-h-[40px] rounded-md px-2 font-heading text-xs font-extrabold uppercase tracking-wider transition ${
                edition === "2027"
                  ? "bg-accent text-onAccent"
                  : "border border-line bg-surfaceRaised text-muted hover:text-ink"
              }`}
            >
              {label2027}
            </button>
            <button
              type="button"
              aria-pressed={edition === "2026"}
              onClick={() => {
                onSwitchEdition("2026");
                onClose();
              }}
              className={`min-h-[40px] rounded-md px-2 font-heading text-xs font-extrabold uppercase tracking-wider transition ${
                edition === "2026"
                  ? "bg-accent text-onAccent"
                  : "border border-line bg-surfaceRaised text-muted hover:text-ink"
              }`}
            >
              {label2026}
            </button>
          </div>
          <QuickSearch fullWidth />
        </div>

        <nav aria-label="Secondary" className="flex flex-col gap-1 px-3 py-3">
          {edition === "2027" ? (
            <>
              {wwcLinks.map((l) => {
                const active = pathname === l.href;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-[44px] items-center rounded-lg px-4 font-heading text-sm font-bold uppercase tracking-wide transition ${
                      active ? "bg-accent text-onAccent" : "text-muted hover:bg-hover hover:text-ink"
                    }`}
                  >
                    {l.label}
                  </Link>
                );
              })}
              {showWinnersHistoryLink && (
                <Link
                  href="/womens-world-cup-2027/winners-history"
                  onClick={onClose}
                  aria-current={pathname === "/womens-world-cup-2027/winners-history" ? "page" : undefined}
                  className={`flex min-h-[44px] items-center rounded-lg px-4 font-heading text-sm font-bold uppercase tracking-wide transition ${
                    pathname === "/womens-world-cup-2027/winners-history"
                      ? "bg-accent text-onAccent"
                      : "text-muted hover:bg-hover hover:text-ink"
                  }`}
                >
                  Winners &amp; History (1991–2027)
                </Link>
              )}
              <div className="my-2 border-t border-line" />
              <Link
                href="/world-cup-2026"
                onClick={onClose}
                className="flex min-h-[44px] items-center rounded-lg px-4 font-heading text-sm font-bold uppercase tracking-wide text-muted transition hover:bg-hover hover:text-ink"
              >
                {t("nav_archive")}
              </Link>
              <Link
                href="/faq"
                onClick={onClose}
                className="flex min-h-[44px] items-center rounded-lg px-4 font-heading text-sm font-bold uppercase tracking-wide text-muted transition hover:bg-hover hover:text-ink"
              >
                FAQ
              </Link>
              <Link
                href="/quiz"
                onClick={onClose}
                className="flex min-h-[44px] items-center rounded-lg px-4 font-heading text-sm font-bold uppercase tracking-wide text-muted transition hover:bg-hover hover:text-ink"
              >
                {t("nav_quiz")}
              </Link>
              <Link
                href="/about"
                onClick={onClose}
                className="flex min-h-[44px] items-center rounded-lg px-4 font-heading text-sm font-bold uppercase tracking-wide text-muted transition hover:bg-hover hover:text-ink"
              >
                {t("nav_about")}
              </Link>
            </>
          ) : (
            <>
              {drawer2026Links.map((l) => {
                const active = isActive(pathname, l.href);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-[44px] items-center rounded-lg px-4 font-heading text-sm font-bold uppercase tracking-wide transition ${
                      active ? "bg-accent text-onAccent" : "text-muted hover:bg-hover hover:text-ink"
                    }`}
                  >
                    {l.label}
                  </Link>
                );
              })}
              <Link
                href="/faq"
                onClick={onClose}
                aria-current={isActive(pathname, "/faq") ? "page" : undefined}
                className={`flex min-h-[44px] items-center rounded-lg px-4 font-heading text-sm font-bold uppercase tracking-wide transition ${
                  isActive(pathname, "/faq") ? "bg-accent text-onAccent" : "text-muted hover:bg-hover hover:text-ink"
                }`}
              >
                FAQ
              </Link>
            </>
          )}
        </nav>
      </div>
    </div>
  );
}

export function Nav({ isTournamentComplete }: { isTournamentComplete: boolean }) {
  const { lang, t } = useLang();
  const wwc = getWwcCopy(lang);
  const pathname = usePathname() || "/";
  const { edition, switchEdition } = useEdition();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const navText = useCallback(
    (l: { key: string; label?: string }) => (lang === "en" ? (l.label ?? t(l.key)) : t(l.key)),
    [lang, t],
  );

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const confirmedCount = WWC2027_QUALIFIED_TEAMS.length;
  const EDITION_LABELS: Record<string, { w2027: string; m2026: string }> = {
    en: { w2027: "2027 Women's", m2026: "2026 Men's" },
    tr: { w2027: "2027 Kadınlar", m2026: "2026 Erkekler" },
    es: { w2027: "2027 Femenino", m2026: "2026 Masculino" },
    fr: { w2027: "2027 Féminine", m2026: "2026 Masculine" },
    de: { w2027: "2027 Frauen", m2026: "2026 Männer" },
    pt: { w2027: "2027 Feminina", m2026: "2026 Masculina" },
    ar: { w2027: "2027 سيدات", m2026: "2026 رجال" },
    ja: { w2027: "2027女子", m2026: "2026男子" },
  };
  const label2027 = EDITION_LABELS[lang]?.w2027 ?? "2027 Women's";
  const label2026 = EDITION_LABELS[lang]?.m2026 ?? "2026 Men's";
  const routeLang = extractLangFromPathname(pathname);
  const strippedPathname = stripLangPrefix(pathname);

  // Pure 2027 edition links — preserve localized prefix when browsing /[lang]/womens-world-cup-2027*.
  const wwcAllLinks = [
    { basePath: "/womens-world-cup-2027" as const, label: wwc.subOverview },
    { basePath: "/womens-world-cup-2027/schedule" as const, label: wwc.subSchedule },
    { basePath: "/womens-world-cup-2027/groups" as const, label: wwc.subGroups },
    { basePath: "/womens-world-cup-2027/bracket" as const, label: wwc.subBracket },
    { basePath: "/womens-world-cup-2027/teams" as const, label: wwc.subTeams(confirmedCount, WWC2027_META.totalTeams) },
    { basePath: "/womens-world-cup-2027/how-to-watch" as const, label: wwc.subWatch },
    { basePath: "/womens-world-cup-2027/tickets" as const, label: wwc.subTickets },
    { basePath: "/womens-world-cup-2027/stadiums" as const, label: wwc.subStadiums },
    { basePath: "/womens-world-cup-2027/draw" as const, label: wwc.subDraw },
  ].map((item) => ({
    href: routeLang ? localizedWwcHref(item.basePath, routeLang) : item.basePath,
    basePath: item.basePath,
    label: item.label,
  }));

  // Desktop top bar shows 7 core routes at 1024px+ and surfaces 8 Stadiums at xl (1280px+); Dec 11 Draw remains in drawer, footer & hub.
  const wwcDesktopLinks = wwcAllLinks.filter((l) => l.basePath !== "/womens-world-cup-2027/draw");

  // Pure 2026 edition links — excludes 2027 link because the Edition Toggle already switches editions cleanly.
  const vaultDesktopLinks = getDesktopLinks(isTournamentComplete).filter(
    (l) => l.href !== "/womens-world-cup-2027",
  );

  const isMoreActive =
    edition === "2027"
      ? strippedPathname === "/womens-world-cup-2027/stadiums" ||
        strippedPathname === "/womens-world-cup-2027/draw" ||
        strippedPathname === "/womens-world-cup-2027/winners-history"
      : isActive(pathname, "/schedule") ||
        isActive(pathname, "/world-cup-schedule-local-time") ||
        isActive(pathname, "/matchday-hub") ||
        isActive(pathname, "/quiz") ||
        isActive(pathname, "/about") ||
        isActive(pathname, "/faq");

  // Mobile 4-slot primary bar — Overview, Schedule, Groups, Bracket.
  const mobilePrimary2027 = wwcAllLinks.slice(0, 4);

  const mobilePrimary2026 = getPrimaryLinks(isTournamentComplete).map((l) =>
    l.href === "/womens-world-cup-2027"
      ? { href: "/bracket", label: navText({ key: "nav_bracket" }) }
      : { href: l.href, label: navText(l) },
  );

  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-accent bg-header">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-1 px-2 sm:gap-4 sm:px-4">
        <div className="flex min-w-0 items-center gap-1 sm:gap-3 lg:gap-3.5 xl:gap-4">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-1.5"
            onClick={() => {
              closeMenu();
              if (pathname === "/" && edition !== "2027") {
                switchEdition("2027");
              }
            }}
          >
            <span className="whitespace-nowrap font-heading text-[12.5px] font-extrabold tracking-tight text-ink sm:text-lg xl:text-xl">
              WorldCupMatchDay
            </span>
          </Link>

          {/* Desktop Edition Toggle (2027 Brazil | 2026 Vault) */}
          <div className="hidden sm:block">
            <EditionToggle
              edition={edition}
              onSelect={switchEdition}
              label2027={label2027}
              label2026={label2026}
            />
          </div>

          {/* Compact Mobile Edition Toggle (2027 | 2026) */}
          <div className="sm:hidden">
            <EditionToggle
              edition={edition}
              onSelect={switchEdition}
              label2027={label2027}
              label2026={label2026}
              compact
            />
          </div>

          {/* Contextual Desktop Nav — strictly scoped to the active edition; responsive progressive visibility prevents header overflow */}
          <nav
            aria-label={edition === "2027" ? "2027 Women's World Cup" : "2026 World Cup Vault"}
            className="hidden min-w-0 items-center gap-0.5 border-s border-line ps-3 lg:flex xl:gap-1 xl:ps-3.5"
          >
            {edition === "2027"
              ? wwcDesktopLinks.map((l, idx) => {
                  const active =
                    strippedPathname === l.basePath ||
                    (pathname === "/" && l.basePath === "/womens-world-cup-2027");
                  const visClass =
                    idx < 4
                      ? "inline-flex "
                      : idx < 7
                        ? "hidden xl:inline-flex "
                        : "hidden 2xl:inline-flex ";
                  return (
                    <Link
                      key={l.href}
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      className={`${visClass}whitespace-nowrap rounded px-1.5 py-1.5 font-heading text-[12px] font-bold uppercase tracking-wide transition xl:px-2 xl:text-[12.5px] ${
                        active
                          ? "bg-accent text-onAccent"
                          : "text-muted hover:bg-hover hover:text-ink"
                      }`}
                    >
                      {l.label}
                    </Link>
                  );
                })
              : vaultDesktopLinks.map((l, idx) => {
                  const active =
                    isActive(pathname, l.href) ||
                    (pathname === "/" && l.href === "/world-cup-2026");
                  const visClass =
                    idx < 4
                      ? "inline-flex "
                      : idx < 7
                        ? "hidden xl:inline-flex "
                        : "hidden 2xl:inline-flex ";
                  return (
                    <Link
                      key={l.href}
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      className={`${visClass}whitespace-nowrap rounded px-1.5 py-1.5 font-heading text-[12px] font-bold uppercase tracking-wide transition xl:px-2 xl:text-[12.5px] ${
                        active
                          ? "bg-accent text-onAccent"
                          : "text-muted hover:bg-hover hover:text-ink"
                      }`}
                    >
                      {navText(l)}
                    </Link>
                  );
                })}
            <button
              type="button"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded px-1.5 py-1.5 font-heading text-[12px] font-bold uppercase tracking-wide transition xl:px-2 xl:text-[12.5px] ${
                menuOpen || isMoreActive
                  ? "bg-accent text-onAccent"
                  : "text-muted hover:bg-hover hover:text-ink"
              }`}
            >
              <span>{t("nav_more")}</span>
              <span aria-hidden="true" className="text-[10px] leading-none">
                ▾
              </span>
            </button>
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <div className="hidden sm:block">
            <QuickSearch />
          </div>
          <ThemeToggle />
          <LanguageSwitcher />
          {/* Hamburger button — mobile only */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center rounded border border-line bg-hover text-ink transition hover:border-lineStrong sm:h-10 sm:w-10 lg:hidden"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden>
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Persistent mobile primary nav — scoped strictly to the active edition */}
      <nav aria-label="Primary" className="border-t border-line bg-header lg:hidden">
        <div className="mx-auto grid max-w-7xl grid-cols-4">
          {(edition === "2027" ? mobilePrimary2027 : mobilePrimary2026).map((l) => {
            const baseHref = stripLangPrefix(l.href);
            const active =
              edition === "2027"
                ? strippedPathname === baseHref || (pathname === "/" && baseHref === "/womens-world-cup-2027")
                : isActive(pathname, l.href) || (pathname === "/" && l.href === "/world-cup-2026");
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 px-1 py-1.5 font-heading text-[11px] font-bold uppercase tracking-wide transition ${
                  active ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                <PrimaryIcon href={baseHref} />
                <span className="w-full truncate text-center">{l.label}</span>
                <span
                  aria-hidden
                  className={`h-0.5 w-6 rounded-full ${active ? "bg-accent" : "bg-transparent"}`}
                />
              </Link>
            );
          })}
        </div>
      </nav>

      <MobileDrawer
        open={menuOpen}
        onClose={closeMenu}
        pathname={pathname}
        lang={lang}
        t={t}
        isTournamentComplete={isTournamentComplete}
        edition={edition}
        onSwitchEdition={switchEdition}
        label2027={label2027}
        label2026={label2026}
        wwcLinks={wwcAllLinks}
        showWinnersHistoryLink={!routeLang && lang === "en"}
        vaultLinks={vaultDesktopLinks.map((l) => ({ href: l.href, label: navText(l) }))}
      />
    </header>
  );
}
