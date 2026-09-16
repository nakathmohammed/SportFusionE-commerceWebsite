import { useState, useMemo } from "react";
import { products } from "../data/products";
import { Product } from "../data/products";
import ProductCard from "../components/ProductCard";

type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail" | "about" | "contact" | "faq" | "shipping" | "returns" | "sizeguide" | "trackorder";

interface Props {
  navigate: (page: Page, opts?: Record<string, unknown>) => void;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
}

const TABS = ["All Sale", "Footwear", "Apparel", "Accessories"] as const;
type Tab = (typeof TABS)[number];
const PAGE_SIZE = 8;

export default function SalePage({ navigate: _navigate, onProductClick, onAddToCart }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("All Sale");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const allSale = useMemo(() => products.filter((p) => p.isSale), []);

  const filtered = useMemo(() => {
    if (activeTab === "All Sale") return allSale;
    if (activeTab === "Footwear") return allSale.filter((p) => p.category === "Shoes");
    if (activeTab === "Apparel") return allSale.filter((p) => p.category === "Apparel");
    return allSale.filter((p) => p.category === "Accessories");
  }, [activeTab, allSale]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    setVisibleCount(PAGE_SIZE);
  };

  const categoryCounts: Record<Tab, number> = {
    "All Sale": allSale.length,
    Footwear: allSale.filter((p) => p.category === "Shoes").length,
    Apparel: allSale.filter((p) => p.category === "Apparel").length,
    Accessories: allSale.filter((p) => p.category === "Accessories").length,
  };

  return (
    <div className="animate-page-in" style={{ background: "#000" }}>
      {/* Hero */}
      <div
        style={{
          position: "relative",
          padding: "72px 24px 60px",
          background: "linear-gradient(135deg, #1a0003 0%, #000 40%, #0d1a0d 100%)",
          borderBottom: "1px solid rgba(53,148,61,0.15)",
          textAlign: "center",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontFamily: "'Anton', sans-serif",
            fontSize: "clamp(8rem, 20vw, 18rem)",
            color: "rgba(227,24,55,0.05)",
            letterSpacing: "0.02em",
            userSelect: "none",
            lineHeight: 1,
            whiteSpace: "nowrap",
          }}
        >
          SALE
        </div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <span
            style={{
              display: "inline-block",
              background: "linear-gradient(135deg, #E31837, #FF4757)",
              borderRadius: 4,
              padding: "4px 16px",
              fontFamily: "'Kantumruy Pro', sans-serif",
              fontSize: "0.72rem",
              letterSpacing: "0.2em",
              color: "#fff",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Limited Time Offers
          </span>
          <h1
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: "clamp(3rem, 8vw, 6rem)",
              color: "#fff",
              letterSpacing: "0.02em",
              marginBottom: 8,
              lineHeight: 1,
            }}
          >
            SEASON{" "}
            <span style={{ color: "#E31837", textShadow: "0 0 30px rgba(227,24,55,0.4)" }}>SALE</span>
          </h1>
          <p
            style={{
              fontFamily: "'Crimson Text', serif",
              fontStyle: "italic",
              fontSize: "1.3rem",
              color: "rgba(255,255,255,0.65)",
              marginBottom: 24,
            }}
          >
            Up to 50% off across all top brands.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            {[
              { label: "Up to 50% OFF", sub: "Footwear" },
              { label: "Up to 40% OFF", sub: "Apparel" },
              { label: "Buy 1 Get 1", sub: "Selected Items" },
            ].map((deal) => (
              <div
                key={deal.label}
                style={{
                  padding: "14px 24px",
                  border: "1px solid rgba(227,24,55,0.3)",
                  borderRadius: 8,
                  background: "rgba(227,24,55,0.08)",
                  textAlign: "center",
                }}
              >
                <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.1rem", color: "#E31837", letterSpacing: "0.04em" }}>
                  {deal.label}
                </div>
                <div style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.72rem", color: "rgba(255,255,255,0.5)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  {deal.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter tabs */}
      <div style={{ padding: "16px 24px", borderBottom: "1px solid rgba(255,255,255,0.06)", background: "#080808" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => handleTabChange(tab)}
                  style={{
                    padding: "7px 18px",
                    borderRadius: 4,
                    border: active ? "1px solid #E31837" : "1px solid rgba(255,255,255,0.12)",
                    background: active ? "rgba(227,24,55,0.1)" : "transparent",
                    color: active ? "#E31837" : "rgba(255,255,255,0.6)",
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.82rem",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  {tab}
                  <span style={{ marginLeft: 6, fontSize: "0.72rem", color: active ? "rgba(227,24,55,0.7)" : "rgba(255,255,255,0.35)" }}>
                    ({categoryCounts[tab]})
                  </span>
                </button>
              );
            })}
          </div>
          <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.82rem", color: "rgba(255,255,255,0.4)" }}>
            Showing {visible.length} of {filtered.length} items
          </span>
        </div>
      </div>

      {/* Products grid */}
      <section style={{ padding: "40px 24px 80px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          {visible.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 0", color: "rgba(255,255,255,0.4)", fontFamily: "'Kantumruy Pro', sans-serif" }}>
              No sale items in this category right now.
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 20 }}>
              {visible.map((product) => (
                <ProductCard key={product.id} product={product} onClick={onProductClick} onAddToCart={onAddToCart} />
              ))}
            </div>
          )}

          {hasMore && (
            <div style={{ textAlign: "center", marginTop: 40 }}>
              <button
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                style={{
                  background: "transparent",
                  border: "2px solid rgba(53,148,61,0.5)",
                  borderRadius: 6,
                  padding: "14px 48px",
                  color: "#7CFC89",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  letterSpacing: "0.06em",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#35943D"; (e.currentTarget as HTMLElement).style.color = "#fff"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#7CFC89"; }}
              >
                LOAD MORE ({filtered.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Urgency banner */}
      <div
        style={{
          background: "linear-gradient(90deg, #8B0000, #E31837, #8B0000)",
          padding: "16px 24px",
          textAlign: "center",
        }}
      >
        <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.9rem", color: "#fff", letterSpacing: "0.08em" }}>
          SALE ENDS SOON — Don't miss out on these exclusive deals!
        </p>
      </div>
    </div>
  );
}
