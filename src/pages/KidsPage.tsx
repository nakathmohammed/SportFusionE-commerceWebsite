import { products } from "../data/products";
import { Product } from "../data/products";
import ProductCard from "../components/ProductCard";

type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail";

interface Props {
  navigate: (page: Page, opts?: Record<string, unknown>) => void;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
}

const kidsProducts = products.filter((p) => p.gender === "kids");

export default function KidsPage({ navigate, onProductClick, onAddToCart }: Props) {
  return (
    <div className="animate-page-in" style={{ background: "#000" }}>
      {/* Hero */}
      <div
        style={{
          position: "relative",
          height: "clamp(280px, 45vw, 480px)",
          overflow: "hidden",
          background: "#0a0a0a",
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1778764205580-15e6f081e074?w=1600&h=600&fit=crop&auto=format"
          alt="Kids' Collection"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 20%" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(90deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)",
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
            Kids' Collection 2024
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
            KIDS'
          </h1>
          <p
            style={{
              fontFamily: "'Kantumruy Pro', sans-serif",
              fontSize: "1rem",
              color: "rgba(255,255,255,0.8)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 28,
            }}
          >
            PLAY HARD. DREAM BIG.
          </p>
          <button
            onClick={() => navigate("listing", { gender: "kids" })}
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
              width: "fit-content",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px rgba(53,148,61,0.4)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
          >
            Shop Kids'
          </button>
        </div>
      </div>

      {/* Age group filter */}
      <div style={{ padding: "20px 24px", background: "#0a0a0a", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", gap: 12, flexWrap: "wrap" }}>
          <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.12em", textTransform: "uppercase", alignSelf: "center" }}>
            Age Group:
          </span>
          {["All Ages", "Toddler (0-4)", "Little Kids (4-7)", "Big Kids (7-14)"].map((age, i) => (
            <button
              key={age}
              style={{
                padding: "7px 18px",
                borderRadius: 20,
                border: i === 0 ? "1px solid #35943D" : "1px solid rgba(255,255,255,0.12)",
                background: i === 0 ? "rgba(53,148,61,0.15)" : "transparent",
                color: i === 0 ? "#7CFC89" : "rgba(255,255,255,0.6)",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.8rem",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {age}
            </button>
          ))}
        </div>
      </div>

      {/* Products */}
      <section style={{ padding: "40px 24px 80px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
            <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.6rem", color: "#fff", letterSpacing: "0.04em" }}>
              ALL KIDS' PRODUCTS
            </h2>
            <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.82rem", color: "rgba(255,255,255,0.4)" }}>
              {kidsProducts.length} products
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 20 }}>
            {kidsProducts.map((product) => (
              <ProductCard key={product.id} product={product} onClick={onProductClick} onAddToCart={onAddToCart} />
            ))}
          </div>

          {/* Upsell Banner */}
          <div
            style={{
              marginTop: 48,
              borderRadius: 12,
              background: "linear-gradient(135deg, #254A2B 0%, #0d1a0d 50%, #254A2B 100%)",
              padding: "32px 40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 20,
              border: "1px solid rgba(124,252,137,0.15)",
            }}
          >
            <div>
              <h3 style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.6rem", color: "#fff", letterSpacing: "0.04em", marginBottom: 8 }}>
                BACK TO SCHOOL DEALS
              </h3>
              <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.9rem", color: "rgba(255,255,255,0.7)" }}>
                Up to 30% off selected kids' footwear and apparel
              </p>
            </div>
            <button
              onClick={() => navigate("sale")}
              style={{
                background: "#7CFC89",
                border: "none",
                borderRadius: 6,
                padding: "14px 32px",
                color: "#000",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontWeight: 700,
                fontSize: "0.9rem",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#9EF18A"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#7CFC89"; }}
            >
              Shop Deals
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
