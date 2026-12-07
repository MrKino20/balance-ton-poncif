import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export function renderOg({
  kicker,
  title,
  footer,
}: {
  kicker: string;
  title: string;
  footer: string;
}) {
  const compact = title.length > 90;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#070708",
          color: "#f4f0e6",
          padding: "68px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#a8b4d4", textTransform: "uppercase" }}>
          {kicker}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 36,
            fontSize: compact ? 54 : 68,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: -1.5,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", marginTop: "auto", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", fontSize: 28, color: "#9c978e" }}>{footer}</div>
          <div style={{ display: "flex", width: 28, height: 28, background: "#a8b4d4" }} />
        </div>
      </div>
    ),
    { ...ogSize },
  );
}
