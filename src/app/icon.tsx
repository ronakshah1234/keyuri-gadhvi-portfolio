import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#111113",
          color: "#FFFFFF",
          borderRadius: "8px",
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: "-0.04em",
          border: "2px solid #FF5C3D",
        }}
      >
        KG
      </div>
    ),
    { ...size }
  );
}
