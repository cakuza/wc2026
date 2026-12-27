"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Flag } from "@/components/Flag";
import { useLang } from "@/components/LanguageProvider";
import { LANGUAGES } from "@/lib/i18n";
import {
  extractLangFromPathname,
  localizedWwcHref,
  stripLangPrefix,
  WWC_SECTION_PATHS,
  type WwcSectionPath,
} from "@/lib/wwc2027/multilingualSeo";

export function LanguageSwitcher() {
  const { lang, setLang } = useLang();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = LANGUAGES.find((l) => l.code === lang)!;

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-9 items-center gap-1 rounded border border-line bg-surface-subtle px-2 py-1.5 text-xs font-semibold text-ink transition hover:bg-hover sm:h-11 sm:gap-2 sm:px-3 sm:py-2 sm:text-sm"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Flag code={current.flag} name={current.name} width={22} height={16} className="shrink-0 rounded-sm" />
        <span>{current.label}</span>
        <span className="hidden text-xs opacity-60 sm:inline">▾</span>
      </button>

      {open ? (
        <ul
          className="absolute end-0 z-50 mt-2 w-60 overflow-hidden rounded-lg border border-line bg-surface shadow-2xl"
          role="listbox"
        >
          {LANGUAGES.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                onClick={() => {
                  setLang(l.code);
                  setOpen(false);
                  if (extractLangFromPathname(pathname)) {
                    const stripped = stripLangPrefix(pathname);
                    if ((WWC_SECTION_PATHS as readonly string[]).includes(stripped)) {
                      router.push(localizedWwcHref(stripped as WwcSectionPath, l.code));
                    }
                  }
                }}
                className={`flex w-full items-center gap-3 px-3 py-2.5 text-start transition hover:bg-hover ${
                  l.code === lang ? "bg-surface-subtle" : ""
                }`}
                role="option"
                aria-selected={l.code === lang}
              >
                <Flag code={l.flag} name={l.name} width={26} height={19} className="rounded-sm" />
                <span className="flex-1">
                  <span className="block text-sm font-semibold text-ink">{l.name}</span>
                  <span className="block text-xs text-muted">{l.native}</span>
                </span>
                <span className="text-xs font-bold text-faint">{l.label}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
