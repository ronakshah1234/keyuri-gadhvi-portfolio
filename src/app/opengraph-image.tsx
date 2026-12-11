import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const alt = portfolioData.seo.title;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "#09090B",
          color: "#FAFAFA",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: 24,
              fontWeight: 800,
            }}
          >
            <span
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "999px",
                background: "#FF5C3D",
                display: "flex",
              }}
            />
            <span>{portfolioData.profile.name}</span>
          </div>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid #27272A",
              background: "#121216",
              color: "#FF7459",
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            {portfolioData.profile.experienceBadge}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              maxWidth: "980px",
            }}
          >
            {portfolioData.profile.positioning}
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#A1A1AA",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            Paid &amp; Organic Social Media · Content Strategy · Community Growth
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #27272A",
            paddingTop: "24px",
            fontSize: 20,
            color: "#D4D4D8",
          }}
        >
          <span>Instagram · LinkedIn · Facebook · X · YouTube</span>
          <span style={{ color: "#FF5C3D", fontWeight: 700 }}>
            {portfolioData.profile.email}
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
