import { useState, useMemo } from "react"
import { products } from "../data/products"
import type { Product } from "../data/products"
import ProductCard from "../components/ProductCard"

type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail"

interface Props {
  navigate: (page: Page, opts?: Record<string, unknown>) => void
  onProductClick: (product: Product) => void
  onAddToCart: (product: Product, size: string) => void
}

const SPORT_CHIPS = [
  "All",
  "Running",
  "Basketball",
  "Golf",
  "Tennis",
  "Baseball",
  "Football",
] as const
const CATEGORY_TABS = [
  "All Products",
  "Shoes",
  "Apparel",
  "Accessories",
] as const
const TAB_CAT_MAP: Record<string, string> = {
  "All Products": "All",
  Shoes: "Shoes",
  Apparel: "Apparel",
  Accessories: "Accessories",
}
const BRANDS = [
  "Nike",
  "Adidas",
  "Puma",
  "Under Armour",
  "Reebok",
  "New Balance",
] as const

const brandAccent: Record<string, string> = {
  Nike: "#FF6B35",
  Adidas: "#aaaaaa",
  Puma: "#E31837",
  "Under Armour": "#1976D2",
  Reebok: "#CC0000",
  "New Balance": "#E3000B",
}

const SORT_OPTIONS = [
  { value: "bestselling", label: "Best Selling" },
  { value: "newest", label: "Newest" },
  { value: "priceasc", label: "Price: Low → High" },
  { value: "pricedesc", label: "Price: High → Low" },
  { value: "rating", label: "Top Rated" },
]

const allWomen = products.filter((p) => p.gender === "women")

/* ─── small helpers ─────────────────────────────────────────────── */
const RadioDot = ({ active }: { active: boolean }) => (
  <span
    style={{
      width: 15,
      height: 15,
      borderRadius: "50%",
      border: active ? "2px solid #35943D" : "2px solid rgba(255,255,255,0.2)",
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
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: "#35943D",
        }}
      />
    )}
  </span>
)

const Checkbox = ({
  checked,
  color = "#35943D",
}: {
  checked: boolean
  color?: string
}) => (
  <span
    style={{
      width: 15,
      height: 15,
      borderRadius: 3,
      border: checked
        ? `2px solid ${color}`
        : "2px solid rgba(255,255,255,0.2)",
      background: checked ? `${color}20` : "transparent",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      transition: "all 0.15s",
    }}
  >
    {checked && (
      <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
        <path
          d="M1 3L3 5.5L7 1"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )}
  </span>
)

const SLabel = ({ children }: { children: string }) => (
  <p
    style={{
      fontFamily: "'Kantumruy Pro', sans-serif",
      fontSize: "0.67rem",
      color: "rgba(255,255,255,0.32)",
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      marginBottom: 10,
    }}
  >
    {children}
  </p>
)

