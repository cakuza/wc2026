import React from "react";
import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "2027 FIFA Women's World Cup Brazil — Dec 11 Draw, Qualified Teams & 8 Host Stadiums";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          backgroundColor: "#0a1628",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(16, 185, 129, 0.26) 0%, rgba(10, 22, 40, 0) 52%), radial-gradient(circle at 18% 82%, rgba(232, 0, 28, 0.22) 0%, rgba(10, 22, 40, 0) 48%)",
          color: "#f8fafc",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          borderTop: "8px solid #10b981",
        }}
      >
        {/* Top Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <span
            style={{
              fontSize: 28,
              fontWeight: 900,
              color: "#ffffff",
              letterSpacing: "-0.02em",
            }}
          >
            WorldCupMatchDay
          </span>
          <span
            style={{
              backgroundColor: "rgba(16, 185, 129, 0.2)",
              border: "2px solid #10b981",
              color: "#34d399",
              padding: "8px 18px",
              borderRadius: "999px",
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: "0.12em",
            }}
          >
            BRAZIL · JUNE 24 – JULY 25, 2027
          </span>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <span
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: "#f87171",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            FINAL DRAW DEC 11 · MAM RIO DE JANEIRO
          </span>
          <span
            style={{
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.03,
              letterSpacing: "-0.02em",
              color: "#ffffff",
            }}
          >
            2027 FIFA Women&apos;s World Cup Brazil
          </span>
          <span
            style={{
              fontSize: 24,
              color: "#cbd5e1",
              lineHeight: 1.4,
            }}
          >
            29/32 Teams Confirmed · Dec 11 Rio Final Draw · Interactive Draw Simulator · 8 Host Cities
          </span>
        </div>

        {/* Bottom Metric Pills */}
        <div
          style={{
            display: "flex",
            gap: "24px",
            borderTop: "2px solid rgba(148, 163, 184, 0.25)",
            paddingTop: "24px",
          }}
        >
          {[
            { k: "QUALIFIED", v: "29 / 32 TEAMS" },
            { k: "FORMAT", v: "8 GROUPS × 4 · 64 MATCHES" },
            { k: "OPENER & FINAL", v: "MARACANÃ, RIO" },
          ].map((item) => (
            <div
              key={item.k}
              style={{
                display: "flex",
                flexDirection: "column",
                backgroundColor: "rgba(30, 41, 59, 0.7)",
                border: "1px solid rgba(148, 163, 184, 0.25)",
                borderRadius: "12px",
                padding: "12px 22px",
              }}
            >
              <span style={{ fontSize: 14, fontWeight: 800, color: "#34d399", letterSpacing: "0.14em" }}>
                {item.k}
              </span>
              <span style={{ fontSize: 22, fontWeight: 900, color: "#ffffff", marginTop: "4px" }}>
                {item.v}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
