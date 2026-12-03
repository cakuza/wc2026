"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flag } from "@/components/Flag";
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
      className="mb-6 flex items-center gap-4 overflow-x-auto border-b border-line whitespace-nowrap sm:gap-6"
    >
      <span className="hidden shrink-0 items-center gap-1.5 border-e border-line pe-4 pb-2.5 font-heading text-xs font-extrabold uppercase tracking-[0.16em] text-ink sm:inline-flex">
        <Flag code="br" width={18} height={12} />
        {wwc.navLabel}
      </span>
      <div className="flex items-center gap-5 sm:gap-6">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`shrink-0 border-b-2 pb-2.5 font-heading text-xs font-extrabold uppercase tracking-wider transition sm:text-[13px] ${
                active
                  ? "border-accent text-ink"
                  : "border-transparent text-muted hover:border-lineStrong hover:text-ink"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
