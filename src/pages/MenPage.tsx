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

const CATEGORY_OPTIONS = ["All", "Shoes", "Apparel", "Accessories"] as const;
const SPORT_OPTIONS = ["All Sports", "Running", "Basketball", "Golf", "Tennis", "Baseball"] as const;
const BRAND_OPTIONS = ["All Brands", "Nike", "Adidas", "Puma", "Under Armour", "Reebok", "New Balance"] as const;

const SORT_OPTIONS = [
  { value: "bestselling", label: "Best Selling" },
  { value: "newest", label: "Newest" },
  { value: "priceasc", label: "Price: Low → High" },
  { value: "pricedesc", label: "Price: High → Low" },
  { value: "rating", label: "Top Rated" },
];

// Category tab labels that map to category filter
const TAB_CATEGORY_MAP: Record<string, string> = {
  "All Products": "All",
  Shoes: "Shoes",
  "Apparel / Clothing": "Apparel",
  Accessories: "Accessories",
};
const TABS = Object.keys(TAB_CATEGORY_MAP);

const allMen = products.filter((p) => p.gender === "men");

/* ─── small helpers ─────────────────────────────────────────────────── */
const RadioDot = ({ active }: { active: boolean }) => (
  <span
    style={{
      width: 16,
      height: 16,
      borderRadius: "50%",
      border: active ? "2px solid #35943D" : "2px solid rgba(255,255,255,0.22)",
      background: "transparent",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      transition: "border-color 0.15s",
    }}
  >
    {active && (
      <span
        style={{
          width: 7,
          height: 7,
          borderRadius: "50%",
          background: "#35943D",
        }}
      />
    )}
  </span>
);

const Checkbox = ({ checked, color = "#35943D" }: { checked: boolean; color?: string }) => (
  <span
    style={{
      width: 16,
      height: 16,
      borderRadius: 3,
      border: checked ? `2px solid ${color}` : "2px solid rgba(255,255,255,0.22)",
      background: checked ? `${color}22` : "transparent",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      transition: "all 0.15s",
    }}
  >
    {checked && (
      <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
        <path d="M1 3.5L3.5 6L8 1" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )}
  </span>
);

const SectionHeading = ({ children }: { children: string }) => (
  <p
    style={{
      fontFamily: "'Kantumruy Pro', sans-serif",
      fontSize: "0.68rem",
      color: "rgba(255,255,255,0.35)",
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      marginBottom: 10,
      marginTop: 0,
    }}
  >
    {children}
  </p>
);

const brandAccent: Record<string, string> = {
  Nike: "#FF6B35",
  Adidas: "#aaaaaa",
  Puma: "#E31837",
  "Under Armour": "#1976D2",
  Reebok: "#CC0000",
  "New Balance": "#E3000B",
};

