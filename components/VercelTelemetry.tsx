"use client";

import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const SPEED_INSIGHTS_SAMPLE_RATE = 0.33;
export const OWNER_OPT_OUT_STORAGE_KEY = "wcmd-ignore-analytics";
export const ALLOWED_TELEMETRY_HOSTS = new Set([
  "www.worldcupmatchday.com",
  "worldcupmatchday.com",
]);

const STRIPPED_QUERY_PARAMS = [
  "bp",
  "cb",
  "fbclid",
  "gclid",
  "msclkid",
  "_gl",
] as const;

export type TelemetryScalar = string | number | boolean | null;

export interface TelemetryEnvSnapshot {
  webdriver?: boolean;
  ignoreFlag?: string | null;
  currentHostname?: string;
}

export interface WcmdEventMap {
  ics_download: {
    scope: "all" | "group" | "team" | "stadium";
    target: string;
  };
  wallchart_print: {
    page: string;
    lang: string;
  };
  bracket_export: {
    action: "png" | "share_link";
    champion: string;
  };
  outbound_click: {
    target: string;
    page: string;
  };
}

function readBrowserTelemetryEnv(
  override?: TelemetryEnvSnapshot,
): Required<TelemetryEnvSnapshot> {
  if (override) {
    return {
      webdriver: override.webdriver ?? false,
      ignoreFlag: override.ignoreFlag ?? null,
      currentHostname: override.currentHostname ?? "",
    };
  }

  if (typeof window === "undefined") {
    return {
      webdriver: false,
      ignoreFlag: null,
      currentHostname: "",
    };
  }

  let webdriver = false;
  try {
    webdriver = typeof navigator !== "undefined" && navigator.webdriver === true;
  } catch {
    webdriver = false;
  }

  let ignoreFlag: string | null = null;
  try {
    ignoreFlag = window.localStorage.getItem(OWNER_OPT_OUT_STORAGE_KEY);
  } catch {
    ignoreFlag = null;
  }

  let currentHostname = "";
  try {
    currentHostname = window.location.hostname || "";
  } catch {
    currentHostname = "";
  }

  return {
    webdriver,
    ignoreFlag,
    currentHostname,
  };
}

export function isTelemetryRuntimeEligible(
  override?: TelemetryEnvSnapshot,
): boolean {
  const env = readBrowserTelemetryEnv(override);
  if (env.webdriver) return false;
  if (env.ignoreFlag === "1") return false;
  const host = env.currentHostname.trim().toLowerCase();
  if (!host || !ALLOWED_TELEMETRY_HOSTS.has(host)) return false;
  return true;
}

export function sanitizeAndFilterTelemetryUrl(
  rawUrl: string,
  override?: TelemetryEnvSnapshot,
): string | null {
  const env = readBrowserTelemetryEnv(override);
  if (env.webdriver) return null;
  if (env.ignoreFlag === "1") return null;

  const runtimeHost = env.currentHostname.trim().toLowerCase();
  if (runtimeHost && !ALLOWED_TELEMETRY_HOSTS.has(runtimeHost)) {
    return null;
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return null;
  }

  if (!ALLOWED_TELEMETRY_HOSTS.has(parsed.hostname.toLowerCase())) {
    return null;
  }

  if (parsed.searchParams.has("cb")) {
    return null;
  }

  parsed.hash = "";
  for (const param of STRIPPED_QUERY_PARAMS) {
    parsed.searchParams.delete(param);
  }

  return parsed.toString();
}

export function filterTelemetryEvent<T extends { url: string }>(
  event: T,
  override?: TelemetryEnvSnapshot,
): T | null {
  const cleanedUrl = sanitizeAndFilterTelemetryUrl(event.url, override);
  if (!cleanedUrl) return null;
  return {
    ...event,
    url: cleanedUrl,
  };
}

export function enforceMaxTwoFlatProps(
  input: Record<string, TelemetryScalar>,
): Record<string, TelemetryScalar> {
  const out: Record<string, TelemetryScalar> = {};
  let count = 0;

  for (const [key, value] of Object.entries(input)) {
    if (count >= 2) break;
    if (typeof value === "string") {
      out[key] = value.slice(0, 80);
      count++;
    } else if (typeof value === "number") {
      if (Number.isFinite(value)) {
        out[key] = value;
        count++;
      }
    } else if (typeof value === "boolean" || value === null) {
      out[key] = value;
      count++;
    }
  }

  return out;
}

export function classifyOutboundTarget(
  rawHref: string,
  currentOrigin = "https://www.worldcupmatchday.com",
): string | null {
  let parsed: URL;
  let currentHost = "";
  try {
    parsed = new URL(rawHref, currentOrigin);
    currentHost = new URL(currentOrigin).hostname.toLowerCase();
  } catch {
    return null;
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  if (host === currentHost || ALLOWED_TELEMETRY_HOSTS.has(host)) {
    return null;
  }

  if (host === "babynamescore.com" || host.endsWith(".babynamescore.com")) {
    const cleanPath = parsed.pathname.replace(/\/+$/, "") || "/";
    return `babynamescore:${cleanPath}`.slice(0, 80);
  }

  if (host === "fifa.com" || host.endsWith(".fifa.com")) {
    const lowerPath = parsed.pathname.toLowerCase();
    if (lowerPath.includes("/hospitality")) {
      return "fifa:hospitality";
    }
    if (lowerPath.includes("/tickets")) {
      return "fifa:tickets";
    }
  }

  return null;
}

export function trackWcmdEvent<K extends keyof WcmdEventMap>(
  name: K,
  properties: WcmdEventMap[K],
  override?: TelemetryEnvSnapshot,
): boolean {
  if (!isTelemetryRuntimeEligible(override)) {
    return false;
  }

  if (typeof window !== "undefined" && !override) {
    if (sanitizeAndFilterTelemetryUrl(window.location.href) === null) {
      return false;
    }
  }

  try {
    track(
      name,
      enforceMaxTwoFlatProps(
        properties as unknown as Record<string, TelemetryScalar>,
      ),
    );
    return true;
  } catch {
    return false;
  }
}

export function VercelTelemetry() {
  const [eligible, setEligible] = useState(false);

  useEffect(() => {
    if (!isTelemetryRuntimeEligible()) {
      return;
    }
    setEligible(true);

    function handleDocumentClick(event: MouseEvent) {
      const targetEl = event.target;
      if (!(targetEl instanceof Element)) return;
      const anchor = targetEl.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const outboundTarget = classifyOutboundTarget(
        anchor.href,
        window.location.origin,
      );
      if (!outboundTarget) return;

      trackWcmdEvent("outbound_click", {
        target: outboundTarget,
        page: window.location.pathname || "/",
      });
    }

    document.addEventListener("click", handleDocumentClick, {
      capture: true,
      passive: true,
    });
    return () => {
      document.removeEventListener("click", handleDocumentClick, {
        capture: true,
      });
    };
  }, []);

  if (!eligible) {
    return null;
  }

  return (
    <>
      <Analytics beforeSend={(event) => filterTelemetryEvent(event)} />
      <SpeedInsights
        sampleRate={SPEED_INSIGHTS_SAMPLE_RATE}
        softNavs={false}
        beforeSend={(data) => filterTelemetryEvent(data)}
      />
    </>
  );
}
