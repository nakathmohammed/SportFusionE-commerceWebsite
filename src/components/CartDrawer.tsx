import { useEffect } from "react";
import { CartItem } from "../App";

interface Props {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (productId: number, size: string) => void;
  onQtyChange: (productId: number, size: string, qty: number) => void;
  onCheckout: () => void;
}

export default function CartDrawer({ open, onClose, items, onRemove, onQtyChange, onCheckout }: Props) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const shipping = subtotal >= 50 ? 0 : 4.99;
  const total = subtotal + shipping;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.7)",
          zIndex: 2000,
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.3s ease",
          backdropFilter: "blur(4px)",
        }}
      />

      {/* Drawer */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "min(420px, 100vw)",
          background: "#0a0a0a",
          borderLeft: "1px solid rgba(53,148,61,0.25)",
          zIndex: 2001,
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.35s cubic-bezier(0.32,0,0.67,0)",
          display: "flex",
          flexDirection: "column",
          boxShadow: "-20px 0 60px rgba(0,0,0,0.8)",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "20px 24px",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: "1.3rem",
                color: "#fff",
                letterSpacing: "0.06em",
                marginBottom: 2,
              }}
            >
              YOUR CART
            </h2>
            <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.75rem", color: "rgba(255,255,255,0.4)" }}>
              {items.length} {items.length === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.06)",
              border: "none",
              color: "rgba(255,255,255,0.7)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.12)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)"; }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Free shipping progress */}
        {subtotal < 50 && (
          <div style={{ padding: "12px 24px", background: "rgba(53,148,61,0.08)", borderBottom: "1px solid rgba(53,148,61,0.12)" }}>
            <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.78rem", color: "#7CFC89", marginBottom: 6 }}>
              Add <strong>${(50 - subtotal).toFixed(2)}</strong> more for free shipping!
            </p>
            <div style={{ height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 2, overflow: "hidden" }}>
              <div
                style={{
                  height: "100%",
                  width: `${Math.min(100, (subtotal / 50) * 100)}%`,
                  background: "linear-gradient(90deg, #35943D, #7CFC89)",
                  borderRadius: 2,
                  transition: "width 0.4s ease",
                }}
              />
            </div>
          </div>
        )}
        {subtotal >= 50 && (
          <div style={{ padding: "10px 24px", background: "rgba(53,148,61,0.1)", borderBottom: "1px solid rgba(53,148,61,0.2)", display: "flex", alignItems: "center", gap: 8 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7CFC89" strokeWidth="2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.78rem", color: "#7CFC89" }}>
              You've unlocked <strong>free shipping!</strong>
            </p>
          </div>
        )}

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
          {items.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0" }}>
              <div style={{ fontSize: "3rem", marginBottom: 16, opacity: 0.4 }}>🛒</div>
              <p style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.1rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.06em", marginBottom: 8 }}>
                YOUR CART IS EMPTY
              </p>
              <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.82rem", color: "rgba(255,255,255,0.25)", marginBottom: 24 }}>
                Add some gear to get started.
              </p>
              <button
                onClick={onClose}
                style={{
                  background: "linear-gradient(135deg, #35943D, #254A2B)",
                  border: "none",
                  borderRadius: 6,
                  padding: "12px 28px",
                  color: "#fff",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontSize: "0.88rem",
                }}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  style={{
                    display: "flex",
                    gap: 14,
                    padding: "14px",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: 8,
                    background: "rgba(255,255,255,0.02)",
                    transition: "border-color 0.2s",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(53,148,61,0.25)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)"; }}
                >
                  {/* Image */}
                  <div
                    style={{
                      width: 72,
                      height: 72,
                      flexShrink: 0,
                      borderRadius: 6,
                      overflow: "hidden",
                      background: "rgba(20,30,20,0.5)",
                    }}
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: item.product.imageFit === "contain" ? "contain" : "cover",
                        padding: item.product.imageFit === "contain" ? 8 : 0,
                      }}
                    />
                  </div>

                  {/* Details */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.68rem", color: "#7CFC89", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 2 }}>
                      {item.product.brand}
                    </p>
                    <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.85rem", color: "#fff", fontWeight: 500, marginBottom: 4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {item.product.name}
                    </p>
                    <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.72rem", color: "rgba(255,255,255,0.4)", marginBottom: 8 }}>
                      Size: {item.size}
                    </p>

                    {/* Qty + price row */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 0, border: "1px solid rgba(255,255,255,0.1)", borderRadius: 4, overflow: "hidden" }}>
                        <button
                          onClick={() => onQtyChange(item.product.id, item.size, item.qty - 1)}
                          style={{ width: 26, height: 26, background: "rgba(255,255,255,0.04)", border: "none", color: "rgba(255,255,255,0.7)", cursor: "pointer", fontSize: "0.9rem", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.15s" }}
                          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(53,148,61,0.3)"; }}
                          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)"; }}
                        >
                          −
                        </button>
                        <span style={{ width: 28, textAlign: "center", fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.82rem", color: "#fff" }}>
                          {item.qty}
                        </span>
                        <button
                          onClick={() => onQtyChange(item.product.id, item.size, item.qty + 1)}
                          style={{ width: 26, height: 26, background: "rgba(255,255,255,0.04)", border: "none", color: "rgba(255,255,255,0.7)", cursor: "pointer", fontSize: "0.9rem", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.15s" }}
                          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(53,148,61,0.3)"; }}
                          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)"; }}
                        >
                          +
                        </button>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span style={{ fontFamily: "'Anton', sans-serif", fontSize: "0.95rem", color: item.product.isSale ? "#7CFC89" : "#fff", letterSpacing: "0.02em" }}>
                          ${(item.product.price * item.qty).toFixed(2)}
                        </span>
                        <button
                          onClick={() => onRemove(item.product.id, item.size)}
                          style={{ background: "none", border: "none", color: "rgba(255,255,255,0.25)", cursor: "pointer", padding: 2, transition: "color 0.15s", display: "flex" }}
                          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#E31837"; }}
                          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.25)"; }}
                          title="Remove"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4h6v2" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div
            style={{
              padding: "20px 24px",
              borderTop: "1px solid rgba(255,255,255,0.06)",
              background: "#080808",
              flexShrink: 0,
            }}
          >
            {/* Order summary */}
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.82rem", color: "rgba(255,255,255,0.5)" }}>Subtotal</span>
                <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.82rem", color: "#fff" }}>${subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.82rem", color: "rgba(255,255,255,0.5)" }}>Shipping</span>
                <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.82rem", color: shipping === 0 ? "#7CFC89" : "#fff" }}>
                  {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 10, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <span style={{ fontFamily: "'Anton', sans-serif", fontSize: "1rem", color: "#fff", letterSpacing: "0.04em" }}>TOTAL</span>
                <span style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.1rem", color: "#7CFC89", letterSpacing: "0.02em" }}>${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={onCheckout}
              style={{
                width: "100%",
                padding: "16px",
                background: "linear-gradient(135deg, #35943D, #254A2B)",
                border: "none",
                borderRadius: 8,
                color: "#fff",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontWeight: 700,
                fontSize: "0.95rem",
                cursor: "pointer",
                letterSpacing: "0.08em",
                transition: "all 0.2s",
                marginBottom: 8,
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "linear-gradient(135deg, #7CFC89, #35943D)"; (e.currentTarget as HTMLElement).style.color = "#000"; (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 24px rgba(53,148,61,0.4)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "linear-gradient(135deg, #35943D, #254A2B)"; (e.currentTarget as HTMLElement).style.color = "#fff"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
            >
              PROCEED TO CHECKOUT
            </button>
            <button
              onClick={onClose}
              style={{
                width: "100%",
                padding: "11px",
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 8,
                color: "rgba(255,255,255,0.5)",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.82rem",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.3)"; (e.currentTarget as HTMLElement).style.color = "#fff"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)"; (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)"; }}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
