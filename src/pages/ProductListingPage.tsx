import { useState } from "react";
import { products } from "../data/products";
import { Product } from "../data/products";
import ProductCard from "../components/ProductCard";

type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail";

interface Props {
  navigate: (page: Page, opts?: Record<string, unknown>) => void;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
  filter?: { gender?: string; category?: string; brand?: string; sale?: boolean; search?: string; sport?: string };
}

export default function ProductListingPage({ navigate, onProductClick, onAddToCart, filter }: Props) {
  const [genderFilter, setGenderFilter] = useState<string>(filter?.gender || "all");
  const [categoryFilter, setCategoryFilter] = useState<string>(filter?.category || "all");
  const [brandFilter, setBrandFilter] = useState<string>(filter?.brand || "all");
  const [sortBy, setSortBy] = useState("featured");
  const [priceMax, setPriceMax] = useState(300);
  const [saleOnly, setSaleOnly] = useState(filter?.sale || false);

  const genders = ["all", "men", "women", "kids", "unisex"];
  const categories = ["all", "Shoes", "Apparel", "Accessories"];
  const brandOptions = ["all", "Nike", "Adidas", "Puma", "Under Armour", "Reebok", "New Balance"];

  let filtered = products.filter((p) => {
    if (genderFilter !== "all" && p.gender !== genderFilter) return false;
    if (categoryFilter !== "all" && p.category !== categoryFilter) return false;
    if (brandFilter !== "all" && p.brand !== brandFilter) return false;
    if (p.price > priceMax) return false;
    if (saleOnly && !p.isSale) return false;
    if (filter?.search) {
      const q = filter.search.toLowerCase();
      if (!p.name.toLowerCase().includes(q) && !p.brand.toLowerCase().includes(q) && !p.sport?.toLowerCase().includes(q)) return false;
    }
    if (filter?.sport && p.sport?.toLowerCase() !== filter.sport.toLowerCase()) return false;
    return true;
  });

  filtered = [...filtered].sort((a, b) => {
    if (sortBy === "priceasc") return a.price - b.price;
    if (sortBy === "pricedesc") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "newest") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  return (
    <div className="animate-page-in" style={{ background: "#000", minHeight: "100vh" }}>
      {/* Page header */}
      <div
        style={{
          padding: "48px 24px 32px",
          background: "linear-gradient(180deg, #0d1a0d 0%, #000 100%)",
          borderBottom: "1px solid rgba(53,148,61,0.15)",
        }}
      >
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12, fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.8rem", color: "rgba(255,255,255,0.4)" }}>
            <button onClick={() => navigate("home")} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.8rem", padding: 0 }}>Home</button>
            <span>›</span>
            <span style={{ color: "#7CFC89" }}>All Products</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div>
              <h1
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "clamp(2rem, 5vw, 3rem)",
                  color: "#fff",
                  letterSpacing: "0.04em",
                }}
              >
                {filter?.search ? `RESULTS FOR "${filter.search.toUpperCase()}"` : "ALL PRODUCTS"}
              </h1>
              <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.85rem", color: "rgba(255,255,255,0.45)", marginTop: 4 }}>
                {filtered.length} products found
              </p>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(53,148,61,0.3)",
                borderRadius: 6,
                padding: "10px 16px",
                color: "#fff",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.85rem",
                cursor: "pointer",
                outline: "none",
              }}
            >
              <option value="featured">Sort by: Featured</option>
              <option value="priceasc">Price: Low to High</option>
              <option value="pricedesc">Price: High to Low</option>
              <option value="rating">Best Rated</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>
      </div>

      {/* Quick filter chips */}
      <div style={{ padding: "14px 24px", borderBottom: "1px solid rgba(255,255,255,0.05)", background: "#080808" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.7rem", color: "rgba(255,255,255,0.3)", letterSpacing: "0.15em", flexShrink: 0 }}>
            GENDER:
          </span>
          {genders.map((g) => (
            <button
              key={g}
              onClick={() => setGenderFilter(g)}
              style={{
                padding: "5px 14px",
                borderRadius: 20,
                border: genderFilter === g ? "1px solid #35943D" : "1px solid rgba(255,255,255,0.1)",
                background: genderFilter === g ? "rgba(53,148,61,0.2)" : "transparent",
                color: genderFilter === g ? "#7CFC89" : "rgba(255,255,255,0.55)",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.78rem",
                cursor: "pointer",
                textTransform: "capitalize",
                transition: "all 0.15s",
              }}
            >
              {g === "all" ? "All" : g.charAt(0).toUpperCase() + g.slice(1)}
            </button>
          ))}
          <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.7rem", color: "rgba(255,255,255,0.3)", letterSpacing: "0.15em", marginLeft: 8, flexShrink: 0 }}>
            TYPE:
          </span>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategoryFilter(c)}
              style={{
                padding: "5px 14px",
                borderRadius: 20,
                border: categoryFilter === c ? "1px solid #35943D" : "1px solid rgba(255,255,255,0.1)",
                background: categoryFilter === c ? "rgba(53,148,61,0.2)" : "transparent",
                color: categoryFilter === c ? "#7CFC89" : "rgba(255,255,255,0.55)",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.78rem",
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              {c === "all" ? "All Types" : c}
            </button>
          ))}
          <label style={{ display: "flex", alignItems: "center", gap: 6, marginLeft: 8, cursor: "pointer" }}>
            <input
              type="checkbox"
              checked={saleOnly}
              onChange={(e) => setSaleOnly(e.target.checked)}
              style={{ accentColor: "#E31837" }}
            />
            <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.78rem", color: "#E31837" }}>
              Sale Only
            </span>
          </label>
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 24px 80px", display: "flex", gap: 28 }}>
        {/* Sidebar */}
        <aside style={{ width: 220, flexShrink: 0 }} className="hidden lg:block">
          <div
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(53,148,61,0.12)",
              borderRadius: 10,
              padding: "24px",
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
                marginBottom: 20,
              }}
            >
              FILTERS
            </h3>

            {/* Brand filter */}
            <div style={{ marginBottom: 20 }}>
              <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.7rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 10 }}>
                Brand
              </p>
              {brandOptions.map((b) => (
                <button
                  key={b}
                  onClick={() => setBrandFilter(b)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    padding: "7px 0",
                    background: "none",
                    border: "none",
                    borderBottom: "1px solid rgba(255,255,255,0.04)",
                    color: brandFilter === b ? "#7CFC89" : "rgba(255,255,255,0.6)",
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.82rem",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "color 0.15s",
                  }}
                >
                  <span>{b === "all" ? "All Brands" : b}</span>
                  {brandFilter === b && <span style={{ color: "#7CFC89" }}>✓</span>}
                </button>
              ))}
            </div>

            {/* Price range */}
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
                <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.7rem", color: "rgba(255,255,255,0.3)" }}>£20</span>
                <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.7rem", color: "rgba(255,255,255,0.3)" }}>£300</span>
              </div>
            </div>

            {/* Clear */}
            <button
              onClick={() => { setGenderFilter("all"); setCategoryFilter("all"); setBrandFilter("all"); setPriceMax(300); setSaleOnly(false); }}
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
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#35943D"; (e.currentTarget as HTMLElement).style.color = "#7CFC89"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)"; (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.4)"; }}
            >
              Clear All Filters
            </button>
          </div>
        </aside>

        {/* Product grid */}
        <main style={{ flex: 1 }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 24px" }}>
              <div style={{ fontSize: "3rem", marginBottom: 16 }}>🔍</div>
              <h3 style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.5rem", color: "#fff", marginBottom: 8 }}>
                NO PRODUCTS FOUND
              </h3>
              <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", color: "rgba(255,255,255,0.5)", marginBottom: 20 }}>
                Try adjusting your filters or browse all products.
              </p>
              <button
                onClick={() => { setGenderFilter("all"); setCategoryFilter("all"); setBrandFilter("all"); setPriceMax(300); setSaleOnly(false); }}
                style={{
                  background: "#35943D",
                  border: "none",
                  borderRadius: 6,
                  padding: "12px 28px",
                  color: "#fff",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 18 }}>
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} onClick={onProductClick} onAddToCart={onAddToCart} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
