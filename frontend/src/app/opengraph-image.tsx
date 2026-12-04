import { ImageResponse } from "next/og";

export const alt = "Rehan Ali Syed — Full Stack Software Engineer";
export const size = { width: 1200, height: 630 };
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
          justifyContent: "center",
          padding: "80px",
          background: "#1b1b1b",
          color: "#dedede",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-200px",
            left: "400px",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(244,67,54,0.30), transparent 70%)",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "26px",
            color: "#a1a1aa",
            marginBottom: "28px",
          }}
        >
          <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#f44336" }} />
          Full Stack Software Engineer · Koblenz, Germany
        </div>
        <div style={{ fontSize: "76px", fontWeight: 700, letterSpacing: "-2px" }}>Rehan Ali Syed</div>
        <div style={{ fontSize: "34px", color: "#f44336", marginTop: "18px" }}>
          Go · React · TypeScript · Kubernetes
        </div>
        <div style={{ fontSize: "24px", color: "#a1a1aa", marginTop: "40px" }}>
          4+ years building enterprise software for Mercedes-Benz and Deutsche Post
        </div>
      </div>
    ),
    size,
  );
}
