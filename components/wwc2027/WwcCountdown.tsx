"use client";

import { useEffect, useState } from "react";
import { useTimezone } from "@/components/TimezoneProvider";
import { useLang } from "@/components/LanguageProvider";
import { getWwcCopy } from "@/lib/wwc2027/i18n";

interface WwcCountdownProps {
  dateIso: string;
  timeLocal: string;
  eventTimeZone: string;
  utcIso: string;
  fallbackDateLabel: string;
  label: string;
  expiredLabel: string;
  compact?: boolean;
}

interface DurationSnapshot {
  expired: boolean;
  formatted: string;
  isoDuration: string;
  days: number;
  hours: number;
  minutes: number;
}

function computeRemaining(
  dateIso: string,
  timeLocal: string,
  eventTimeZone: string,
  utcIso: string,
  locale: string,
): DurationSnapshot {
  const g = globalThis as Record<string, any>;
  if (typeof g.Temporal !== "undefined" && g.Temporal?.Now?.zonedDateTimeISO) {
    try {
      const TemporalApi = g.Temporal;
      const now = TemporalApi.Now.zonedDateTimeISO(eventTimeZone);
      const target = TemporalApi.PlainDate.from(dateIso)
        .toPlainDateTime(timeLocal)
        .toZonedDateTime(eventTimeZone);
      const remaining = now.until(target, { largestUnit: "day", smallestUnit: "minute" });
      if (remaining.sign <= 0) {
        return { expired: true, formatted: "", isoDuration: "PT0M", days: 0, hours: 0, minutes: 0 };
      }
      const formatted =
        typeof remaining.toLocaleString === "function"
          ? remaining.toLocaleString(locale, { style: "short" })
          : `${remaining.days}d ${remaining.hours}h ${remaining.minutes}m`;
      return {
        expired: false,
        formatted,
        isoDuration: remaining.toString(),
        days: remaining.days,
        hours: remaining.hours,
        minutes: remaining.minutes,
      };
    } catch {
      // Fallback below
    }
  }

  const diffMs = Date.parse(utcIso) - Date.now();
  if (Number.isNaN(diffMs) || diffMs <= 0) {
    return { expired: true, formatted: "", isoDuration: "PT0M", days: 0, hours: 0, minutes: 0 };
  }
  const totalMinutes = Math.floor(diffMs / 60_000);
  const days = Math.floor(totalMinutes / (24 * 60));
  const hours = Math.floor((totalMinutes % (24 * 60)) / 60);
  const minutes = totalMinutes % 60;
  const isoDuration = `P${days}DT${hours}H${minutes}M`;

  const IntlAny = Intl as unknown as {
    DurationFormat?: new (loc: string, opts: { style: "short" | "long" | "narrow" }) => {
      format: (dur: { days: number; hours: number; minutes: number }) => string;
    };
  };
  const formatted = IntlAny.DurationFormat
    ? new IntlAny.DurationFormat(locale, { style: "short" }).format({ days, hours, minutes })
    : `${days}d ${hours}h ${minutes}m`;

  return { expired: false, formatted, isoDuration, days, hours, minutes };
}

function formatEventInZone(utcIso: string, tz: string, locale: string): string {
  try {
    const raw = new Intl.DateTimeFormat(locale, {
      timeZone: tz,
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short",
    }).format(new Date(utcIso));
    return locale.startsWith("ar")
      ? raw.replace(/(?:GMT|UTC)[+-]\d+(?::\d+)?/g, (m) => `\u2066${m}\u2069`)
      : raw;
  } catch {
    return utcIso;
  }
}

export function WwcCountdown({
  dateIso,
  timeLocal,
  eventTimeZone,
  utcIso,
  fallbackDateLabel,
  label,
  expiredLabel,
  compact = false,
}: WwcCountdownProps) {
  const { timeZone } = useTimezone();
  const { lang, locale } = useLang();
  const wwc = getWwcCopy(lang);
  const [snap, setSnap] = useState<DurationSnapshot | null>(null);
  const [localTimeText, setLocalTimeText] = useState<string>("");

  useEffect(() => {
    const update = () => {
      setSnap(computeRemaining(dateIso, timeLocal, eventTimeZone, utcIso, locale));
      setLocalTimeText(formatEventInZone(utcIso, timeZone || "UTC", locale));
    };
    update();
    const timer = setInterval(update, 30_000);
    return () => clearInterval(timer);
  }, [dateIso, timeLocal, eventTimeZone, utcIso, timeZone, locale]);

  if (compact) {
    return (
      <div className="rounded-lg border border-lineStrong bg-surfaceRaised px-4 py-4">
        <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-faint">
          {label}
        </p>
        {snap === null ? (
          <p className="mt-1.5 font-heading text-xl font-extrabold text-ink">
            <time dateTime={utcIso}>{fallbackDateLabel}</time>
          </p>
        ) : snap.expired ? (
          <p className="mt-1.5 font-heading text-xl font-extrabold text-accentText">{expiredLabel}</p>
        ) : (
          <p className="mt-1.5 font-heading text-2xl font-black tracking-tight text-ink tabular-nums">
            <time dateTime={snap.isoDuration}>{snap.formatted}</time>
          </p>
        )}
        {localTimeText ? (
          <p className="mt-1 text-xs text-muted">
            {wwc.cdYourTime} <span className="font-medium text-ink">{localTimeText}</span>
          </p>
        ) : (
          <p className="mt-1 text-xs text-faint">{wwc.cdFallbackHint}</p>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-line bg-surface p-5">
      <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-accentText">
        {label}
      </p>
      {snap === null ? (
        <p className="mt-2 font-heading text-xl font-black text-ink sm:text-2xl">
          <time dateTime={utcIso}>{fallbackDateLabel}</time>
        </p>
      ) : snap.expired ? (
        <p className="mt-2 font-heading text-2xl font-black text-accentText">{expiredLabel}</p>
      ) : (
        <>
          <div
            className="mt-3 grid grid-cols-3 divide-x divide-line rounded-md border border-line bg-surfaceRaised text-center"
            aria-label={snap.formatted}
          >
            {[
              {
                key: "d",
                value: snap.days,
                unit:
                  snap.days === 1
                    ? lang === "en"
                      ? "Day"
                      : lang === "de"
                        ? "Tag"
                        : lang === "es"
                          ? "Día"
                          : lang === "pt"
                            ? "Dia"
                            : lang === "fr"
                              ? "Jour"
                              : wwc.cdDays
                    : wwc.cdDays,
              },
              {
                key: "h",
                value: snap.hours,
                unit:
                  snap.hours === 1
                    ? lang === "en"
                      ? "Hour"
                      : lang === "es" || lang === "pt"
                        ? "Hora"
                        : lang === "fr"
                          ? "Heure"
                          : wwc.cdHours
                    : wwc.cdHours,
              },
              { key: "m", value: snap.minutes, unit: wwc.cdMin },
            ].map((cell) => (
              <div key={cell.key} className="px-2 py-2.5">
                <p className="font-heading text-2xl font-black leading-none text-ink tabular-nums sm:text-3xl">
                  {cell.value}
                </p>
                <p className="mt-1 font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
                  {cell.unit}
                </p>
              </div>
            ))}
          </div>
          <p className="sr-only">
            <time dateTime={snap.isoDuration}>{snap.formatted}</time>
          </p>
        </>
      )}
      {localTimeText ? (
        <p className="mt-3 text-xs text-muted">
          {wwc.cdInYourTz} <span className="font-medium text-ink">{localTimeText}</span>
        </p>
      ) : null}
    </div>
  );
}
