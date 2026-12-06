import { useState, useMemo, useEffect } from "react"
import { brands, products } from "../data/products"
import type { Product } from "../data/products"
import ProductCard from "../components/ProductCard"
import { searchProducts } from "../utils/productSearch"

type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail"

interface Props {
  navigate: (page: Page, opts?: Record<string, unknown>) => void
  onProductClick: (product: Product) => void
  onAddToCart: (product: Product, size: string) => void
  filter?: {
    gender?: string
    category?: string
    brand?: string
    sale?: boolean
    search?: string
    sport?: string
  }
}

const GENDERS = [
  { value: "all", label: "All" },
  { value: "men", label: "Men" },
  { value: "women", label: "Women" },
  { value: "kids", label: "Kids" },
]

const TYPES = [
  { value: "all", label: "All Types" },
  { value: "Shoes", label: "Shoes" },
  { value: "Apparel", label: "Apparel" },
  { value: "Accessories", label: "Accessories" },
]

const BRANDS = [
  "Nike",
  "Adidas",
  "Puma",
  "Under Armour",
  "Reebok",
  "New Balance",
] as const

const SPORTS = [
  "Baseball",
  "Basketball",
  "Football",
  "Golf",
  "Running",
  "Tennis",
] as const

const normalizeCatalogValue = (value: string | undefined) =>
  value
    ?.trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "") ?? ""

const findCanonicalValue = <T extends string,>(
  value: string | undefined,
  options: readonly T[],
) =>
  options.find(
    (option) => normalizeCatalogValue(option) === normalizeCatalogValue(value),
  )

const brandAccent: Record<string, string> = {
  Nike: "#FF6B35",
  Adidas: "#aaaaaa",
  Puma: "#E31837",
  "Under Armour": "#1976D2",
  Reebok: "#CC0000",
  "New Balance": "#E3000B",
}

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "priceasc", label: "Price: Low → High" },
  { value: "pricedesc", label: "Price: High → Low" },
  { value: "rating", label: "Best Rated" },
  { value: "newest", label: "Newest" },
]

/* ─── sub-components ─────────────────────────────────────────────── */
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

const FilterRow = ({
  children,
  onClick,
}: {
  children: React.ReactNode
  onClick: () => void
}) => (
  <button
    onClick={onClick}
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
    {children}
  </button>
)

const RowLabel = ({
  children,
  active,
}: {
  children: React.ReactNode
  active: boolean
}) => (
  <span
    style={{
      fontFamily: "'Kantumruy Pro', sans-serif",
      fontSize: "0.82rem",
      color: active ? "#fff" : "rgba(255,255,255,0.55)",
      flex: 1,
      transition: "color 0.15s",
    }}
  >
    {children}
  </span>
)

const CountBadge = ({ n }: { n: number }) => (
  <span
    style={{
      fontFamily: "'Kantumruy Pro', sans-serif",
      fontSize: "0.66rem",
      color: "rgba(255,255,255,0.22)",
    }}
  >
    {n}
  </span>
)

/* ─── Pill component for active filter tags ──────────────────────── */
const FilterPill = ({
  label,
  onRemove,
}: {
  label: string
  onRemove: () => void
}) => (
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
    {label}
    <button
      onClick={onRemove}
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
)

