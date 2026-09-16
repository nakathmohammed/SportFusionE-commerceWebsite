import { useEffect, useState } from "react";

export interface ToastMessage {
  id: number;
  message: string;
  type: "success" | "info" | "error";
  productImage?: string;
}

interface Props {
  toasts: ToastMessage[];
  onDismiss: (id: number) => void;
}

function ToastItem({ toast, onDismiss }: { toast: ToastMessage; onDismiss: (id: number) => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Mount animate in
    requestAnimationFrame(() => setVisible(true));
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onDismiss(toast.id), 350);
    }, 3500);
    return () => clearTimeout(t);
  }, [toast.id, onDismiss]);

  const colors = {
    success: { border: "rgba(53,148,61,0.5)", glow: "rgba(53,148,61,0.15)", icon: "#7CFC89" },
    info: { border: "rgba(124,252,137,0.3)", glow: "rgba(124,252,137,0.08)", icon: "#7CFC89" },
    error: { border: "rgba(227,24,55,0.5)", glow: "rgba(227,24,55,0.12)", icon: "#E31837" },
  };
  const c = colors[toast.type];

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "14px 16px",
        background: "#0d0d0d",
        border: `1px solid ${c.border}`,
        borderRadius: 10,
        boxShadow: `0 8px 32px rgba(0,0,0,0.6), 0 0 0 1px ${c.glow}`,
        minWidth: 280,
        maxWidth: 360,
        transform: visible ? "translateX(0)" : "translateX(120%)",
        opacity: visible ? 1 : 0,
        transition: "all 0.35s cubic-bezier(0.32,0,0.67,0)",
        cursor: "pointer",
      }}
      onClick={() => { setVisible(false); setTimeout(() => onDismiss(toast.id), 350); }}
    >
      {toast.productImage && (
        <div style={{ width: 44, height: 44, borderRadius: 6, overflow: "hidden", flexShrink: 0, border: "1px solid rgba(255,255,255,0.08)" }}>
          <img src={toast.productImage} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      )}
      {!toast.productImage && (
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: `${c.glow}`,
            border: `1px solid ${c.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {toast.type === "success" && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={c.icon} strokeWidth="2.5" strokeLinecap="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
          {toast.type === "info" && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={c.icon} strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
          )}
          {toast.type === "error" && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={c.icon} strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          )}
        </div>
      )}
      <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.85rem", color: "#fff", lineHeight: 1.4, flex: 1 }}>
        {toast.message}
      </p>
    </div>
  );
}

export default function Toast({ toasts, onDismiss }: Props) {
  return (
    <div
      style={{
        position: "fixed",
        bottom: 28,
        right: 28,
        zIndex: 3000,
        display: "flex",
        flexDirection: "column",
        gap: 10,
        pointerEvents: "none",
      }}
    >
      {toasts.map((toast) => (
        <div key={toast.id} style={{ pointerEvents: "auto" }}>
          <ToastItem toast={toast} onDismiss={onDismiss} />
        </div>
      ))}
    </div>
  );
}
