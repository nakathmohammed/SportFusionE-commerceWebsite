import { useState, useMemo } from "react";
import { products } from "../data/products";
import type { Product } from "../data/products";
import ProductCard from "../components/ProductCard";
import mensBanner from "@/imports/mens_page_banner.png";

type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail";

interface Props {
  navigate: (page: Page, opts?: Record<string, unknown>) => void;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
}

const CATEGORY_TABS = ["All Products", "Shoes", "Apparel", "Accessories"] as const;
const SPORTS = ["All", "Running", "Basketball", "Golf", "Tennis", "Baseball"] as const;
const BRANDS = ["All", "Nike", "Adidas", "Puma", "Under Armour", "Reebok"] as const;

const SORT_OPTIONS = [
  { value: "bestselling", label: "Best Selling" },
  { value: "newest", label: "Newest" },
  { value: "priceasc", label: "Price: Low to High" },
  { value: "pricedesc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

const allMen = products.filter((p) => p.gender === "men");

export default function MenPage({ navigate, onProductClick, onAddToCart }: Props) {
  const [activeTab, setActiveTab] = useState<string>("All Products");
  const [activeSport, setActiveSport] = useState<string>("All");
  const [activeBrand, setActiveBrand] = useState<string>("All");
  const [sortBy, setSortBy] = useState("bestselling");
  const [priceMax, setPriceMax] = useState(300);

  const filtered = useMemo(() => {
    let list = allMen.filter((p) => {
      if (activeTab !== "All Products" && p.category !== activeTab) return false;
      if (activeSport !== "All" && p.sport !== activeSport) return false;
      if (activeBrand !== "All" && p.brand !== activeBrand) return false;
      if (p.price > priceMax) return false;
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
  }, [activeTab, activeSport, activeBrand, sortBy, priceMax]);

  const saleItems = allMen.filter((p) => p.isSale);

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
            background: "linear-gradient(90deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)",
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
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px rgba(53,148,61,0.4)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "none";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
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
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "#7CFC89";
                (e.currentTarget as HTMLElement).style.color = "#7CFC89";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.5)";
                (e.currentTarget as HTMLElement).style.color = "#fff";
              }}
            >
              Sale Items
            </button>
          </div>
        </div>
      </div>

      {/* Category tabs + sort */}
      <div style={{ padding: "0 24px", borderBottom: "1px solid rgba(255,255,255,0.07)", background: "#080808" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "stretch", gap: 0 }}>
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: "16px 24px",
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
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", paddingLeft: 12 }}>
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
          {SPORTS.map((sport) => (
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
      <section style={{ padding: "36px 24px 80px" }}>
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
              <h3
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "0.9rem",
                  color: "#7CFC89",
                  letterSpacing: "0.1em",
                  marginBottom: 16,
                }}
              >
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

              {/* Price */}
              <div style={{ marginBottom: 20 }}>
                <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.7rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 10 }}>
                  Max Price: £{priceMax}
                </p>
                <input
                  type="range"
                  min={20}
                  max={300}
                  value={priceMax}
                  onChange={(e) => setPriceMax(Number(e.target.value))}
                  style={{ width: "100%", accentColor: "#35943D" }}
                />
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.68rem", color: "rgba(255,255,255,0.3)" }}>£20</span>
                  <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.68rem", color: "rgba(255,255,255,0.3)" }}>£300</span>
                </div>
              </div>

              {/* Clear */}
              <button
                onClick={() => { setActiveTab("All Products"); setActiveSport("All"); setActiveBrand("All"); setPriceMax(300); setSortBy("bestselling"); }}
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
                Clear Filters
              </button>
            </div>
          </aside>

          {/* Grid */}
          <main style={{ flex: 1 }}>
            <div style={{ marginBottom: 16, display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.82rem", color: "rgba(255,255,255,0.4)" }}>
                {filtered.length} products
              </span>
              {(activeSport !== "All" || activeBrand !== "All" || activeTab !== "All Products") && (
                <button
                  onClick={() => { setActiveTab("All Products"); setActiveSport("All"); setActiveBrand("All"); }}
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.75rem",
                    color: "#E31837",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  × Clear filters
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 20px" }}>
                <p style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.4rem", color: "#fff", marginBottom: 8 }}>
                  NO PRODUCTS FOUND
                </p>
                <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.85rem", color: "rgba(255,255,255,0.4)" }}>
                  Try a different filter combination.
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

      {/* Hot Deals */}
      {saleItems.length > 0 && (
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
                  SALE — UP TO 50% OFF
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
              {saleItems.map((product) => (
                <ProductCard key={product.id} product={product} onClick={onProductClick} onAddToCart={onAddToCart} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