/* ═══════════════════════════════════════════════════════════════════ */
export default function ProductListingPage({
  navigate,
  onProductClick,
  onAddToCart,
  filter,
}: Props) {
  const initialGender =
    findCanonicalValue(filter?.gender, GENDERS.map((option) => option.value)) ??
    "all"
  const initialType =
    findCanonicalValue(filter?.category, TYPES.map((option) => option.value)) ??
    "all"
  const activeBrand = filter?.brand
    ? brands.find(
        (brand) =>
          normalizeCatalogValue(brand.name) ===
          normalizeCatalogValue(filter.brand),
      )
    : undefined
  const activeSport = findCanonicalValue(filter?.sport, SPORTS)
  const scopedProducts = useMemo(
    () =>
      products.filter((product) => {
        if (activeBrand && product.brand !== activeBrand.name) return false
        if (
          activeSport &&
          product.sport?.toLowerCase() !== activeSport.toLowerCase()
        )
          return false
        return true
      }),
    [activeBrand, activeSport],
  )
  const searchResults = useMemo(
    () =>
      filter?.search
        ? searchProducts(filter.search, scopedProducts)
        : scopedProducts.map((product) => ({
            product,
            score: 0,
            exact: true,
          })),
    [filter?.search, scopedProducts],
  )
  const searchScopedProducts = useMemo(
    () => searchResults.map((result) => result.product),
    [searchResults],
  )
  const searchScores = useMemo(
    () =>
      new Map(searchResults.map((result) => [result.product.id, result.score])),
    [searchResults],
  )
  const showingClosestMatches =
    Boolean(filter?.search) &&
    searchResults.length > 0 &&
    searchResults.every((result) => !result.exact)
  // Initialise from incoming filter opts (e.g. navigating from Sports page)
  const [gender, setGender] = useState(initialGender)
  const [type, setType] = useState(initialType)
  const [selectedBrands, setSelectedBrands] = useState<Set<string>>(new Set())
  const [selectedSport, setSelectedSport] = useState(activeSport || "all")
  const [selectedSizes, setSelectedSizes] = useState<Set<string>>(new Set())
  const [selectedColors, setSelectedColors] = useState<Set<string>>(new Set())
  const [priceMax, setPriceMax] = useState(300)
  const [saleOnly, setSaleOnly] = useState(filter?.sale || false)
  const [sortBy, setSortBy] = useState("featured")
  const [filtersOpen, setFiltersOpen] = useState(false)

  useEffect(() => {
    if (!filtersOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFiltersOpen(false)
    }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", closeOnEscape)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", closeOnEscape)
    }
  }, [filtersOpen])

  const toggleBrand = (b: string) =>
    setSelectedBrands((prev) => {
      const next = new Set(prev)
      next.has(b) ? next.delete(b) : next.add(b)
      return next
    })

  const toggleSize = (size: string) =>
    setSelectedSizes((previous) => {
      const next = new Set(previous)
      next.has(size) ? next.delete(size) : next.add(size)
      return next
    })

  const toggleColor = (color: string) =>
    setSelectedColors((previous) => {
      const next = new Set(previous)
      next.has(color) ? next.delete(color) : next.add(color)
      return next
    })

  const clearAll = () => {
    setGender(initialGender)
    setType(initialType)
    setSelectedBrands(new Set())
    setSelectedSport(activeSport || "all")
    setSelectedSizes(new Set())
    setSelectedColors(new Set())
    setPriceMax(300)
    setSaleOnly(false)
    setSortBy("featured")
  }

  const filtered = useMemo(() => {
    let list = searchScopedProducts.filter((p) => {
      // Gender
      if (
        gender !== "all" &&
        normalizeCatalogValue(p.gender) !== normalizeCatalogValue(gender)
      )
        return false
      // Type / category
      if (
        type !== "all" &&
        normalizeCatalogValue(p.category) !== normalizeCatalogValue(type)
      )
        return false
      // Brands (multi-select — empty = all)
      if (
        selectedBrands.size > 0 &&
        !Array.from(selectedBrands).some(
          (brand) =>
            normalizeCatalogValue(brand) === normalizeCatalogValue(p.brand),
        )
      )
        return false
      // Sport
      if (
        selectedSport !== "all" &&
        p.sport?.toLowerCase() !== selectedSport.toLowerCase()
      )
        return false
      // Size (any selected size can match)
      if (
        selectedSizes.size > 0 &&
        !p.sizes?.some((size) => selectedSizes.has(size))
      )
        return false
      // Colour (any selected colour can match)
      if (
        selectedColors.size > 0 &&
        !p.colors?.some((color) => selectedColors.has(color))
      )
        return false
      // Max price
      if (p.price > priceMax) return false
      // Sale only
      if (saleOnly && !p.isSale) return false
      return true
    })

    return [...list].sort((a, b) => {
      if (sortBy === "priceasc") return a.price - b.price
      if (sortBy === "pricedesc") return b.price - a.price
      if (sortBy === "rating") return b.rating - a.rating
      if (sortBy === "newest") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)
      if (filter?.search) {
        return (searchScores.get(b.id) ?? 0) - (searchScores.get(a.id) ?? 0)
      }
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0)
    })
  }, [
    gender,
    type,
    selectedBrands,
    selectedSport,
    selectedSizes,
    selectedColors,
    priceMax,
    saleOnly,
    sortBy,
    filter?.search,
    searchScopedProducts,
    searchScores,
  ])

  const hasFilter =
    gender !== "all" ||
    type !== "all" ||
    selectedBrands.size > 0 ||
    (!activeSport && selectedSport !== "all") ||
    selectedSizes.size > 0 ||
    selectedColors.size > 0 ||
    saleOnly ||
    priceMax < 300

  const availableSports = useMemo(
    () =>
      Array.from(
        new Set(
          searchScopedProducts
            .map((product) => product.sport)
            .filter(Boolean) as string[],
        ),
      ).sort(),
    [searchScopedProducts],
  )
  const availableSizes = useMemo(
    () =>
      Array.from(
        new Set(searchScopedProducts.flatMap((product) => product.sizes ?? [])),
      ).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })),
    [searchScopedProducts],
  )
  const availableColors = useMemo(
    () =>
      Array.from(
        new Set(
          searchScopedProducts.flatMap((product) => product.colors ?? []),
        ),
      ).sort(),
    [searchScopedProducts],
  )

  // Per-brand counts across current gender+type+price (not brand) filters — for sidebar badges
  const brandCounts = useMemo(() => {
    const base = searchScopedProducts.filter((p) => {
      if (gender !== "all" && p.gender !== gender) return false
      if (type !== "all" && p.category !== type) return false
      if (
        selectedSport !== "all" &&
        p.sport?.toLowerCase() !== selectedSport.toLowerCase()
      )
        return false
      if (
        selectedSizes.size > 0 &&
        !p.sizes?.some((size) => selectedSizes.has(size))
      )
        return false
      if (
        selectedColors.size > 0 &&
        !p.colors?.some((color) => selectedColors.has(color))
      )
        return false
      if (p.price > priceMax) return false
      if (saleOnly && !p.isSale) return false
      return true
    })
    const counts: Record<string, number> = {}
    BRANDS.forEach((b) => {
      counts[b] = base.filter((p) => p.brand === b).length
    })
    return counts
  }, [
    gender,
    type,
    selectedSport,
    selectedSizes,
    selectedColors,
    priceMax,
    saleOnly,
    searchScopedProducts,
  ])

  const pageTitle = filter?.search
    ? `RESULTS FOR "${filter.search.toUpperCase()}"`
    : activeBrand
      ? `${activeBrand.name.toUpperCase()}`
      : activeSport
        ? `${activeSport.toUpperCase()} GEAR`
        : "ALL PRODUCTS"

  return (
    <div
      className="animate-page-in"
      style={{ background: "#000", minHeight: "100vh" }}
    >
      {/* ── Page header ── */}
      <div
        className="sf-listing-filter-strip"
        style={{
          padding: "44px 24px 28px",
          background: activeBrand
            ? `linear-gradient(90deg, rgba(0,0,0,0.94), rgba(13,26,13,0.82)), url("${activeBrand.heroImage}") center 42% / cover`
            : "linear-gradient(180deg, #0d1a0d 0%, #000 100%)",
          borderBottom: "1px solid rgba(53,148,61,0.15)",
        }}
      >
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          {/* Breadcrumb */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              marginBottom: 10,
              fontFamily: "'Kantumruy Pro', sans-serif",
              fontSize: "0.78rem",
              color: "rgba(255,255,255,0.35)",
            }}
          >
            <button
              onClick={() => navigate("home")}
              style={{
                background: "none",
                border: "none",
                color: "rgba(255,255,255,0.35)",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: "inherit",
                padding: 0,
              }}
            >
              Home
            </button>
            <span>›</span>
            {activeSport && (
              <>
                <button
                  onClick={() => navigate("sports")}
                  style={{
                    background: "none",
                    border: "none",
                    color: "rgba(255,255,255,0.35)",
                    cursor: "pointer",
                    fontFamily: "inherit",
                    fontSize: "inherit",
                    padding: 0,
                  }}
                >
                  Sports
                </button>
                <span>›</span>
              </>
            )}
            {activeBrand && (
              <>
                <button
                  onClick={() => navigate("brands")}
                  style={{
                    background: "none",
                    border: "none",
                    color: "rgba(255,255,255,0.35)",
                    cursor: "pointer",
                    fontFamily: "inherit",
                    fontSize: "inherit",
                    padding: 0,
                  }}
                >
                  Brands
                </button>
                <span>›</span>
              </>
            )}
            <span style={{ color: "#7CFC89" }}>
              {activeBrand?.name ?? activeSport ?? "Products"}
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <div>
              <h1
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                  color: "#fff",
                  letterSpacing: "0.04em",
                }}
              >
                {pageTitle}
              </h1>
              <p
                style={{
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontSize: "0.82rem",
                  color: "rgba(255,255,255,0.4)",
                  marginTop: 4,
                }}
              >
                {filtered.length}{" "}
                {filtered.length === 1 ? "product" : "products"} found
              </p>
              {showingClosestMatches && (
                <p
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.78rem",
                    color: "#00F0FF",
                    marginTop: 6,
                  }}
                >
                  No exact catalog match was found. Showing the closest relevant
                  products.
                </p>
              )}
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                background: "#111",
                border: "1px solid rgba(53,148,61,0.3)",
                borderRadius: 6,
                padding: "9px 14px",
                color: "#fff",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.82rem",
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

      {/* ── TOP FILTER STRIP: Gender · Type · Sale ── */}
      <div
        style={{
          padding: "12px 24px",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          background: "#080808",
        }}
      >
        <div
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          {/* Gender chips */}
          <span
            style={{
              fontFamily: "'Kantumruy Pro', sans-serif",
              fontSize: "0.66rem",
              color: "rgba(255,255,255,0.28)",
              letterSpacing: "0.18em",
              flexShrink: 0,
            }}
          >
            GENDER:
          </span>
          {GENDERS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setGender(value)}
              style={{
                padding: "5px 13px",
                borderRadius: 20,
                border:
                  gender === value
                    ? "1px solid #35943D"
                    : "1px solid rgba(255,255,255,0.1)",
                background:
                  gender === value ? "rgba(53,148,61,0.18)" : "transparent",
                color: gender === value ? "#7CFC89" : "rgba(255,255,255,0.52)",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.77rem",
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              {label}
            </button>
          ))}

          {/* Type chips */}
          <span
            style={{
              fontFamily: "'Kantumruy Pro', sans-serif",
              fontSize: "0.66rem",
              color: "rgba(255,255,255,0.28)",
              letterSpacing: "0.18em",
              flexShrink: 0,
              marginLeft: 8,
            }}
          >
            TYPE:
          </span>
          {TYPES.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setType(value)}
              style={{
                padding: "5px 13px",
                borderRadius: 20,
                border:
                  type === value
                    ? "1px solid #35943D"
                    : "1px solid rgba(255,255,255,0.1)",
                background:
                  type === value ? "rgba(53,148,61,0.18)" : "transparent",
                color: type === value ? "#7CFC89" : "rgba(255,255,255,0.52)",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.77rem",
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              {label}
            </button>
          ))}

          {/* Sport chips */}
          <span
            style={{
              fontFamily: "'Kantumruy Pro', sans-serif",
              fontSize: "0.66rem",
              color: "rgba(255,255,255,0.28)",
              letterSpacing: "0.18em",
              flexShrink: 0,
              marginLeft: 8,
            }}
          >
            SPORT:
          </span>
          {(activeSport ? [activeSport] : ["all", ...availableSports]).map(
            (sport) => (
              <button
                key={sport}
                onClick={() => {
                  if (!activeSport) setSelectedSport(sport)
                }}
                style={{
                  padding: "5px 13px",
                  borderRadius: 20,
                  border:
                    selectedSport === sport
                      ? "1px solid #35943D"
                      : "1px solid rgba(255,255,255,0.1)",
                  background:
                    selectedSport === sport
                      ? "rgba(53,148,61,0.18)"
                      : "transparent",
                  color:
                    selectedSport === sport
                      ? "#7CFC89"
                      : "rgba(255,255,255,0.52)",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontSize: "0.77rem",
                  cursor: activeSport ? "default" : "pointer",
                  transition: "all 0.15s",
                }}
              >
                {sport === "all" ? "All Sports" : sport}
              </button>
            ),
          )}

          {/* Sale checkbox */}
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              marginLeft: 10,
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={saleOnly}
              onChange={(e) => setSaleOnly(e.target.checked)}
              style={{ accentColor: "#E31837", width: 14, height: 14 }}
            />
            <span
              style={{
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.77rem",
                color: saleOnly ? "#E31837" : "rgba(255,255,255,0.5)",
              }}
            >
              Sale Only
            </span>
          </label>
        </div>
      </div>

      <div className="sf-listing-mobile-toolbar">
        <button
          type="button"
          onClick={() => setFiltersOpen(true)}
          aria-expanded={filtersOpen}
          aria-controls="catalog-filters"
        >
          <span>Filters</span>
          {hasFilter && <strong>Active</strong>}
        </button>
        <span>{filtered.length} products</span>
      </div>

      {/* ── MAIN: sidebar + grid ── */}
      <div
        className="sf-listing-layout"
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "28px 24px 80px",
          display: "flex",
          gap: 24,
          alignItems: "flex-start",
        }}
      >
        {/* ════ LEFT SIDEBAR ════ */}
        {filtersOpen && (
          <button
            className="sf-filter-backdrop"
            type="button"
            onClick={() => setFiltersOpen(false)}
            aria-label="Close filters"
          />
        )}
        <aside
          id="catalog-filters"
          className={`sf-listing-sidebar${filtersOpen ? " is-open" : ""}`}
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
              FILTERS
            </span>
            <div className="sf-filter-header-actions">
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
              <button
                className="sf-filter-close"
                type="button"
                onClick={() => setFiltersOpen(false)}
                aria-label="Close filters"
              >
                ×
              </button>
            </div>
          </div>

          {/* ── BRAND (multi-select checkboxes) ── */}
          <div
            style={{
              padding: "16px 18px",
              borderBottom: "1px solid rgba(255,255,255,0.05)",
            }}
          >
            <SLabel>Brand</SLabel>
            {activeBrand ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "7px 0",
                }}
              >
                <RadioDot active />
                <RowLabel active>{activeBrand.name}</RowLabel>
                <CountBadge n={searchScopedProducts.length} />
              </div>
            ) : (
              <FilterRow onClick={() => setSelectedBrands(new Set())}>
                <RadioDot active={selectedBrands.size === 0} />
                <RowLabel active={selectedBrands.size === 0}>
                  All Brands
                </RowLabel>
                <CountBadge
                  n={
                    searchScopedProducts.filter(
                      (p) =>
                        (gender === "all" || p.gender === gender) &&
                        (type === "all" || p.category === type) &&
                        (selectedSport === "all" ||
                          p.sport?.toLowerCase() ===
                            selectedSport.toLowerCase()) &&
                        (selectedSizes.size === 0 ||
                          p.sizes?.some((size) => selectedSizes.has(size))) &&
                        (selectedColors.size === 0 ||
                          p.colors?.some((color) =>
                            selectedColors.has(color),
                          )) &&
                        p.price <= priceMax &&
                        (!saleOnly || p.isSale),
                    ).length
                  }
                />
              </FilterRow>
            )}
            {!activeBrand &&
              BRANDS.map((brand) => {
                const checked = selectedBrands.has(brand)
                const count = brandCounts[brand] ?? 0
                return (
                  <FilterRow key={brand} onClick={() => toggleBrand(brand)}>
                    <Checkbox
                      checked={checked}
                      color={brandAccent[brand] ?? "#35943D"}
                    />
                    <RowLabel active={checked}>{brand}</RowLabel>
                    <CountBadge n={count} />
                  </FilterRow>
                )
              })}
          </div>

          {/* ── SIZE ── */}
          {availableSizes.length > 0 && (
            <div
              style={{
                padding: "16px 18px",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <SLabel>Size</SLabel>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {availableSizes.map((size) => {
                  const checked = selectedSizes.has(size)
                  return (
                    <button
                      key={size}
                      onClick={() => toggleSize(size)}
                      style={{
                        minWidth: 34,
                        padding: "5px 7px",
                        borderRadius: 4,
                        border: checked
                          ? "1px solid #35943D"
                          : "1px solid rgba(255,255,255,0.12)",
                        background: checked
                          ? "rgba(53,148,61,0.16)"
                          : "transparent",
                        color: checked ? "#7CFC89" : "rgba(255,255,255,0.55)",
                        fontFamily: "'Kantumruy Pro', sans-serif",
                        fontSize: "0.7rem",
                        cursor: "pointer",
                      }}
                    >
                      {size}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* ── COLOUR ── */}
          {availableColors.length > 0 && (
            <div
              style={{
                padding: "16px 18px",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <SLabel>Colour</SLabel>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {availableColors.map((color) => {
                  const checked = selectedColors.has(color)
                  return (
                    <button
                      key={color}
                      type="button"
                      title={`Filter by ${color}`}
                      aria-label={`Filter by colour ${color}`}
                      aria-pressed={checked}
                      onClick={() => toggleColor(color)}
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: "50%",
                        border: checked
                          ? "3px solid #7CFC89"
                          : "2px solid rgba(255,255,255,0.22)",
                        background: color,
                        cursor: "pointer",
                        boxShadow: checked
                          ? "0 0 0 2px #071008, 0 0 12px rgba(124,252,137,0.45)"
                          : "none",
                      }}
                    />
                  )
                })}
              </div>
            </div>
          )}

          {/* ── MAX PRICE slider ── */}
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
          <button
            className="sf-filter-apply"
            type="button"
            onClick={() => setFiltersOpen(false)}
          >
            Show {filtered.length} products
          </button>
        </aside>

        {/* ════ PRODUCT GRID ════ */}
        <main style={{ flex: 1, minWidth: 0 }}>
          {/* Active filter pills */}
          {(hasFilter || filter?.search) && (
            <div
              style={{
                display: "flex",
                gap: 7,
                flexWrap: "wrap",
                marginBottom: 16,
                alignItems: "center",
              }}
            >
              {filter?.search && (
                <FilterPill
                  label={`Search: ${filter.search}`}
                  onRemove={() => navigate("listing")}
                />
              )}
              {gender !== "all" && (
                <FilterPill
                  label={gender.charAt(0).toUpperCase() + gender.slice(1)}
                  onRemove={() => setGender("all")}
                />
              )}
              {type !== "all" && (
                <FilterPill label={type} onRemove={() => setType("all")} />
              )}
              {Array.from(selectedBrands).map((b) => (
                <FilterPill key={b} label={b} onRemove={() => toggleBrand(b)} />
              ))}
              {!activeSport && selectedSport !== "all" && (
                <FilterPill
                  label={selectedSport}
                  onRemove={() => setSelectedSport("all")}
                />
              )}
              {Array.from(selectedSizes).map((size) => (
                <FilterPill
                  key={size}
                  label={`Size ${size}`}
                  onRemove={() => toggleSize(size)}
                />
              ))}
              {Array.from(selectedColors).map((color) => (
                <FilterPill
                  key={color}
                  label={`Colour ${color}`}
                  onRemove={() => toggleColor(color)}
                />
              ))}
              {saleOnly && (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "3px 10px",
                    background: "rgba(227,24,55,0.1)",
                    border: "1px solid rgba(227,24,55,0.3)",
                    borderRadius: 12,
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.71rem",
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
                      fontSize: "0.9rem",
                    }}
                  >
                    ×
                  </button>
                </span>
              )}
              {priceMax < 300 && (
                <FilterPill
                  label={`Max $${priceMax}`}
                  onRemove={() => setPriceMax(300)}
                />
              )}
              <button
                onClick={() => {
                  clearAll()
                  if (filter?.search) navigate("listing")
                }}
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
            </div>
          )}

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
              <div style={{ fontSize: "3rem", marginBottom: 16 }}>🔍</div>
              <h3
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "1.5rem",
                  color: "#fff",
                  marginBottom: 10,
                }}
              >
                NO PRODUCTS FOUND
              </h3>
              <p
                style={{
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  color: "rgba(255,255,255,0.45)",
                  marginBottom: 24,
                  fontSize: "0.85rem",
                }}
              >
                {filter?.search
                  ? `No existing products match "${filter.search}" with the selected filters. Try a broader search or remove a filter.`
                  : "No products match the selected filters. Try removing one or more filters."}
              </p>
              <button
                onClick={() => {
                  clearAll()
                  if (filter?.search) navigate("listing")
                }}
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
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.background = "#3FAD47"
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.background = "#35943D"
                }}
              >
                {filter?.search
                  ? "Clear Search & Filters"
                  : "Clear All Filters"}
              </button>
            </div>
          ) : (
            <div
              className="sf-product-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                gap: 18,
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
    </div>
  )
}
