import { ImageResponse } from "next/og";

export const alt = "Golden Treasures International School (GTIS), Tema, Ghana";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0c1d3c 0%, #132a52 60%, #175a51 100%)",
          color: "#fdfbf6",
          padding: "72px 80px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 76,
              height: 76,
              borderRadius: 999,
              border: "3px solid #dbb965",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 700,
              color: "#f2e4bd",
            }}
          >
            GT
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34, fontWeight: 700 }}>Golden Treasures</div>
            <div style={{ fontSize: 18, letterSpacing: 6, color: "#e7cf8f", fontFamily: "Arial" }}>INTERNATIONAL SCHOOL</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.02, fontWeight: 600 }}>Discover Excellence.</div>
          <div style={{ fontSize: 76, lineHeight: 1.02, fontStyle: "italic", color: "#e7cf8f" }}>Inspire Greatness.</div>
          <div style={{ fontSize: 76, lineHeight: 1.02, fontWeight: 600 }}>Build Tomorrow.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, fontFamily: "Arial", color: "#e3e8f2" }}>
          <div>Preschool · Primary · Junior High School</div>
          <div>Community 1, Tema · Since 2006</div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 12, display: "flex" }}>
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} style={{ flex: 1, background: ["#c9a045", "#0c1d3c", "#1f7166", "#e7cf8f"][i % 4] }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
