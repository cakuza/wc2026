"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import { LANGUAGES } from "@/lib/i18n";
import { getLocalizedUiMisc } from "@/lib/wwc2027/localizedData";
import { localizedWwcHref, type WwcSectionPath } from "@/lib/wwc2027/multilingualSeo";

export function WwcLanguageBar({ basePath }: { basePath: WwcSectionPath }) {
  const { lang, setLang } = useLang();
  const misc = getLocalizedUiMisc(lang);

  return (
    <nav
      aria-label="Language versions"
      className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-line pt-5 text-xs"
    >
      <span className="font-heading text-[10px] font-extrabold uppercase tracking-[0.16em] text-faint">
        {misc.languagesLabel}
      </span>
      {LANGUAGES.map((item) => {
        const active = item.code === lang;
        const href = localizedWwcHref(basePath, item.code);
        return (
          <Link
            key={item.code}
            href={href}
            hrefLang={item.code}
            onClick={() => setLang(item.code)}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "font-heading font-extrabold text-accentText"
                : "font-medium text-muted transition hover:text-ink hover:underline"
            }
          >
            {item.native}
          </Link>
        );
      })}
    </nav>
  );
}
