import { products } from "../data/products";
import { Product } from "../data/products";
import ProductCard from "../components/ProductCard";
import mensBanner from "@/imports/mens_page_banner.png";

type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail";

interface Props {
  navigate: (page: Page, opts?: Record<string, unknown>) => void;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
}

const menProducts = products.filter((p) => p.gender === "men");

export default function MenPage({ navigate, onProductClick, onAddToCart }: Props) {
  return (
    <div className="animate-page-in" style={{ background: "#000" }}>
      {/* Hero Banner */}
      <div style={{ position: "relative", height: "clamp(320px, 50vw, 560px)", overflow: "hidden" }}>
        <img
          src={mensBanner}
          alt="Men's Collection — Gear Up. Play Strong."
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 60px",
          }}
        >
          <span
            style={{
              fontFamily: "'Kantumruy Pro', sans-serif",
              fontSize: "0.75rem",
              letterSpacing: "0.3em",
              color: "#7CFC89",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            Men's Collection 2024
          </span>
          <h1
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: "clamp(3rem, 8vw, 6rem)",
              color: "#fff",
              lineHeight: 0.95,
              letterSpacing: "0.02em",
              marginBottom: 16,
            }}
          >
            MEN'S
          </h1>
          <p
            style={{
              fontFamily: "'Kantumruy Pro', sans-serif",
              fontSize: "1rem",
              color: "rgba(255,255,255,0.8)",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: 28,
            }}
          >
            GEAR UP. PLAY STRONG.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button
              onClick={() => navigate("listing", { gender: "men" })}
              style={{
                background: "linear-gradient(135deg, #35943D, #254A2B)",
                border: "none",
                borderRadius: 6,
                padding: "14px 32px",
                color: "#fff",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontWeight: 700,
                fontSize: "0.9rem",
                cursor: "pointer",
                letterSpacing: "0.04em",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px rgba(53,148,61,0.4)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
            >
              Shop All Men's
            </button>
            <button
              onClick={() => navigate("sale")}
              style={{
                background: "transparent",
                border: "2px solid rgba(255,255,255,0.5)",
                borderRadius: 6,
                padding: "14px 32px",
                color: "#fff",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontWeight: 600,
                fontSize: "0.9rem",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#7CFC89"; (e.currentTarget as HTMLElement).style.color = "#7CFC89"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.5)"; (e.currentTarget as HTMLElement).style.color = "#fff"; }}
            >
              Sale Items
            </button>
          </div>
        </div>
      </div>

      {/* Membership ticker */}
      <div
        style={{
          background: "#0d1a0d",
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(53,148,61,0.2)",
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.4)" }}>‹</button>
          <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.82rem", color: "#7CFC89" }}>
            🚀 Members: Free Shipping on orders £50+
          </span>
          <button style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.4)" }}>›</button>
        </div>
        <button
          onClick={() => navigate("listing", { gender: "men" })}
          style={{
            fontFamily: "'Kantumruy Pro', sans-serif",
            fontSize: "0.75rem",
            color: "#7CFC89",
            background: "none",
            border: "1px solid rgba(53,148,61,0.4)",
            borderRadius: 4,
            padding: "4px 14px",
            cursor: "pointer",
          }}
        >
          Join Free →
        </button>
      </div>

      {/* Category filter tabs */}
      <div style={{ padding: "24px 24px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", gap: 0 }}>
          {["All Products", "Shoes", "Clothing", "Accessories"].map((tab, i) => (
            <button
              key={tab}
              style={{
                padding: "12px 24px",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontWeight: i === 0 ? 600 : 400,
                fontSize: "0.85rem",
                color: i === 0 ? "#7CFC89" : "rgba(255,255,255,0.6)",
                background: "none",
                border: "none",
                borderBottom: i === 0 ? "2px solid #35943D" : "2px solid transparent",
                cursor: "pointer",
                transition: "all 0.2s",
                whiteSpace: "nowrap",
              }}
            >
              {tab}
            </button>
          ))}
          <div style={{ marginLeft: "auto", display: "flex", gap: 8, paddingBottom: 12, alignItems: "center" }}>
            <select
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 4,
                padding: "6px 12px",
                color: "#fff",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.8rem",
                cursor: "pointer",
                outline: "none",
              }}
            >
              <option value="bestselling">Best Selling</option>
              <option value="newest">Newest</option>
              <option value="priceasc">Price: Low to High</option>
              <option value="pricedesc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products grid */}
      <section style={{ padding: "40px 24px 80px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", gap: 32 }}>
          {/* Sidebar */}
          <div style={{ width: 200, flexShrink: 0 }} className="hidden lg:block">
            <div
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(53,148,61,0.15)",
                borderRadius: 8,
                padding: "20px",
                position: "sticky",
                top: 80,
              }}
            >
              <h3
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "1rem",
                  color: "#7CFC89",
                  letterSpacing: "0.08em",
                  marginBottom: 16,
                }}
              >
                FILTER BY
              </h3>
              <div style={{ marginBottom: 16 }}>
                <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.12em", marginBottom: 8 }}>
                  CATEGORY
                </p>
                {["Brands...", "Nike", "Adidas", "Puma", "Under Armour", "Reebok"].map((b) => (
                  <label key={b} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, cursor: "pointer" }}>
                    <input type="checkbox" style={{ accentColor: "#35943D" }} />
                    <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.82rem", color: "rgba(255,255,255,0.7)" }}>
                      {b}
                    </span>
                  </label>
                ))}
              </div>
              <div>
                <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.12em", marginBottom: 8 }}>
                  SPORT
                </p>
                {["Running", "Training", "Basketball", "Football", "Lifestyle"].map((s) => (
                  <label key={s} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, cursor: "pointer" }}>
                    <input type="checkbox" style={{ accentColor: "#35943D" }} />
                    <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.82rem", color: "rgba(255,255,255,0.7)" }}>
                      {s}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Grid */}
          <div style={{ flex: 1 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                gap: 20,
              }}
            >
              {menProducts.map((product) => (
                <ProductCard key={product.id} product={product} onClick={onProductClick} onAddToCart={onAddToCart} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hot Deals For Men */}
      <section
        style={{
          padding: "40px 24px 60px",
          background: "linear-gradient(180deg, #000 0%, #0d1a0d 50%, #000 100%)",
          borderTop: "1px solid rgba(53,148,61,0.15)",
        }}
      >
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 24 }}>
            <div>
              <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.72rem", letterSpacing: "0.2em", color: "#E31837", textTransform: "uppercase", marginBottom: 6 }}>
                🔥 Hot Deals For Men
              </p>
              <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.8rem", color: "#fff", letterSpacing: "0.02em" }}>
                NOW 50% OFF
              </h2>
            </div>
            <button
              onClick={() => navigate("sale")}
              style={{
                background: "linear-gradient(135deg, #E31837, #FF4757)",
                border: "none",
                borderRadius: 4,
                padding: "8px 20px",
                color: "#fff",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontWeight: 700,
                fontSize: "0.8rem",
                cursor: "pointer",
              }}
            >
              SHOP SALE
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
            {menProducts.filter((p) => p.isSale).map((product) => (
              <ProductCard key={product.id} product={product} onClick={onProductClick} onAddToCart={onAddToCart} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
