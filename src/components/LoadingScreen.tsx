import { useEffect, useState } from "react";

interface Props {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: Props) {
  const [phase, setPhase] = useState<"mark" | "logo" | "fade">("mark");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("logo"), 800);
    const t2 = setTimeout(() => setPhase("fade"), 2100);
    const t3 = setTimeout(() => onComplete(), 2800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        backgroundColor: "#000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "24px",
        animation: phase === "fade" ? "screenFadeOut 0.7s ease 0.3s forwards" : undefined,
      }}
    >
      {/* SF Monogram */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          animation: phase === "mark"
            ? "scaleIn 0.6s cubic-bezier(0.34,1.56,0.64,1) forwards, logoMarkPulse 1.2s ease 0.6s infinite"
            : phase === "logo"
            ? "fadeIn 0.3s ease forwards"
            : undefined,
          opacity: 0,
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            border: "3px solid #35943D",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "radial-gradient(circle, rgba(53,148,61,0.15), transparent)",
            boxShadow: "0 0 30px rgba(124,252,137,0.3)",
          }}
        >
          <span
            style={{
              fontFamily: "'Anton', sans-serif",
              fontStyle: "italic",
              fontSize: "2.4rem",
              lineHeight: 1,
              background: "linear-gradient(135deg, #7CFC89, #35943D)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            SF
          </span>
        </div>
      </div>

      {/* Full Logo */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          animation:
            phase === "logo" || phase === "fade"
              ? "logoReveal 0.6s cubic-bezier(0.22,1,0.36,1) forwards"
              : undefined,
          opacity: 0,
        }}
      >
        <div
          style={{
            fontFamily: "'Anton', sans-serif",
            fontStyle: "italic",
            fontSize: "3rem",
            letterSpacing: "0.02em",
            lineHeight: 1,
          }}
        >
          <span style={{ color: "#fff" }}>SPORT</span>
          <span style={{ color: "#7CFC89" }}>FUSION</span>
        </div>
        <div
          style={{
            fontFamily: "'Kantumruy Pro', sans-serif",
            fontSize: "0.75rem",
            letterSpacing: "0.35em",
            color: "rgba(255,255,255,0.5)",
            textTransform: "uppercase",
          }}
        >
          ALL BRANDS · ONE PLACE
        </div>
      </div>

      {/* Loading bar */}
      <div
        style={{
          width: 200,
          height: 2,
          background: "rgba(255,255,255,0.1)",
          borderRadius: 2,
          overflow: "hidden",
          animation: phase === "logo" || phase === "fade" ? "fadeIn 0.4s ease forwards" : undefined,
          opacity: 0,
        }}
      >
        <div
          style={{
            height: "100%",
            background: "linear-gradient(90deg, #35943D, #7CFC89)",
            borderRadius: 2,
            width: phase === "fade" ? "100%" : phase === "logo" ? "60%" : "20%",
            transition: "width 1.2s ease",
          }}
        />
      </div>
    </div>
  );
}
