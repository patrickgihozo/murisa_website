import { ImageResponse } from "next/og";

export const alt = "MURISA — Community, Culture, Excellence";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", padding: 72, color: "white", background: "#0878b9" }}>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
        <div style={{ color: "#f5c542", fontSize: 28, fontWeight: 700, letterSpacing: 6 }}>COMMUNITY · CULTURE · EXCELLENCE</div>
        <div style={{ marginTop: 30, fontSize: 82, fontWeight: 800, lineHeight: 1.05 }}>MURISA</div>
        <div style={{ marginTop: 20, fontSize: 42, lineHeight: 1.2 }}>Makerere University Rwandan International Students Association</div>
      </div>
      <div style={{ position: "absolute", right: -80, top: -80, width: 420, height: 420, display: "flex", transform: "rotate(45deg)", border: "28px solid #f5c542", opacity: .35 }} />
    </div>,
    size,
  );
}
