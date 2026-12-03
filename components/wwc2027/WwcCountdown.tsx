"use client";

import { useEffect, useState } from "react";
import { useTimezone } from "@/components/TimezoneProvider";

interface WwcCountdownProps {
  /** Event calendar date in YYYY-MM-DD (host timezone). */
  dateIso: string;
  /** Event local wall-clock time in HH:MM:SS (host timezone). */
  timeLocal: string;
  /** Explicit IANA timezone of the event (e.g. "America/Sao_Paulo"). */
  eventTimeZone: string;
  /** Exact UTC ISO timestamp for <time datetime> and fallback comparison. */
  utcIso: string;
  /** Human-readable date/time shown pre-hydration (never raw ISO). */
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

/**
 * Computes DST-safe countdown using native Temporal.ZonedDateTime +
 * Intl.DurationFormat when available, falling back gracefully on browsers
 * without Temporal (e.g. Safari) without adding external polyfill weight.
 */
function computeRemaining(
  dateIso: string,
  timeLocal: string,
  eventTimeZone: string,
  utcIso: string,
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
          ? remaining.toLocaleString("en-US", { style: "short" })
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
      // Fall through to Intl.DurationFormat path if runtime Temporal differs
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
    DurationFormat?: new (locale: string, opts: { style: "short" | "long" | "narrow" }) => {
      format: (dur: { days: number; hours: number; minutes: number }) => string;
    };
  };
  const formatted = IntlAny.DurationFormat
    ? new IntlAny.DurationFormat("en-US", { style: "short" }).format({ days, hours, minutes })
    : `${days}d ${hours}h ${minutes}m`;

  return { expired: false, formatted, isoDuration, days, hours, minutes };
}

function formatEventInZone(utcIso: string, tz: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short",
    }).format(new Date(utcIso));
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
  const [snap, setSnap] = useState<DurationSnapshot | null>(null);
  const [localTimeText, setLocalTimeText] = useState<string>("");

  useEffect(() => {
    const update = () => {
      setSnap(computeRemaining(dateIso, timeLocal, eventTimeZone, utcIso));
      setLocalTimeText(formatEventInZone(utcIso, timeZone || "UTC"));
    };
    update();
    const timer = setInterval(update, 30_000);
    return () => clearInterval(timer);
  }, [dateIso, timeLocal, eventTimeZone, utcIso, timeZone]);

  if (compact) {
    return (
      <div className="rounded-xl border border-line bg-surfaceRaised px-4 py-3">
        <p className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-faint">
          {label}
        </p>
        {snap === null ? (
          <p className="mt-1 font-heading text-lg font-extrabold text-ink">
            <time dateTime={utcIso}>{fallbackDateLabel}</time>
          </p>
        ) : snap.expired ? (
          <p className="mt-1 font-heading text-lg font-extrabold text-accentText">{expiredLabel}</p>
        ) : (
          <p className="mt-1 font-heading text-xl font-black tracking-tight text-ink tabular-nums">
            <time dateTime={snap.isoDuration}>{snap.formatted}</time>
          </p>
        )}
        {localTimeText ? (
          <p className="mt-0.5 text-[11px] text-faint">Your time: {localTimeText}</p>
        ) : (
          <p className="mt-0.5 text-[11px] text-faint">1:30 PM BRT (Rio) · 11:30 AM ET · 4:30 PM GMT</p>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-accentText">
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
          <div className="mt-3 grid grid-cols-3 gap-2 text-center" aria-label={snap.formatted}>
            {[
              { value: snap.days, unit: "Days" },
              { value: snap.hours, unit: "Hours" },
              { value: snap.minutes, unit: "Min" },
            ].map((cell) => (
              <div key={cell.unit} className="rounded-lg border border-line bg-surfaceRaised px-2 py-2.5">
                <p className="font-heading text-2xl font-black text-ink tabular-nums sm:text-3xl">
                  {cell.value}
                </p>
                <p className="font-heading text-[10px] font-bold uppercase tracking-widest text-faint">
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
        <p className="mt-3 text-xs text-faint">In your timezone: {localTimeText}</p>
      ) : null}
    </div>
  );
}