export default function MenPage({ navigate, onProductClick, onAddToCart }: Props) {
  // top tab (synced with category)
  const [activeTab, setActiveTab] = useState("All Products");
  // sidebar category — kept in sync with tab
  const [category, setCategory] = useState("All");
  const [sport, setSport] = useState("All Sports");
  const [selectedBrands, setSelectedBrands] = useState<Set<string>>(new Set());
  const [priceMax, setPriceMax] = useState(300);
  const [saleOnly, setSaleOnly] = useState(false);
  const [sortBy, setSortBy] = useState("bestselling");

  /* ── sync tab → sidebar category ── */
  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    setCategory(TAB_CATEGORY_MAP[tab]);
  };

  /* ── sync sidebar category → tab ── */
  const handleSidebarCategory = (cat: string) => {
    setCategory(cat);
    const matchingTab = TABS.find((t) => TAB_CATEGORY_MAP[t] === cat) ?? "All Products";
    setActiveTab(matchingTab);
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) => {
      const next = new Set(prev);
      if (next.has(brand)) next.delete(brand);
      else next.add(brand);
      return next;
    });
  };

  const clearAll = () => {
    setActiveTab("All Products");
    setCategory("All");
    setSport("All Sports");
    setSelectedBrands(new Set());
    setPriceMax(300);
    setSaleOnly(false);
    setSortBy("bestselling");
  };

  const filtered = useMemo(() => {
    let list = allMen.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (sport !== "All Sports" && p.sport !== sport) return false;
      if (selectedBrands.size > 0 && !selectedBrands.has(p.brand)) return false;
      if (p.price > priceMax) return false;
      if (saleOnly && !p.isSale) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "priceasc") return a.price - b.price;
      if (sortBy === "pricedesc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "newest") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [category, sport, selectedBrands, priceMax, saleOnly, sortBy]);

  const hasFilter =
    category !== "All" || sport !== "All Sports" || selectedBrands.size > 0 || saleOnly || priceMax < 300;

  const saleItems = allMen.filter((p) => p.isSale);

  return (
    <div className="animate-page-in" style={{ background: "#000" }}>
      {/* ── Hero ── */}
      <div style={{ position: "relative", height: "clamp(340px, 52vw, 620px)", overflow: "hidden" }}>
        <img
          src={mensBanner}
          alt="Men's — Gear Up. Play Strong."
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center center" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.55) 100%)",
          }}
        />
        <div style={{ position: "absolute", bottom: 40, left: 60, display: "flex", gap: 12, flexWrap: "wrap" }}>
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

      {/* ── Horizontal category tabs + sort ── */}
      <div
        style={{
          padding: "0 24px",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          background: "#080808",
        }}
      >
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "stretch" }}>
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabClick(tab)}
              style={{
                padding: "16px 22px",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontWeight: activeTab === tab ? 600 : 400,
                fontSize: "0.85rem",
                color: activeTab === tab ? "#7CFC89" : "rgba(255,255,255,0.5)",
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

      {/* ── Main content: sidebar + grid ── */}
      <section style={{ padding: "32px 24px 80px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", gap: 24, alignItems: "flex-start" }}>

          {/* ════ LEFT FILTER SIDEBAR ════ */}
          <aside
            style={{
              width: 230,
              flexShrink: 0,
              background: "rgba(255,255,255,0.025)",
              border: "1px solid rgba(53,148,61,0.18)",
              borderRadius: 12,
              overflow: "hidden",
              position: "sticky",
              top: 80,
              alignSelf: "flex-start",
            }}
          >
            {/* Sidebar header */}
            <div
              style={{
                padding: "16px 20px",
                borderBottom: "1px solid rgba(53,148,61,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background: "rgba(53,148,61,0.06)",
              }}
            >
              <span
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "0.95rem",
                  color: "#7CFC89",
                  letterSpacing: "0.12em",
                }}
              >
                FILTER BY
              </span>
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
                    letterSpacing: "0.04em",
                  }}
                >
                  Clear all
                </button>
              )}
            </div>

            {/* ── 1. CATEGORY ── */}
            <div
              style={{
                padding: "18px 20px",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <SectionHeading>Category</SectionHeading>
              {CATEGORY_OPTIONS.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => handleSidebarCategory(cat)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      width: "100%",
                      padding: "8px 0",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      borderBottom: "1px solid rgba(255,255,255,0.04)",
                      textAlign: "left",
                    }}
                  >
                    <RadioDot active={active} />
                    <span
                      style={{
                        fontFamily: "'Kantumruy Pro', sans-serif",
                        fontSize: "0.83rem",
                        color: active ? "#fff" : "rgba(255,255,255,0.58)",
                        flex: 1,
                        transition: "color 0.15s",
                      }}
                    >
                      {cat === "All" ? "All Categories" : cat}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Kantumruy Pro', sans-serif",
                        fontSize: "0.68rem",
                        color: "rgba(255,255,255,0.22)",
                      }}
                    >
                      {cat === "All"
                        ? allMen.length
                        : allMen.filter((p) => p.category === cat).length}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* ── 2. SPORT ── */}
            <div
              style={{
                padding: "18px 20px",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <SectionHeading>Sport</SectionHeading>
              {SPORT_OPTIONS.map((s) => {
                const active = sport === s;
                const sportName = s === "All Sports" ? null : s;
                const count = sportName
                  ? allMen.filter((p) => p.sport === sportName).length
                  : allMen.length;
                return (
                  <button
                    key={s}
                    onClick={() => setSport(s)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      width: "100%",
                      padding: "8px 0",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      borderBottom: "1px solid rgba(255,255,255,0.04)",
                      textAlign: "left",
                    }}
                  >
                    <RadioDot active={active} />
                    <span
                      style={{
                        fontFamily: "'Kantumruy Pro', sans-serif",
                        fontSize: "0.83rem",
                        color: active ? "#fff" : "rgba(255,255,255,0.58)",
                        flex: 1,
                        transition: "color 0.15s",
                      }}
                    >
                      {s}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Kantumruy Pro', sans-serif",
                        fontSize: "0.68rem",
                        color: "rgba(255,255,255,0.22)",
                      }}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* ── 3. BRAND ── */}
            <div
              style={{
                padding: "18px 20px",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <SectionHeading>Brand</SectionHeading>
              {/* All Brands clears multi-select */}
              <button
                onClick={() => setSelectedBrands(new Set())}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  width: "100%",
                  padding: "8px 0",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  borderBottom: "1px solid rgba(255,255,255,0.04)",
                  textAlign: "left",
                }}
              >
                <RadioDot active={selectedBrands.size === 0} />
                <span
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.83rem",
                    color: selectedBrands.size === 0 ? "#fff" : "rgba(255,255,255,0.58)",
                    flex: 1,
                    transition: "color 0.15s",
                  }}
                >
                  All Brands
                </span>
                <span
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.68rem",
                    color: "rgba(255,255,255,0.22)",
                  }}
                >
                  {allMen.length}
                </span>
              </button>
              {BRAND_OPTIONS.filter((b) => b !== "All Brands").map((brand) => {
                const checked = selectedBrands.has(brand);
                const accent = brandAccent[brand] ?? "#35943D";
                const count = allMen.filter((p) => p.brand === brand).length;
                if (count === 0) return null;
                return (
                  <button
                    key={brand}
                    onClick={() => toggleBrand(brand)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      width: "100%",
                      padding: "8px 0",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      borderBottom: "1px solid rgba(255,255,255,0.04)",
                      textAlign: "left",
                    }}
                  >
                    <Checkbox checked={checked} color={accent} />
                    <span
                      style={{
                        fontFamily: "'Kantumruy Pro', sans-serif",
                        fontSize: "0.83rem",
                        color: checked ? "#fff" : "rgba(255,255,255,0.58)",
                        flex: 1,
                        transition: "color 0.15s",
                      }}
                    >
                      {brand}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Kantumruy Pro', sans-serif",
                        fontSize: "0.68rem",
                        color: "rgba(255,255,255,0.22)",
                      }}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* ── 4. MAX PRICE ── */}
            <div
              style={{
                padding: "18px 20px",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
                <SectionHeading>Max Price</SectionHeading>
                <span
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.85rem",
                    color: "#7CFC89",
                    fontWeight: 600,
                    marginTop: -10,
                  }}
                >
                  £{priceMax}
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={300}
                step={5}
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                style={{ width: "100%", accentColor: "#35943D", cursor: "pointer" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                <span
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.65rem",
                    color: "rgba(255,255,255,0.25)",
                  }}
                >
                  £20
                </span>
                <span
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.65rem",
                    color: "rgba(255,255,255,0.25)",
                  }}
                >
                  £300
                </span>
              </div>
            </div>

            {/* ── 5. SALE ONLY ── */}
            <div style={{ padding: "16px 20px" }}>
              <button
                onClick={() => setSaleOnly((v) => !v)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  width: "100%",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  textAlign: "left",
                }}
              >
                <Checkbox checked={saleOnly} color="#E31837" />
                <span
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.83rem",
                    color: saleOnly ? "#E31837" : "rgba(255,255,255,0.58)",
                    flex: 1,
                    transition: "color 0.15s",
                  }}
                >
                  Sale Items Only
                </span>
                <span
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.68rem",
                    color: "#E31837",
                    opacity: 0.6,
                  }}
                >
                  {allMen.filter((p) => p.isSale).length}
                </span>
              </button>
            </div>
          </aside>

          {/* ════ PRODUCT GRID ════ */}
          <main style={{ flex: 1, minWidth: 0 }}>
            {/* Active filter pills + count */}
            <div
              style={{
                marginBottom: 16,
                display: "flex",
                alignItems: "center",
                gap: 8,
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontSize: "0.82rem",
                  color: "rgba(255,255,255,0.4)",
                }}
              >
                {filtered.length} {filtered.length === 1 ? "product" : "products"}
              </span>

              {/* Brand pills */}
              {Array.from(selectedBrands).map((b) => (
                <span
                  key={b}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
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
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "#7CFC89",
                      padding: 0,
                      lineHeight: 1,
                      fontSize: "0.85rem",
                    }}
                  >
                    ×
                  </button>
                </span>
              ))}

              {sport !== "All Sports" && (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "3px 10px",
                    background: "rgba(53,148,61,0.12)",
                    border: "1px solid rgba(53,148,61,0.3)",
                    borderRadius: 12,
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.72rem",
                    color: "#7CFC89",
                  }}
                >
                  {sport}
                  <button
                    onClick={() => setSport("All Sports")}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "#7CFC89",
                      padding: 0,
                      lineHeight: 1,
                      fontSize: "0.85rem",
                    }}
                  >
                    ×
                  </button>
                </span>
              )}

              {saleOnly && (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "3px 10px",
                    background: "rgba(227,24,55,0.12)",
                    border: "1px solid rgba(227,24,55,0.3)",
                    borderRadius: 12,
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.72rem",
                    color: "#E31837",
                  }}
                >
                  Sale Only
                  <button
                    onClick={() => setSaleOnly(false)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "#E31837",
                      padding: 0,
                      lineHeight: 1,
                      fontSize: "0.85rem",
                    }}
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
                    fontSize: "0.74rem",
                    color: "rgba(255,255,255,0.35)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    marginLeft: 2,
                    textDecoration: "underline",
                  }}
                >
                  Clear all filters
                </button>
              )}
            </div>

            {/* Grid or empty state */}
            {filtered.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "80px 24px",
                  border: "1px dashed rgba(53,148,61,0.2)",
                  borderRadius: 12,
                }}
              >
                <div style={{ fontSize: "2.8rem", marginBottom: 16 }}>🔍</div>
                <h3
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    fontSize: "1.5rem",
                    color: "#fff",
                    letterSpacing: "0.04em",
                    marginBottom: 10,
                  }}
                >
                  NO PRODUCTS FOUND
                </h3>
                <p
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.85rem",
                    color: "rgba(255,255,255,0.4)",
                    marginBottom: 24,
                  }}
                >
                  Try adjusting your filters — no men's products match the current selection.
                </p>
                <button
                  onClick={clearAll}
                  style={{
                    background: "#35943D",
                    border: "none",
                    borderRadius: 6,
                    padding: "11px 28px",
                    color: "#fff",
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.85rem",
                    cursor: "pointer",
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#3FAD47"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#35943D"; }}
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                  gap: 20,
                }}
              >
                {filtered.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onClick={onProductClick}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </section>

      {/* ── Hot Deals ── */}
      {saleItems.length > 0 && (
        <section
          style={{
            padding: "40px 24px 60px",
            background: "linear-gradient(180deg, #000 0%, #0d1a0d 50%, #000 100%)",
            borderTop: "1px solid rgba(53,148,61,0.15)",
          }}
        >
          <div style={{ maxWidth: 1400, margin: "0 auto" }}>
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                marginBottom: 24,
              }}
            >
              <div>
                <p
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.72rem",
                    letterSpacing: "0.2em",
                    color: "#E31837",
                    textTransform: "uppercase",
                    marginBottom: 6,
                  }}
                >
                  🔥 Hot Deals For Men
                </p>
                <h2
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    fontSize: "1.8rem",
                    color: "#fff",
                    letterSpacing: "0.02em",
                  }}
                >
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
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                gap: 16,
              }}
            >
              {saleItems.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={onProductClick}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
