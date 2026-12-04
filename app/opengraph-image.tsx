import React from "react";
import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "WorldCupMatchDay — 2027 Women's World Cup Brazil & 2026 World Cup Vault";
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
            "radial-gradient(circle at 85% 15%, rgba(232, 0, 28, 0.22) 0%, rgba(10, 22, 40, 0) 50%), radial-gradient(circle at 15% 85%, rgba(16, 185, 129, 0.18) 0%, rgba(10, 22, 40, 0) 48%)",
          color: "#f8fafc",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          borderTop: "8px solid #e8001c",
        }}
      >
        {/* Brand Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <span
              style={{
                fontSize: 30,
                fontWeight: 900,
                letterSpacing: "-0.02em",
                color: "#ffffff",
              }}
            >
              WorldCupMatchDay
            </span>
            <span
              style={{
                backgroundColor: "#e8001c",
                color: "#ffffff",
                padding: "6px 14px",
                borderRadius: "8px",
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: "0.08em",
              }}
            >
              2027 BRAZIL · 2026 VAULT
            </span>
          </div>

          <span
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: "#34d399",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            FIFA WORLD CUP HUB
          </span>
        </div>

        {/* Main Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <span
            style={{
              fontSize: 20,
              fontWeight: 800,
              color: "#f87171",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            NEXT TOURNAMENT &amp; COMPLETE ARCHIVE
          </span>
          <span
            style={{
              fontSize: 60,
              fontWeight: 900,
              lineHeight: 1.04,
              letterSpacing: "-0.02em",
              color: "#ffffff",
            }}
          >
            2027 Women&apos;s World Cup Brazil &amp; 2026 World Cup Vault
          </span>
          <span
            style={{
              fontSize: 24,
              color: "#cbd5e1",
              lineHeight: 1.4,
            }}
          >
            Dec 11 Rio Final Draw · 22/32 Qualified Teams · 8 Brazil Stadiums · All 104 Results from 2026
          </span>
        </div>

        {/* Bottom Stats Strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid rgba(148, 163, 184, 0.25)",
            paddingTop: "24px",
            fontSize: 20,
            fontWeight: 700,
            color: "#94a3b8",
          }}
        >
          <span>worldcupmatchday.com</span>
          <span>Local Kickoff Times · Draw Simulator · Official Records</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
