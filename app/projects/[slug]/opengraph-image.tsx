import { ImageResponse } from "next/og";
import { getCaseStudies, getProject } from "@/lib/projects";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getCaseStudies().map((p) => ({ slug: p.slug }));
}

export default async function OG(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const project = getProject(slug);
  const title = project?.title ?? "Drew Zauel";
  const oneLine = project?.oneLine ?? "";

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
          fontSize: 20,
          color: "#a8a39a",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: 999,
            background: "#c2410c",
          }}
        />
        Drew Zauel · Case study
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            display: "flex",
            fontSize: 84,
            lineHeight: 1.0,
            color: "#f5f1e8",
            letterSpacing: "-0.02em",
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 28,
            lineHeight: 1.3,
            color: "#a8a39a",
            maxWidth: 1000,
          }}
        >
          {oneLine}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 20,
          color: "#6e6a62",
          fontFamily: "monospace",
        }}
      >
        zauel-portfolio.netlify.app/projects/{slug}
      </div>
    </div>,
    { ...size },
  );
}
