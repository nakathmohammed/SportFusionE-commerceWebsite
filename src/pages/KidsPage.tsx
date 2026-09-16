import { useState, useMemo } from "react";
import { products } from "../data/products";
import type { Product } from "../data/products";
import ProductCard from "../components/ProductCard";

type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail";

interface Props {
  navigate: (page: Page, opts?: Record<string, unknown>) => void;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
}

type AgeGroup = "All Ages" | "Toddler (0-4)" | "Little Kids (4-7)" | "Big Kids (7-14)";
const AGE_GROUPS: AgeGroup[] = ["All Ages", "Toddler (0-4)", "Little Kids (4-7)", "Big Kids (7-14)"];

const AGE_MAP: Record<AgeGroup, string | null> = {
  "All Ages": null,
  "Toddler (0-4)": "toddler",
  "Little Kids (4-7)": "little",
  "Big Kids (7-14)": "big",
};

const SPORT_CHIPS = ["All", "Running", "Basketball", "Golf", "Tennis", "Baseball"] as const;
const CATEGORY_TABS = ["All Products", "Shoes", "Apparel", "Accessories"] as const;
const BRANDS = ["All", "Nike", "Adidas", "Puma", "Under Armour", "Reebok"] as const;

const SORT_OPTIONS = [
  { value: "bestselling", label: "Best Selling" },
  { value: "newest", label: "Newest" },
  { value: "priceasc", label: "Price: Low to High" },
  { value: "pricedesc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

const allKids = products.filter((p) => p.gender === "kids");

export default function KidsPage({ navigate, onProductClick, onAddToCart }: Props) {
  const [ageGroup, setAgeGroup] = useState<AgeGroup>("All Ages");
  const [activeSport, setActiveSport] = useState<string>("All");
  const [activeTab, setActiveTab] = useState<string>("All Products");
  const [activeBrand, setActiveBrand] = useState<string>("All");
  const [sortBy, setSortBy] = useState("bestselling");

  const filtered = useMemo(() => {
    const ageKey = AGE_MAP[ageGroup];
    let list = allKids.filter((p) => {
      if (ageKey && p.ageGroup !== ageKey) return false;
      if (activeSport !== "All" && p.sport !== activeSport) return false;
      if (activeTab !== "All Products" && p.category !== activeTab) return false;
      if (activeBrand !== "All" && p.brand !== activeBrand) return false;
      return true;
    });

    list = [...list].sort((a, b) => {
      if (sortBy === "priceasc") return a.price - b.price;
      if (sortBy === "pricedesc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "newest") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });

    return list;
  }, [ageGroup, activeSport, activeTab, activeBrand, sortBy]);

  const hasActiveFilter = ageGroup !== "All Ages" || activeSport !== "All" || activeTab !== "All Products" || activeBrand !== "All";

  const saleKids = allKids.filter((p) => p.isSale);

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
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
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
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px rgba(53,148,61,0.4)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "none";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              Shop All Kids'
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
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "#7CFC89";
                (e.currentTarget as HTMLElement).style.color = "#7CFC89";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.5)";
                (e.currentTarget as HTMLElement).style.color = "#fff";
              }}
            >
              View Sale
            </button>
          </div>
        </div>
      </div>

      {/* Age group filter */}
      <div style={{ padding: "14px 24px", background: "#0a0a0a", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.72rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.15em", textTransform: "uppercase", flexShrink: 0 }}>
            Age Group:
          </span>
          {AGE_GROUPS.map((age) => (
            <button
              key={age}
              onClick={() => setAgeGroup(age)}
              style={{
                padding: "7px 18px",
                borderRadius: 20,
                border: ageGroup === age ? "1px solid #35943D" : "1px solid rgba(255,255,255,0.12)",
                background: ageGroup === age ? "rgba(53,148,61,0.15)" : "transparent",
                color: ageGroup === age ? "#7CFC89" : "rgba(255,255,255,0.6)",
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

      {/* Category tabs + sort */}
      <div style={{ padding: "0 24px", borderBottom: "1px solid rgba(255,255,255,0.07)", background: "#080808" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "stretch" }}>
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: "14px 22px",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontWeight: activeTab === tab ? 600 : 400,
                fontSize: "0.85rem",
                color: activeTab === tab ? "#7CFC89" : "rgba(255,255,255,0.55)",
                background: "none",
                border: "none",
                borderBottom: activeTab === tab ? "2px solid #35943D" : "2px solid transparent",
                cursor: "pointer",
                transition: "all 0.2s",
                whiteSpace: "nowrap",
              }}
            >
              {tab}
            </button>
          ))}
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center" }}>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                background: "#111",
                border: "1px solid rgba(53,148,61,0.25)",
                borderRadius: 4,
                padding: "6px 12px",
                color: "#fff",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.8rem",
                cursor: "pointer",
                outline: "none",
              }}
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value} style={{ background: "#111", color: "#fff" }}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Sport chips */}
      <div style={{ padding: "12px 24px", borderBottom: "1px solid rgba(255,255,255,0.04)", background: "#050505" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.68rem", color: "rgba(255,255,255,0.3)", letterSpacing: "0.15em", flexShrink: 0 }}>
            SPORT:
          </span>
          {SPORT_CHIPS.map((sport) => (
            <button
              key={sport}
              onClick={() => setActiveSport(sport)}
              style={{
                padding: "5px 14px",
                borderRadius: 20,
                border: activeSport === sport ? "1px solid #35943D" : "1px solid rgba(255,255,255,0.1)",
                background: activeSport === sport ? "rgba(53,148,61,0.18)" : "transparent",
                color: activeSport === sport ? "#7CFC89" : "rgba(255,255,255,0.5)",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.78rem",
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              {sport}
            </button>
          ))}
        </div>
      </div>

      {/* Main: sidebar + grid */}
      <section style={{ padding: "36px 24px 64px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", gap: 28 }}>
          {/* Sidebar */}
          <aside style={{ width: 200, flexShrink: 0 }} className="hidden lg:block">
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
              <h3 style={{ fontFamily: "'Anton', sans-serif", fontSize: "0.9rem", color: "#7CFC89", letterSpacing: "0.1em", marginBottom: 16 }}>
                FILTER BY
              </h3>

              {/* Brand */}
              <div style={{ marginBottom: 20 }}>
                <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.7rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 10 }}>
                  Brand
                </p>
                {BRANDS.map((b) => (
                  <button
                    key={b}
                    onClick={() => setActiveBrand(b)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "100%",
                      padding: "7px 0",
                      background: "none",
                      border: "none",
                      borderBottom: "1px solid rgba(255,255,255,0.04)",
                      color: activeBrand === b ? "#7CFC89" : "rgba(255,255,255,0.6)",
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontSize: "0.82rem",
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "color 0.15s",
                    }}
                  >
                    <span>{b === "All" ? "All Brands" : b}</span>
                    {activeBrand === b && <span style={{ color: "#7CFC89" }}>✓</span>}
                  </button>
                ))}
              </div>

              {/* Clear */}
              <button
                onClick={() => { setAgeGroup("All Ages"); setActiveSport("All"); setActiveTab("All Products"); setActiveBrand("All"); setSortBy("bestselling"); }}
                style={{
                  width: "100%",
                  padding: "8px",
                  background: "none",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 4,
                  color: "rgba(255,255,255,0.4)",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontSize: "0.78rem",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "#35943D";
                  (e.currentTarget as HTMLElement).style.color = "#7CFC89";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
                  (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.4)";
                }}
              >
                Clear All
              </button>
            </div>
          </aside>

          {/* Grid */}
          <main style={{ flex: 1 }}>
            <div style={{ marginBottom: 16, display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.3rem", color: "#fff", letterSpacing: "0.04em" }}>
                {ageGroup === "All Ages" ? "ALL KIDS'" : ageGroup.toUpperCase()}
                {activeSport !== "All" ? ` — ${activeSport.toUpperCase()}` : ""}
              </h2>
              <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.8rem", color: "rgba(255,255,255,0.4)", marginLeft: 8 }}>
                {filtered.length} products
              </span>
              {hasActiveFilter && (
                <button
                  onClick={() => { setAgeGroup("All Ages"); setActiveSport("All"); setActiveTab("All Products"); setActiveBrand("All"); }}
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.75rem",
                    color: "#E31837",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    marginLeft: "auto",
                  }}
                >
                  × Clear filters
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 20px" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>🔍</div>
                <p style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.4rem", color: "#fff", marginBottom: 8 }}>
                  NO PRODUCTS FOUND
                </p>
                <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.85rem", color: "rgba(255,255,255,0.4)" }}>
                  Try a different age group or sport filter.
                </p>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 20 }}>
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} onClick={onProductClick} onAddToCart={onAddToCart} />
                ))}
              </div>
            )}
          </main>
        </div>
      </section>

      {/* Back to school promo */}
      {saleKids.length > 0 && (
        <div
          style={{
            margin: "0 24px 60px",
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
              Up to 30% off selected kids' footwear and apparel — {saleKids.length} items on sale now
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
      )}
    </div>
  );
}
