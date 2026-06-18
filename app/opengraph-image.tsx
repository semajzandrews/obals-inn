import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "Obal's Inn, Bloomfield NJ. The corner that knows your name. Since 1952.";

// a static slice of the Regulars' Wall: tally clusters burned into walnut
function tallies() {
  const groups = [];
  const cols = 12;
  const rows = 4;
  let k = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = 60 + c * 92 + ((r * 37) % 18);
      const y = 60 + r * 64 + ((c * 23) % 12);
      groups.push(
        <div
          key={k++}
          style={{
            position: "absolute",
            left: x,
            top: y,
            display: "flex",
            gap: 5,
            opacity: 0.5,
          }}
        >
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              style={{ width: 3, height: 26, background: "#120a04", borderRadius: 2 }}
            />
          ))}
          <div
            style={{
              position: "absolute",
              left: -4,
              top: 10,
              width: 38,
              height: 3,
              background: "#120a04",
              borderRadius: 2,
              transform: "rotate(-28deg)",
            }}
          />
        </div>
      );
    }
  }
  return groups;
}

export default function OG() {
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
          background: "linear-gradient(180deg, #31200f 0%, #3a2418 45%, #241509 100%)",
          position: "relative",
          fontFamily: "Georgia, serif",
        }}
      >
        {tallies()}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(70% 55% at 50% 50%, rgba(26,16,8,0.85) 30%, rgba(26,16,8,0.2) 80%)",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            color: "#f4ecdd",
          }}
        >
          <div style={{ fontSize: 26, letterSpacing: 8, color: "#c8a24a" }}>
            OBAL&apos;S INN · BLOOMFIELD, NJ · SINCE 1952
          </div>
          <div
            style={{
              fontSize: 76,
              fontStyle: "italic",
              fontWeight: 700,
              marginTop: 28,
              textAlign: "center",
              lineHeight: 1.15,
            }}
          >
            The corner that knows your name.
          </div>
          <div style={{ fontSize: 28, marginTop: 30, color: "rgba(244,236,221,0.8)" }}>
            335 regulars on the wall · 4.5 ★ · open till 2 AM
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
