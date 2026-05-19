import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "Drew Zauel — Building software at the intersection of data and design";

export default function OG() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0a0a0a",
        padding: "80px",
        fontFamily: "serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 22,
          color: "#a8a39a",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: 999,
            background: "#c2410c",
          }}
        />
        Drew Zauel · UVA Data Science
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 76,
          lineHeight: 1.05,
          color: "#f5f1e8",
          letterSpacing: "-0.02em",
          maxWidth: 900,
        }}
      >
        {site.hero}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          fontSize: 22,
          color: "#6e6a62",
          fontFamily: "monospace",
        }}
      >
        <span>zauel-portfolio.netlify.app</span>
        <span style={{ color: "#c2410c" }}>
          ████ Last updated {site.lastUpdated}
        </span>
      </div>
    </div>,
    { ...size },
  );
}