export default function WomenPage({
  navigate,
  onProductClick,
  onAddToCart,
}: Props) {
  const [activeSport, setActiveSport] = useState<string>("All")
  const [activeTab, setActiveTab] = useState<string>("All Products")
  const [category, setCategory] = useState("All")
  const [selectedBrands, setSelectedBrands] = useState<Set<string>>(new Set())
  const [priceMax, setPriceMax] = useState(300)
  const [saleOnly, setSaleOnly] = useState(false)
  const [sortBy, setSortBy] = useState("bestselling")

  const handleTabClick = (tab: string) => {
    setActiveTab(tab)
    setCategory(TAB_CAT_MAP[tab])
  }

  const toggleBrand = (b: string) =>
    setSelectedBrands((prev) => {
      const next = new Set(prev)
      next.has(b) ? next.delete(b) : next.add(b)
      return next
    })

  const clearAll = () => {
    setActiveSport("All")
    setActiveTab("All Products")
    setCategory("All")
    setSelectedBrands(new Set())
    setPriceMax(300)
    setSaleOnly(false)
    setSortBy("bestselling")
  }

  const filtered = useMemo(() => {
    let list = allWomen.filter((p) => {
      if (activeSport !== "All" && p.sport !== activeSport) return false
      if (category !== "All" && p.category !== category) return false
      if (selectedBrands.size > 0 && !selectedBrands.has(p.brand)) return false
      if (p.price > priceMax) return false
      if (saleOnly && !p.isSale) return false
      return true
    })

    return [...list].sort((a, b) => {
      if (sortBy === "priceasc") return a.price - b.price
      if (sortBy === "pricedesc") return b.price - a.price
      if (sortBy === "rating") return b.rating - a.rating
      if (sortBy === "newest") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0)
    })
  }, [activeSport, category, selectedBrands, priceMax, saleOnly, sortBy])

  const hasFilter =
    activeSport !== "All" ||
    category !== "All" ||
    selectedBrands.size > 0 ||
    saleOnly ||
    priceMax < 300

  // Brand counts for sidebar badges
  const brandCounts = useMemo(() => {
    const base = allWomen.filter((p) => {
      if (activeSport !== "All" && p.sport !== activeSport) return false
      if (category !== "All" && p.category !== category) return false
      if (p.price > priceMax) return false
      if (saleOnly && !p.isSale) return false
      return true
    })
    const counts: Record<string, number> = {}
    BRANDS.forEach((b) => {
      counts[b] = base.filter((p) => p.brand === b).length
    })
    return counts
  }, [activeSport, category, priceMax, saleOnly])

  return (
    <div className="animate-page-in" style={{ background: "#000" }}>
      {/* ── Hero ── */}
      <div
        className="sf-audience-hero"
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
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 30%",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)",
          }}
        />
        <div
          className="sf-audience-hero-content"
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
            Women's Collection 2026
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
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLElement).style.transform =
                  "translateY(-2px)"
                ;(e.currentTarget as HTMLElement).style.boxShadow =
                  "0 6px 20px rgba(53,148,61,0.4)"
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLElement).style.transform = "none"
                ;(e.currentTarget as HTMLElement).style.boxShadow = "none"
              }}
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
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLElement).style.borderColor = "#7CFC89"
                ;(e.currentTarget as HTMLElement).style.color = "#7CFC89"
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(255,255,255,0.5)"
                ;(e.currentTarget as HTMLElement).style.color = "#fff"
              }}
            >
              View Sale
            </button>
          </div>
        </div>
      </div>

      {/* ── Category tabs + sort ── */}
      <div
        className="sf-category-strip"
        style={{
          padding: "0 24px",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          background: "#080808",
        }}
      >
        <div
          className="sf-category-strip-inner"
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            display: "flex",
            alignItems: "stretch",
          }}
        >
          {CATEGORY_TABS.map((tab) => (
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
                borderBottom:
                  activeTab === tab
                    ? "2px solid #35943D"
                    : "2px solid transparent",
                cursor: "pointer",
                transition: "all 0.2s",
                whiteSpace: "nowrap",
              }}
            >
              {tab}
            </button>
          ))}
          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                cursor: "pointer",
              }}
            >
              <input
                type="checkbox"
                checked={saleOnly}
                onChange={(e) => setSaleOnly(e.target.checked)}
                style={{ accentColor: "#E31837" }}
              />
              <span
                style={{
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontSize: "0.78rem",
                  color: saleOnly ? "#E31837" : "rgba(255,255,255,0.5)",
                }}
              >
                Sale Only
              </span>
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
                <option
                  key={o.value}
                  value={o.value}
                  style={{ background: "#111", color: "#fff" }}
                >
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* ── Sport chips ── */}
      <div
        className="sf-chip-strip"
        style={{
          padding: "12px 24px",
          borderBottom: "1px solid rgba(255,255,255,0.04)",
          background: "#050505",
        }}
      >
        <div
          className="sf-chip-strip-inner"
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: "'Kantumruy Pro', sans-serif",
              fontSize: "0.68rem",
              color: "rgba(255,255,255,0.3)",
              letterSpacing: "0.15em",
              flexShrink: 0,
            }}
          >
            SPORT:
          </span>
          {SPORT_CHIPS.map((sport) => (
            <button
              key={sport}
              onClick={() => setActiveSport(sport)}
              style={{
                padding: "5px 14px",
                borderRadius: 20,
                border:
                  activeSport === sport
                    ? "1px solid #35943D"
                    : "1px solid rgba(255,255,255,0.1)",
                background:
                  activeSport === sport
                    ? "rgba(53,148,61,0.18)"
                    : "transparent",
                color:
                  activeSport === sport ? "#7CFC89" : "rgba(255,255,255,0.5)",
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

      {/* ── Main: sidebar + grid ── */}
      <section
        className="sf-catalog-section"
        style={{ padding: "32px 24px 80px" }}
      >
        <div
          className="sf-catalog-layout"
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            display: "flex",
            gap: 24,
            alignItems: "flex-start",
          }}
        >
          {/* ════ LEFT SIDEBAR ════ */}
          <aside
            className="sf-catalog-sidebar"
            style={{
              width: 220,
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
            {/* Header */}
            <div
              style={{
                padding: "14px 18px",
                borderBottom: "1px solid rgba(53,148,61,0.14)",
                background: "rgba(53,148,61,0.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "0.92rem",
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
                    fontSize: "0.7rem",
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

            {/* ── BRAND ── */}
            <div
              style={{
                padding: "16px 18px",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <SLabel>Brand</SLabel>
              <button
                onClick={() => setSelectedBrands(new Set())}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  width: "100%",
                  padding: "7px 0",
                  background: "none",
                  border: "none",
                  borderBottom: "1px solid rgba(255,255,255,0.04)",
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                <RadioDot active={selectedBrands.size === 0} />
                <span
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.82rem",
                    color:
                      selectedBrands.size === 0
                        ? "#fff"
                        : "rgba(255,255,255,0.55)",
                    flex: 1,
                  }}
                >
                  All Brands
                </span>
                <span
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.66rem",
                    color: "rgba(255,255,255,0.22)",
                  }}
                >
                  {allWomen.length}
                </span>
              </button>
              {BRANDS.map((brand) => {
                const checked = selectedBrands.has(brand)
                const count = brandCounts[brand] ?? 0
                return (
                  <button
                    key={brand}
                    onClick={() => toggleBrand(brand)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 9,
                      width: "100%",
                      padding: "7px 0",
                      background: "none",
                      border: "none",
                      borderBottom: "1px solid rgba(255,255,255,0.04)",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Checkbox
                      checked={checked}
                      color={brandAccent[brand] ?? "#35943D"}
                    />
                    <span
                      style={{
                        fontFamily: "'Kantumruy Pro', sans-serif",
                        fontSize: "0.82rem",
                        color: checked ? "#fff" : "rgba(255,255,255,0.55)",
                        flex: 1,
                        transition: "color 0.15s",
                      }}
                    >
                      {brand}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Kantumruy Pro', sans-serif",
                        fontSize: "0.66rem",
                        color: "rgba(255,255,255,0.22)",
                      }}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* ── MAX PRICE ── */}
            <div style={{ padding: "16px 18px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 10,
                }}
              >
                <SLabel>Max Price</SLabel>
                <span
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.83rem",
                    color: "#7CFC89",
                    fontWeight: 600,
                    marginTop: -10,
                  }}
                >
                  ${priceMax}
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={300}
                step={5}
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                style={{
                  width: "100%",
                  accentColor: "#35943D",
                  cursor: "pointer",
                }}
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: 5,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.64rem",
                    color: "rgba(255,255,255,0.22)",
                  }}
                >
                  $20
                </span>
                <span
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.64rem",
                    color: "rgba(255,255,255,0.22)",
                  }}
                >
                  $300
                </span>
              </div>
            </div>
          </aside>

          {/* ════ PRODUCT GRID ════ */}
          <main style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                marginBottom: 14,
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
                {filtered.length}{" "}
                {filtered.length === 1 ? "product" : "products"}
              </span>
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
                    fontSize: "0.71rem",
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
                      fontSize: "0.9rem",
                    }}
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
                    gap: 5,
                    padding: "3px 10px",
                    background: "rgba(53,148,61,0.12)",
                    border: "1px solid rgba(53,148,61,0.3)",
                    borderRadius: 12,
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.71rem",
                    color: "#7CFC89",
                  }}
                >
                  {activeSport}
                  <button
                    onClick={() => setActiveSport("All")}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "#7CFC89",
                      padding: 0,
                      lineHeight: 1,
                      fontSize: "0.9rem",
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
                    fontSize: "0.72rem",
                    color: "rgba(255,255,255,0.3)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    textDecoration: "underline",
                  }}
                >
                  Clear all
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "80px 24px",
                  border: "1px dashed rgba(53,148,61,0.2)",
                  borderRadius: 12,
                }}
              >
                <div style={{ fontSize: "2.8rem", marginBottom: 14 }}>🔍</div>
                <h3
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    fontSize: "1.4rem",
                    color: "#fff",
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
                    marginBottom: 22,
                  }}
                >
                  Try adjusting your filters.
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
                    fontSize: "0.85rem",
                    cursor: "pointer",
                  }}
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div
                className="sf-product-grid"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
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
    </div>
  )
}
