import { products } from "../data/products";
import { Product } from "../data/products";
import ProductCard from "../components/ProductCard";

type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail";

interface Props {
  navigate: (page: Page, opts?: Record<string, unknown>) => void;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
}

const womenProducts = products.filter((p) => p.gender === "women");

export default function WomenPage({ navigate, onProductClick, onAddToCart }: Props) {
  return (
    <div className="animate-page-in" style={{ background: "#000" }}>
      {/* Hero */}
      <div
        style={{
          position: "relative",
          height: "clamp(320px, 50vw, 520px)",
          overflow: "hidden",
          background: "#0a0a0a",
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1711598850173-0b0a0f69b4f4?w=1600&h=600&fit=crop&auto=format"
          alt="Women's Collection"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(90deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)",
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
              fontSize: "0.72rem",
              letterSpacing: "0.3em",
              color: "#7CFC89",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            Women's Collection 2024
          </span>
          <h1
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: "clamp(3rem, 8vw, 6rem)",
              color: "#fff",
              lineHeight: 0.95,
              letterSpacing: "0.02em",
              marginBottom: 14,
            }}
          >
            WOMEN'S
          </h1>
          <p
            style={{
              fontFamily: "'Crimson Text', serif",
              fontSize: "1.3rem",
              fontStyle: "italic",
              color: "rgba(255,255,255,0.85)",
              marginBottom: 28,
            }}
          >
            Move without limits. Perform at your best.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button
              onClick={() => navigate("listing", { gender: "women" })}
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
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px rgba(53,148,61,0.4)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
            >
              Shop Women's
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
              View Sale
            </button>
          </div>
        </div>
      </div>

      {/* Category chips */}
      <div
        style={{
          padding: "20px 24px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          gap: 8,
          overflowX: "auto",
        }}
      >
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", gap: 8, width: "100%" }}>
          {["All", "Running", "Training", "Yoga", "Lifestyle", "Sale"].map((cat, i) => (
            <button
              key={cat}
              style={{
                padding: "8px 20px",
                borderRadius: 20,
                border: i === 0 ? "1px solid #35943D" : "1px solid rgba(255,255,255,0.12)",
                background: i === 0 ? "rgba(53,148,61,0.15)" : "transparent",
                color: i === 0 ? "#7CFC89" : "rgba(255,255,255,0.6)",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.82rem",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#35943D"; (e.currentTarget as HTMLElement).style.color = "#7CFC89"; }}
              onMouseLeave={(e) => {
                if (i !== 0) {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)";
                  (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.6)";
                }
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products */}
      <section style={{ padding: "40px 24px 80px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.85rem", color: "rgba(255,255,255,0.5)" }}>
              Showing {womenProducts.length} products
            </p>
            <select
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 4,
                padding: "8px 14px",
                color: "#fff",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.82rem",
                cursor: "pointer",
                outline: "none",
              }}
            >
              <option>Best Selling</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
            </select>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 20 }}>
            {womenProducts.map((product) => (
              <ProductCard key={product.id} product={product} onClick={onProductClick} onAddToCart={onAddToCart} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
