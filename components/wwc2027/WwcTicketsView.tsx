"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { useLang } from "@/components/LanguageProvider";
import { WwcLanguageBar } from "@/components/wwc2027/WwcLanguageBar";
import { getWwcCopy } from "@/lib/wwc2027/i18n";
import { getWwcTicketsCopy } from "@/lib/wwc2027/ticketsData";
import { extractLangFromPathname, localizedWwcHref, type WwcSectionPath } from "@/lib/wwc2027/multilingualSeo";

export function WwcTicketsView() {
  const { lang } = useLang();
  const pathname = usePathname();
  const routeLang = extractLangFromPathname(pathname);
  const wwcHref = (path: WwcSectionPath) => (routeLang ? localizedWwcHref(path, routeLang) : path);
  const wwc = getWwcCopy(lang);
  const tk = getWwcTicketsCopy(lang);

  const breadcrumbs = [
    { label: wwc.crumbHome, href: "/" },
    { label: wwc.crumbHub, href: wwcHref("/womens-world-cup-2027") },
    { label: wwc.crumbTickets },
  ];

  const phasesTableVars = {
    "--wwc-col-2": JSON.stringify(tk.colTiming),
    "--wwc-col-3": JSON.stringify(tk.colAccess),
    "--wwc-col-4": JSON.stringify(tk.colDetails),
  } as CSSProperties;

  return (
    <div lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="mx-auto max-w-4xl px-4 py-8 sm:py-10">
      <BreadcrumbNav items={breadcrumbs} />

      <header>
        <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.22em]">
          {tk.eyebrow}
        </p>
        <h1 className="mt-2 text-balance font-heading text-3xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl">
          {tk.h1}
        </h1>
        <p className="mt-3 max-w-[68ch] text-[15px] leading-[1.65] text-muted sm:text-base">
          {tk.lead}
        </p>
      </header>

      {/* Official Portal Disclosure & Direct Link */}
      <section
        aria-label={tk.officialBannerLabel}
        className="mt-7 flex flex-col items-start justify-between gap-4 rounded-lg border border-lineStrong border-t-2 border-t-accent bg-surface p-5 sm:flex-row sm:items-center"
      >
        <div className="min-w-0 flex-1">
          <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.2em]">
            {tk.officialBannerLabel}
          </p>
          <p className="mt-1.5 max-w-[64ch] text-sm leading-[1.6] text-muted">
            {tk.officialBannerText}
          </p>
        </div>
        <a
          href="https://www.fifa.com/tickets"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full shrink-0 rounded-md bg-accent px-4 py-2.5 text-center font-heading text-xs font-extrabold tracking-wide text-onAccent transition hover:opacity-90 sm:w-auto"
        >
          {tk.officialPortalCta}
        </a>
      </section>

      {/* Official FIFA Sales Phases — Keyboard-scrollable semantic responsive table */}
      <section aria-labelledby="wwc-tickets-phases-heading" className="mt-9">
        <h2
          id="wwc-tickets-phases-heading"
          className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
        >
          {tk.phasesHeading}
        </h2>
        <p className="mt-2 max-w-[68ch] text-sm leading-[1.65] text-muted">
          {tk.phasesLead}
        </p>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="wwc-tickets-phases-caption"
          className="wwc-table-wrapper mt-4 rounded-lg border border-line bg-surface"
        >
          <table
            className="wwc-stadiums-table wwc-tickets-table w-full text-start text-sm"
            style={phasesTableVars}
          >
            <caption
              id="wwc-tickets-phases-caption"
              className="border-b border-line bg-surfaceRaised px-4 py-3.5 text-start font-heading text-sm font-extrabold uppercase tracking-wider text-ink"
            >
              {tk.phasesTableCaption}
            </caption>
            <thead>
              <tr className="border-b border-line bg-surfaceRaised font-heading text-xs font-bold uppercase tracking-wider text-faint">
                <th scope="col" className="px-4 py-3 text-start">{tk.colPhase}</th>
                <th scope="col" className="px-4 py-3 text-start">{tk.colTiming}</th>
                <th scope="col" className="px-4 py-3 text-start">{tk.colAccess}</th>
                <th scope="col" className="px-4 py-3 text-start">{tk.colDetails}</th>
              </tr>
            </thead>
            <tbody>
              {tk.phases.map((row) => {
                const statusText =
                  row.status === "completed"
                    ? tk.statusCompleted
                    : row.status === "next"
                      ? tk.statusNext
                      : tk.statusUpcoming;
                const badgeClass =
                  row.status === "completed"
                    ? "wwc-status-ok"
                    : row.status === "next"
                      ? "text-accentText"
                      : "text-faint";
                return (
                  <tr key={row.id} className="border-b border-line/60 last:border-0">
                    <th scope="row" className="px-4 py-3.5 text-start align-top">
                      <span className="block font-heading font-extrabold text-ink">{row.phase}</span>
                      <span className={`mt-1 inline-block font-heading text-[11px] font-extrabold uppercase tracking-wider ${badgeClass}`}>
                        {statusText}
                      </span>
                    </th>
                    <td className="px-4 py-3.5 align-top font-semibold text-ink">{row.timing}</td>
                    <td className="px-4 py-3.5 align-top text-muted">{row.access}</td>
                    <td className="px-4 py-3.5 align-top text-muted">{row.details}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs leading-[1.6] text-faint">{tk.pricingNote}</p>
      </section>

      {/* Buyer Rules */}
      <section aria-labelledby="wwc-tickets-rules-heading" className="mt-9 rounded-lg border border-line bg-surface p-5">
        <h2
          id="wwc-tickets-rules-heading"
          className="font-heading text-xl font-extrabold uppercase tracking-wide text-ink sm:text-2xl"
        >
          {tk.rulesHeading}
        </h2>
        <ul className="mt-4 space-y-2.5 text-sm leading-[1.65] text-muted">
          {tk.rules.map((item) => (
            <li key={item.title}>
              <strong className="text-ink">{item.title}</strong> {item.body}
            </li>
          ))}
        </ul>
      </section>

      {/* Brazil Currency (BRL) & Travel Essentials */}
      <section aria-labelledby="wwc-tickets-travel-heading" className="mt-9">
        <h2
          id="wwc-tickets-travel-heading"
          className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
        >
          {tk.travelHeading}
        </h2>
        <p className="mt-2 max-w-[68ch] text-sm leading-[1.65] text-muted">
          {tk.travelLead}
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {tk.travelCards.map((card) => (
            <article key={card.id} className="rounded-lg border border-line bg-surface p-4 sm:p-5">
              <p className="wwc-emerald-text font-heading text-[11px] font-extrabold uppercase tracking-widest">
                {card.badge}
              </p>
              <h3 className="mt-1 font-heading text-base font-extrabold uppercase tracking-wide text-ink">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-[1.65] text-muted">{card.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <Link
            href={wwcHref("/womens-world-cup-2027/groups")}
            className="rounded-md bg-accent px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
          >
            {tk.ctaDraw}
          </Link>
          <Link
            href={`${wwcHref("/womens-world-cup-2027/stadiums")}#climate-matrix`}
            className="rounded-md border border-lineStrong bg-surface px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
          >
            {tk.ctaStadiums}
          </Link>
          <Link
            href={wwcHref("/womens-world-cup-2027/teams")}
            className="rounded-md border border-lineStrong bg-surface px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
          >
            {tk.ctaTeams}
          </Link>
        </div>
      </section>

      {/* FAQ — Adjacent native <details> accordions (no headings inside <summary>, no exclusive name) */}
      <section aria-labelledby="wwc-tickets-faq-heading" className="mt-9">
        <h2
          id="wwc-tickets-faq-heading"
          className="mb-4 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
        >
          {tk.faqHeading}
        </h2>
        <div className="divide-y divide-line rounded-lg border border-line bg-surface">
          {tk.faqs.map((f, idx) => (
            <details key={f.q} open={idx === 0} className="group p-4 sm:p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-heading text-sm font-extrabold uppercase tracking-wide text-ink sm:text-base">
                <span>{f.q}</span>
                <span className="shrink-0 text-accentText transition group-open:rotate-180" aria-hidden="true">▾</span>
              </summary>
              <p className="mt-2 text-sm leading-[1.65] text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <WwcLanguageBar basePath="/womens-world-cup-2027/tickets" />
    </div>
  );
}
