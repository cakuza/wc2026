"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/components/LanguageProvider";
import { WWC2027_META, WWC2027_QUALIFIED_TEAMS } from "@/lib/wwc2027/data";
import { getWwcCopy } from "@/lib/wwc2027/i18n";

export function WwcSubnav() {
  const pathname = usePathname() || "/womens-world-cup-2027";
  const { lang } = useLang();
  const wwc = getWwcCopy(lang);
  const confirmedCount = WWC2027_QUALIFIED_TEAMS.length;

  const links = [
    { href: "/womens-world-cup-2027", label: wwc.subOverview },
    { href: "/womens-world-cup-2027/draw", label: wwc.subDraw },
    { href: "/womens-world-cup-2027/teams", label: wwc.subTeams(confirmedCount, WWC2027_META.totalTeams) },
    { href: "/womens-world-cup-2027/stadiums", label: wwc.subStadiums },
  ];

  return (
    <nav
      aria-label="2027 Women's World Cup sections"
      className="mb-6 flex items-center gap-1.5 overflow-x-auto pb-1 whitespace-nowrap sm:gap-2"
    >
      {links.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={`shrink-0 rounded-lg border px-2.5 py-2 font-heading text-[11px] font-bold uppercase tracking-wide transition sm:px-3.5 sm:text-xs ${
              active
                ? "border-accent bg-accent text-onAccent shadow-sm"
                : "border-line bg-surface text-muted hover:border-lineStrong hover:text-ink"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
