import { useEffect, useState } from "react";
import sfLogo from "@/imports/SPORTFUSION_LOGO2-1.png";

interface Props {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: Props) {
  const [phase, setPhase] = useState<"mark" | "logo" | "fade">("mark");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("logo"), 700);
    const t2 = setTimeout(() => setPhase("fade"), 2000);
    const t3 = setTimeout(() => onComplete(), 2700);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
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
        gap: 32,
        animation: phase === "fade" ? "screenFadeOut 0.7s ease 0.2s forwards" : undefined,
      }}
    >
      {/* S-mark pulse ring — visible only during 'mark' phase */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: phase === "mark" ? 1 : 0,
          transition: "opacity 0.4s ease",
          position: "absolute",
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            border: "2px solid rgba(124,252,137,0.4)",
            animation: "logoMarkPulse 1.4s ease infinite",
          }}
        />
      </div>

      {/* Full logo — fades/scales in after mark phase */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 0,
          animation:
            phase === "mark"
              ? "scaleIn 0.6s cubic-bezier(0.34,1.56,0.64,1) forwards"
              : phase === "logo"
              ? "logoReveal 0.55s cubic-bezier(0.22,1,0.36,1) forwards"
              : undefined,
          opacity: 0,
        }}
      >
        <img
          src={sfLogo}
          alt="SportFusion"
          style={{
            width: "clamp(220px, 40vw, 320px)",
            objectFit: "contain",
            filter:
              phase === "logo" || phase === "fade"
                ? "drop-shadow(0 0 24px rgba(124,252,137,0.5))"
                : "drop-shadow(0 0 8px rgba(124,252,137,0.2))",
            transition: "filter 0.6s ease",
          }}
        />
      </div>

      {/* Loading bar */}
      <div
        style={{
          width: 200,
          height: 2,
          background: "rgba(255,255,255,0.08)",
          borderRadius: 2,
          overflow: "hidden",
          opacity: phase === "logo" || phase === "fade" ? 1 : 0,
          transition: "opacity 0.4s ease",
        }}
      >
        <div
          style={{
            height: "100%",
            background: "linear-gradient(90deg, #35943D, #7CFC89)",
            borderRadius: 2,
            width: phase === "fade" ? "100%" : phase === "logo" ? "55%" : "10%",
            transition: "width 1.2s ease",
          }}
        />
      </div>
    </div>
  );
}
