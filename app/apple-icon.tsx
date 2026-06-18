import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(180deg, #2d5a3d, #234a31)",
          color: "#f4ecdd",
          fontFamily: "Georgia, serif",
          fontStyle: "italic",
          borderRadius: 36,
        }}
      >
        <div style={{ fontSize: 86, fontWeight: 700, color: "#c8a24a" }}>O</div>
        <div style={{ fontSize: 18, letterSpacing: 4, color: "#f4ecdd" }}>EST 1952</div>
      </div>
    ),
    { ...size }
  );
}
