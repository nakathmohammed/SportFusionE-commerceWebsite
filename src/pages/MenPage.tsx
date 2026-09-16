import { useState, useMemo } from "react";
import { products } from "../data/products";
import type { Product } from "../data/products";
import ProductCard from "../components/ProductCard";
import mensBanner from "@/imports/Mens_page_cutom.png";

type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail";

interface Props {
  navigate: (page: Page, opts?: Record<string, unknown>) => void;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
}

const CATEGORY_TABS = ["All Products", "Shoes", "Apparel", "Accessories"] as const;
const SPORTS = ["All", "Running", "Basketball", "Golf", "Tennis", "Baseball"] as const;
const BRANDS = ["Nike", "Adidas", "Puma", "Under Armour", "Reebok"] as const;

const SORT_OPTIONS = [
  { value: "bestselling", label: "Best Selling" },
  { value: "newest", label: "Newest" },
  { value: "priceasc", label: "Price: Low to High" },
  { value: "pricedesc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

const brandColors: Record<string, string> = {
  Nike: "#FF6B35",
  Adidas: "#ffffff",
  Puma: "#E31837",
  "Under Armour": "#1976D2",
  Reebok: "#CC0000",
};

const allMen = products.filter((p) => p.gender === "men");

export default function MenPage({ navigate, onProductClick, onAddToCart }: Props) {
  const [activeTab, setActiveTab] = useState<string>("All Products");
  const [activeSport, setActiveSport] = useState<string>("All");
  // multi-select brand set — empty means "all brands"
  const [selectedBrands, setSelectedBrands] = useState<Set<string>>(new Set());
  const [sortBy, setSortBy] = useState("bestselling");
  const [priceMax, setPriceMax] = useState(300);
  const [saleOnly, setSaleOnly] = useState(false);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) => {
      const next = new Set(prev);
      if (next.has(brand)) next.delete(brand);
      else next.add(brand);
      return next;
    });
  };

  const filtered = useMemo(() => {
    let list = allMen.filter((p) => {
      if (activeTab !== "All Products" && p.category !== activeTab) return false;
      if (activeSport !== "All" && p.sport !== activeSport) return false;
      if (selectedBrands.size > 0 && !selectedBrands.has(p.brand)) return false;
      if (p.price > priceMax) return false;
      if (saleOnly && !p.isSale) return false;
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
  }, [activeTab, activeSport, selectedBrands, sortBy, priceMax, saleOnly]);

  const saleItems = allMen.filter((p) => p.isSale);
  const hasFilter = selectedBrands.size > 0 || activeSport !== "All" || activeTab !== "All Products" || saleOnly;

  const clearAll = () => {
    setActiveTab("All Products");
    setActiveSport("All");
    setSelectedBrands(new Set());
    setPriceMax(300);
    setSaleOnly(false);
    setSortBy("bestselling");
  };

  return (
    <div className="animate-page-in" style={{ background: "#000" }}>
      {/* Hero Banner — full bleed, image carries its own text */}
      <div style={{ position: "relative", height: "clamp(340px, 52vw, 620px)", overflow: "hidden" }}>
        <img
          src={mensBanner}
          alt="Men's — Gear Up. Play Strong."
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center center" }}
        />
        {/* subtle vignette only — don't cover the image's own text */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.55) 100%)",
          }}
        />
        {/* CTA buttons at bottom-left */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            left: 60,
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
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
              boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 28px rgba(53,148,61,0.5)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "none";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.5)";
            }}
          >
            Shop All Men's
          </button>
          <button
            onClick={() => navigate("sale")}
            style={{
              background: "rgba(0,0,0,0.45)",
              border: "2px solid rgba(255,255,255,0.6)",
              borderRadius: 6,
              padding: "14px 32px",
              color: "#fff",
              fontFamily: "'Kantumruy Pro', sans-serif",
              fontWeight: 600,
              fontSize: "0.9rem",
              cursor: "pointer",
              transition: "all 0.2s",
              backdropFilter: "blur(8px)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "#7CFC89";
              (e.currentTarget as HTMLElement).style.color = "#7CFC89";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.6)";
              (e.currentTarget as HTMLElement).style.color = "#fff";
            }}
          >
            Sale Items
          </button>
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
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={saleOnly}
                onChange={(e) => setSaleOnly(e.target.checked)}
                style={{ accentColor: "#E31837" }}
              />
              <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.78rem", color: "#E31837" }}>Sale Only</span>
            </label>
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
          <aside style={{ width: 210, flexShrink: 0 }} className="hidden lg:block">
            <div
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(53,148,61,0.15)",
                borderRadius: 10,
                padding: "22px",
                position: "sticky",
                top: 80,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
                <h3 style={{ fontFamily: "'Anton', sans-serif", fontSize: "0.95rem", color: "#7CFC89", letterSpacing: "0.1em" }}>
                  FILTER BY
                </h3>
                {hasFilter && (
                  <button
                    onClick={clearAll}
                    style={{
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontSize: "0.72rem",
                      color: "#E31837",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: 0,
                    }}
                  >
                    Clear all
                  </button>
                )}
              </div>

              {/* Brand checkboxes */}
              <div style={{ marginBottom: 22 }}>
                <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.68rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 12 }}>
                  Brand
                </p>
                {BRANDS.map((brand) => {
                  const checked = selectedBrands.has(brand);
                  return (
                    <label
                      key={brand}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "8px 0",
                        borderBottom: "1px solid rgba(255,255,255,0.04)",
                        cursor: "pointer",
                      }}
                    >
                      {/* Custom checkbox */}
                      <span
                        onClick={() => toggleBrand(brand)}
                        style={{
                          width: 16,
                          height: 16,
                          borderRadius: 3,
                          border: checked ? `2px solid ${brandColors[brand] || "#35943D"}` : "2px solid rgba(255,255,255,0.25)",
                          background: checked ? `${brandColors[brand] || "#35943D"}22` : "transparent",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          transition: "all 0.15s",
                        }}
                      >
                        {checked && (
                          <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                            <path d="M1 3.5L3.5 6L8 1" stroke={brandColors[brand] || "#35943D"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </span>
                      <span
                        onClick={() => toggleBrand(brand)}
                        style={{
                          fontFamily: "'Kantumruy Pro', sans-serif",
                          fontSize: "0.83rem",
                          color: checked ? "#fff" : "rgba(255,255,255,0.6)",
                          transition: "color 0.15s",
                          userSelect: "none",
                        }}
                      >
                        {brand}
                      </span>
                      {/* Product count badge */}
                      <span
                        style={{
                          marginLeft: "auto",
                          fontFamily: "'Kantumruy Pro', sans-serif",
                          fontSize: "0.68rem",
                          color: "rgba(255,255,255,0.25)",
                        }}
                      >
                        {allMen.filter((p) => p.brand === brand).length}
                      </span>
                    </label>
                  );
                })}
              </div>

              {/* Price range */}
              <div style={{ marginBottom: 22 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.68rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.18em", textTransform: "uppercase" }}>
                    Max Price
                  </p>
                  <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.78rem", color: "#7CFC89" }}>
                    £{priceMax}
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={300}
                  value={priceMax}
                  onChange={(e) => setPriceMax(Number(e.target.value))}
                  style={{ width: "100%", accentColor: "#35943D" }}
                />
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                  <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.65rem", color: "rgba(255,255,255,0.25)" }}>£20</span>
                  <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.65rem", color: "rgba(255,255,255,0.25)" }}>£300</span>
                </div>
              </div>

              {/* Sport (sidebar repeat for desktop convenience) */}
              <div>
                <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.68rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 10 }}>
                  Sport
                </p>
                {SPORTS.map((sport) => (
                  <button
                    key={sport}
                    onClick={() => setActiveSport(sport)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "100%",
                      padding: "7px 0",
                      background: "none",
                      border: "none",
                      borderBottom: "1px solid rgba(255,255,255,0.04)",
                      color: activeSport === sport ? "#7CFC89" : "rgba(255,255,255,0.6)",
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontSize: "0.82rem",
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "color 0.15s",
                    }}
                  >
                    <span>{sport === "All" ? "All Sports" : sport}</span>
                    {activeSport === sport && (
                      <span style={{ color: "#7CFC89", fontSize: "0.7rem" }}>●</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Grid */}
          <main style={{ flex: 1, minWidth: 0 }}>
            <div style={{ marginBottom: 16, display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              <span style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.82rem", color: "rgba(255,255,255,0.4)" }}>
                {filtered.length} {filtered.length === 1 ? "product" : "products"}
              </span>
              {/* Active filter pills */}
              {selectedBrands.size > 0 && Array.from(selectedBrands).map((b) => (
                <span
                  key={b}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "3px 10px",
                    background: "rgba(53,148,61,0.12)",
                    border: "1px solid rgba(53,148,61,0.3)",
                    borderRadius: 12,
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.72rem",
                    color: "#7CFC89",
                  }}
                >
                  {b}
                  <button
                    onClick={() => toggleBrand(b)}
                    style={{ background: "none", border: "none", cursor: "pointer", color: "#7CFC89", padding: 0, lineHeight: 1 }}
                  >
                    ×
                  </button>
                </span>
              ))}
              {activeSport !== "All" && (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "3px 10px",
                    background: "rgba(53,148,61,0.12)",
                    border: "1px solid rgba(53,148,61,0.3)",
                    borderRadius: 12,
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.72rem",
                    color: "#7CFC89",
                  }}
                >
                  {activeSport}
                  <button
                    onClick={() => setActiveSport("All")}
                    style={{ background: "none", border: "none", cursor: "pointer", color: "#7CFC89", padding: 0, lineHeight: 1 }}
                  >
                    ×
                  </button>
                </span>
              )}
              {hasFilter && (
                <button
                  onClick={clearAll}
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.75rem",
                    color: "#E31837",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    marginLeft: 4,
                  }}
                >
                  × Clear all
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 20px" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>🔍</div>
                <p style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.4rem", color: "#fff", marginBottom: 8 }}>
                  NO PRODUCTS FOUND
                </p>
                <p style={{ fontFamily: "'Kantumruy Pro', sans-serif", fontSize: "0.85rem", color: "rgba(255,255,255,0.4)", marginBottom: 20 }}>
                  Try a different filter combination.
                </p>
                <button
                  onClick={clearAll}
                  style={{
                    background: "#35943D",
                    border: "none",
                    borderRadius: 6,
                    padding: "10px 24px",
                    color: "#fff",
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontWeight: 600,
                    cursor: "pointer",
                    fontSize: "0.85rem",
                  }}
                >
                  Clear Filters
                </button>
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
