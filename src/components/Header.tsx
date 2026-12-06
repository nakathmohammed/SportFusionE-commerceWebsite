import { useState, useEffect, useRef } from "react"
import { brands, products } from "../data/products"
import SearchSuggestions from "./SearchSuggestions"
import SportFusionLogo from "./SportFusionLogo"
import { APPROVED_CATEGORIES, APPROVED_SPORTS } from "../constants/catalog"
import {
  getSearchSuggestions,
  type SearchSuggestion,
} from "../utils/productSearch"

type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail" | "about" | "contact" | "faq" | "shipping" | "returns" | "sizeguide" | "trackorder"

interface Props {
  currentPage: Page
  activeSport?: string
  navigate: (page: Page, opts?: Record<string, unknown>) => void
  cartCount: number
  wishlistCount: number
  onSearchSubmit: (query: string) => void
  onCartClick: () => void
  onWishlistClick: () => void
  onAccountClick: () => void
}

const sportItems = APPROVED_SPORTS

const categoryGlyphs = {
  Shoes: "👟",
  Apparel: "👕",
  Accessories: "🎒",
} as const

const categoryItems = APPROVED_CATEGORIES.map((label) => ({
  label,
  glyph: categoryGlyphs[label],
}))

export default function Header({
  currentPage,
  activeSport,
  navigate,
  cartCount,
  wishlistCount,
  onSearchSubmit,
  onCartClick,
  onWishlistClick,
  onAccountClick,
}: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [cartBadgeKey, setCartBadgeKey] = useState(0)
  const prevCartCount = useRef(cartCount)
  const searchSuggestions = getSearchSuggestions(searchQuery, products)

  useEffect(() => {
    if (cartCount !== prevCartCount.current) {
      setCartBadgeKey((k) => k + 1)
      prevCartCount.current = cartCount
    }
  }, [cartCount])

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", handler, { passive: true })
    return () => window.removeEventListener("scroll", handler)
  }, [])

  useEffect(() => {
    if (!searchOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSearchOpen(false)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [searchOpen])

  const toggleDropdown = (name: string) => {
    setOpenDropdown((prev) => (prev === name ? null : name))
  }

  const handleNav = (page: Page) => {
    navigate(page)
    setOpenDropdown(null)
    setMobileMenuOpen(false)
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      onSearchSubmit(searchQuery.trim())
      setSearchOpen(false)
      setSearchQuery("")
    }
  }

  const selectSuggestion = (suggestion: SearchSuggestion) => {
    if (suggestion.promotion) {
      navigate("sale", { promotion: suggestion.promotion })
    } else {
      onSearchSubmit(suggestion.query)
    }
    setSearchOpen(false)
    setSearchQuery("")
  }

  const navLink = (label: string, page: Page) => {
    const active =
      currentPage === page || (page === "sports" && Boolean(activeSport))
    return (
      <button
        onClick={() => handleNav(page)}
        className={`font-kantumruy font-medium text-sm px-1 py-1 transition-colors relative group ${
          active ? "text-[#7CFC89]" : "text-white hover:text-[#7CFC89]"
        }`}
        aria-current={active ? "page" : undefined}
      >
        {label}
        <span
          className={`absolute bottom-0 left-0 h-0.5 bg-[#35943D] transition-all duration-200 ${
            active ? "w-full" : "w-0 group-hover:w-full"
          }`}
        />
      </button>
    )
  }

  return (
    <>
      {/* Announcement bar */}
      <div className="announcement-ticker" aria-label="Store announcements">
        <div className="announcement-track">
          {[false, true].map((duplicate) => (
            <div
              className="announcement-group"
              aria-hidden={duplicate || undefined}
              key={String(duplicate)}
            >
              <span>
                <strong>🚀 MEMBERS:</strong> FREE SHIPPING ON ORDERS $50+
              </span>
              <span>
                SHOP <strong>NEW ARRIVALS</strong>
              </span>
              <span>
                UP TO <strong>40% OFF</strong> SALE ITEMS
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 1000,
          background: scrolled ? "rgba(0,0,0,0.97)" : "rgba(0,0,0,0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(53,148,61,0.2)",
          transition: "background 0.3s ease",
        }}
      >
        <div
          className="sf-header-inner"
          style={{ maxWidth: 1400, margin: "0 auto", padding: "0 24px" }}
        >
          <div
            className="sf-header-row"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              height: 64,
            }}
          >
            {/* Logo */}
            <button
              className="sf-header-logo-button"
              onClick={() => handleNav("home")}
              style={{
                display: "flex",
                alignItems: "center",
                flexShrink: 0,
                background: "none",
                border: "none",
                padding: 0,
                cursor: "pointer",
              }}
            >
              <SportFusionLogo variant="header" />
            </button>

            {/* Desktop nav */}
            <nav
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                marginLeft: 32,
                flex: 1,
              }}
              className="sf-desktop-nav"
            >
              {navLink("Home", "home")}
              {navLink("Men", "men")}
              {navLink("Women", "women")}
              {navLink("Kids", "kids")}
              {navLink("Sports", "sports")}

              {/* Brands dropdown */}
              <div style={{ position: "relative" }}>
                <button
                  onClick={() => toggleDropdown("brands")}
                  className="font-kantumruy font-medium text-sm px-1 py-1 transition-colors flex items-center gap-1 text-white hover:text-[#7CFC89]"
                >
                  Brands
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="currentColor"
                    style={{
                      transform:
                        openDropdown === "brands" ? "rotate(180deg)" : "none",
                      transition: "transform 0.2s",
                    }}
                  >
                    <path
                      d="M2 4l4 4 4-4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              {navLink("Sale", "sale")}
            </nav>

            {/* Right icons */}
            <div
              className="sf-header-actions"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                marginLeft: "auto",
              }}
            >
              {/* Search */}
              <button
                onClick={() => {
                  setSearchOpen(!searchOpen)
                  setOpenDropdown(null)
                  setMobileMenuOpen(false)
                }}
                className="p-2 text-white hover:text-[#7CFC89] transition-colors"
                title="Search"
                aria-expanded={searchOpen}
                aria-controls="header-search-panel"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </button>

              {/* Wishlist */}
              <button
                onClick={onWishlistClick}
                className="p-2 text-white hover:text-[#7CFC89] transition-colors relative"
                title="Wishlist"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                {wishlistCount > 0 && (
                  <span
                    style={{
                      position: "absolute",
                      top: 4,
                      right: 4,
                      width: 14,
                      height: 14,
                      background: "#35943D",
                      borderRadius: "50%",
                      fontSize: "0.6rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontWeight: 700,
                    }}
                  >
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart */}
              <button
                onClick={onCartClick}
                className="p-2 text-white hover:text-[#7CFC89] transition-colors relative"
                title="Cart"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                {cartCount > 0 && (
                  <span
                    key={cartBadgeKey}
                    className="badge-pop"
                    style={{
                      position: "absolute",
                      top: 4,
                      right: 4,
                      width: 14,
                      height: 14,
                      background: "linear-gradient(135deg, #35943D, #7CFC89)",
                      borderRadius: "50%",
                      fontSize: "0.6rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontWeight: 700,
                      color: "#000",
                    }}
                  >
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Profile */}
              <button
                onClick={onAccountClick}
                className="p-2 text-white hover:text-[#7CFC89] transition-colors"
                title="Account"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </button>

              {/* Mobile menu */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="sf-mobile-menu-toggle p-2 text-white hover:text-[#7CFC89] transition-colors"
              >
                {mobileMenuOpen ? (
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                ) : (
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Brands dropdown panel */}
        {openDropdown === "brands" && (
          <div
            className="dropdown-panel"
            style={{
              background: "rgba(10,10,10,0.98)",
              borderTop: "1px solid rgba(53,148,61,0.2)",
              borderBottom: "1px solid rgba(53,148,61,0.2)",
            }}
          >
            <div
              style={{
                maxWidth: 1400,
                margin: "0 auto",
                padding: "24px 24px",
                display: "grid",
                gridTemplateColumns: "repeat(6, 1fr)",
                gap: 16,
              }}
            >
              {brands.map((b) => (
                <button
                  key={b.id}
                  onClick={() => {
                    navigate("listing", { brand: b.name })
                    setOpenDropdown(null)
                  }}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 8,
                    padding: "16px 12px",
                    borderRadius: 8,
                    border: "1px solid rgba(53,148,61,0.15)",
                    background: "rgba(255,255,255,0.03)",
                    transition: "all 0.2s ease",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.background =
                      "rgba(53,148,61,0.1)"
                    ;(e.currentTarget as HTMLElement).style.borderColor =
                      "#35943D"
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.background =
                      "rgba(255,255,255,0.03)"
                    ;(e.currentTarget as HTMLElement).style.borderColor =
                      "rgba(53,148,61,0.15)"
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Anton', sans-serif",
                      fontSize: "1rem",
                      color: "#fff",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {b.name.toUpperCase()}
                  </span>
                  <span
                    style={{
                      fontSize: "0.7rem",
                      color: "rgba(255,255,255,0.4)",
                      fontFamily: "'Kantumruy Pro', sans-serif",
                    }}
                  >
                    {b.productCount} products
                  </span>
                </button>
              ))}
            </div>

            {/* Sports submenu */}
            <div
              style={{
                borderTop: "1px solid rgba(255,255,255,0.06)",
                padding: "16px 24px 20px",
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
                  fontSize: "0.7rem",
                  color: "rgba(255,255,255,0.35)",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  marginRight: 8,
                }}
              >
                Sports
              </span>
              {sportItems.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    navigate("listing", { sport: s })
                    setOpenDropdown(null)
                  }}
                  style={{
                    padding: "4px 14px",
                    borderRadius: 20,
                    border:
                      activeSport === s
                        ? "1px solid #35943D"
                        : "1px solid rgba(255,255,255,0.12)",
                    background:
                      activeSport === s
                        ? "rgba(53,148,61,0.16)"
                        : "transparent",
                    color:
                      activeSport === s ? "#7CFC89" : "rgba(255,255,255,0.7)",
                    fontSize: "0.78rem",
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.color = "#7CFC89"
                    ;(e.currentTarget as HTMLElement).style.borderColor =
                      "#35943D"
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.color =
                      activeSport === s ? "#7CFC89" : "rgba(255,255,255,0.7)"
                    ;(e.currentTarget as HTMLElement).style.borderColor =
                      activeSport === s ? "#35943D" : "rgba(255,255,255,0.12)"
                  }}
                >
                  {s}
                </button>
              ))}

              {/* Categories */}
              <span
                style={{
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontSize: "0.7rem",
                  color: "rgba(255,255,255,0.35)",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  marginLeft: 16,
                  marginRight: 8,
                }}
              >
                Categories
              </span>
              {categoryItems.map((c) => (
                <button
                  key={c.label}
                  onClick={() => {
                    navigate("listing", { category: c.label })
                    setOpenDropdown(null)
                  }}
                  style={{
                    padding: "4px 14px",
                    borderRadius: 20,
                    border: "1px solid rgba(255,255,255,0.12)",
                    background: "transparent",
                    color: "rgba(255,255,255,0.7)",
                    fontSize: "0.78rem",
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    cursor: "pointer",
                    transition: "all 0.15s",
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.color = "#7CFC89"
                    ;(e.currentTarget as HTMLElement).style.borderColor =
                      "#35943D"
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.color =
                      "rgba(255,255,255,0.7)"
                    ;(e.currentTarget as HTMLElement).style.borderColor =
                      "rgba(255,255,255,0.12)"
                  }}
                >
                  {c.glyph} {c.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search bar */}
        {searchOpen && (
          <div
            id="header-search-panel"
            className="dropdown-panel header-search-panel"
          >
            <form onSubmit={handleSearch} className="header-search-form">
              <div className="search-field-shell">
                <div className="header-search-input">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>
                  <input
                    autoFocus
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products, brands, sports and categories..."
                    aria-label="Search the SportFusion store"
                    aria-autocomplete="list"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <SearchSuggestions
                  suggestions={searchSuggestions}
                  onSelect={selectSuggestion}
                />
              </div>
              <button className="header-search-submit" type="submit">
                Search
              </button>
              <button
                className="header-search-close"
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </form>
          </div>
        )}

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div
            className="dropdown-panel sf-mobile-menu lg:hidden"
            style={{
              background: "rgba(5,5,5,0.99)",
              borderTop: "1px solid rgba(53,148,61,0.2)",
              padding: "16px 24px 24px",
            }}
          >
            {([
              ["Home", "home"],
              ["Men", "men"],
              ["Women", "women"],
              ["Kids", "kids"],
              ["Sports", "sports"],
              ["Brands", "brands"],
              ["Sale", "sale"],
            ] as [string, Page][]).map(([label, page]) => (
              <button
                key={page}
                onClick={() => handleNav(page)}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  padding: "14px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontSize: "1rem",
                  fontWeight: 500,
                  color:
                    currentPage === page ||
                    (page === "sports" && Boolean(activeSport))
                      ? "#7CFC89"
                      : "#fff",
                  background: "none",
                  cursor: "pointer",
                }}
              >
                {label}
              </button>
            ))}
            <div className="sf-mobile-brands">
              <span>Shop by brand</span>
              <div>
                {brands.map((brand) => (
                  <button
                    key={brand.id}
                    onClick={() => {
                      navigate("listing", { brand: brand.name })
                      setMobileMenuOpen(false)
                    }}
                  >
                    {brand.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="sf-mobile-brands">
              <span>Shop by sport</span>
              <div>
                {sportItems.map((sport) => (
                  <button
                    key={sport}
                    onClick={() => {
                      navigate("listing", { sport })
                      setMobileMenuOpen(false)
                    }}
                  >
                    {sport}
                  </button>
                ))}
              </div>
            </div>
            <div className="sf-mobile-brands">
              <span>Shop by category</span>
              <div>
                {categoryItems.map((category) => (
                  <button
                    key={category.label}
                    onClick={() => {
                      navigate("listing", { category: category.label })
                      setMobileMenuOpen(false)
                    }}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  )
}
