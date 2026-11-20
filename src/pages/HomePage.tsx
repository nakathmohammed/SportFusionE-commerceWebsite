import { useState, useEffect, useMemo, useRef } from "react"
import { useScrollReveal } from "../hooks/useScrollReveal"
import {
  products,
  promotionProducts,
  saleProducts,
  sportCategories,
} from "../data/products"
import type { Product } from "../data/products"
import ProductCard from "../components/ProductCard"
import SearchSuggestions from "../components/SearchSuggestions"
import {
  getSearchSuggestions,
  type SearchSuggestion,
} from "../utils/productSearch"
import {
  featuredBrandOrder,
  getCuratedFeaturedProducts,
} from "../utils/featuredProducts"
import heroBG from "@/imports/hero_BG.png"
import nikeShoe from "@/imports/Nike_Hero_shoe.png"
import adidasShoe from "@/imports/Addidas_Hero_Shoe.png"
import pumaShirt from "@/imports/Puma_Hero_T_Shirt.png"
import uaShirt from "@/imports/Under_Armour_Hero_Tshirt.png"
import reebokShoe from "@/imports/Rebock_Hero_Shoe.png"
import nikeLogo from "@/imports/Nike_logo-removebg-preview.png"
import adidasLogo from "@/imports/Adidas_Hero_Logo.png"
import pumaLogo from "@/imports/Puma_logo-removebg-preview.png"
import uaLogo from "@/imports/Under_Armour_logo-removebg-preview.png"
import reebokLogo from "@/imports/Rebock_logo-removebg-preview.png"
import newBalanceLogo from "@/imports/New_Balance_logo.svg"

type Page = "home" | "men" | "women" | "kids" | "sports" | "brands" | "sale" | "listing" | "detail" | "about" | "contact" | "faq" | "shipping" | "returns" | "sizeguide" | "trackorder"

interface Props {
  navigate: (page: Page, opts?: Record<string, unknown>) => void
  onProductClick: (product: Product) => void
  onAddToCart: (product: Product, size: string) => void
  onSearchSubmit: (query: string) => void
  heroReady?: boolean
}

const brandLogos = [
  {
    name: "Nike",
    img: null as string | null,
    style: {
      fontFamily: "'Anton', sans-serif",
      fontSize: "1.4rem",
      fontStyle: "italic",
      letterSpacing: "0.05em",
    },
  },
  {
    name: "adidas",
    img: null as string | null,
    style: {
      fontFamily: "'Anton', sans-serif",
      fontSize: "1.3rem",
      letterSpacing: "0.05em",
    },
  },
  {
    name: "PUMA",
    img: null as string | null,
    style: {
      fontFamily: "'Anton', sans-serif",
      fontSize: "1.4rem",
      letterSpacing: "0.12em",
    },
  },
  {
    name: "UNDER ARMOUR",
    img: null as string | null,
    style: {
      fontFamily: "'Kantumruy Pro', sans-serif",
      fontSize: "0.78rem",
      letterSpacing: "0.15em",
      fontWeight: 700,
    },
  },
  {
    name: "Reebok",
    img: null as string | null,
    style: {
      fontFamily: "'Anton', sans-serif",
      fontSize: "1.3rem",
      fontStyle: "italic",
      letterSpacing: "0.04em",
    },
  },
]

const topBrandLogos = [
  { name: "Adidas", img: adidasLogo, className: "top-brand-logo-adidas" },
  { name: "Puma", img: pumaLogo, className: "top-brand-logo-puma" },
  { name: "Under Armour", img: uaLogo, className: "top-brand-logo-ua" },
  { name: "Reebok", img: reebokLogo, className: "top-brand-logo-reebok" },
  {
    name: "New Balance",
    img: newBalanceLogo,
    className: "top-brand-logo-new-balance",
  },
] as const

const whyChoose = [
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#7CFC89"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
    title: "Top Brands & Authentic",
    desc: "Every product is 100% authentic, sourced directly from Nike, Adidas, Puma, Under Armour and more.",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#7CFC89"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    title: "Fast Shipping",
    desc: "Express delivery on all orders. Free shipping on orders over $50 across the US.",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#7CFC89"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="23 4 23 10 17 10" />
        <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
      </svg>
    ),
    title: "Easy Returns",
    desc: "30-day hassle-free returns on all products. No questions asked.",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#7CFC89"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18l3-.06a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.93a16 16 0 0 0 6.1 6.1l1.88-1.88a2 2 0 0 1 2.1-.45c.907.34 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    title: "24/7 Support",
    desc: "Our expert team is always here to help with sizing, orders and product advice.",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#7CFC89"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: "Exclusive Deals",
    desc: "Members-only discounts, early sale access and VIP rewards on every purchase.",
  },
]

export default function HomePage({
  navigate,
  onProductClick,
  onAddToCart,
  onSearchSubmit,
  heroReady = true,
}: Props) {
  const [activeBrandFilter, setActiveBrandFilter] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [heroBannerIdx, setHeroBannerIdx] = useState(0)
  const searchSuggestions = getSearchSuggestions(searchQuery, products)
  const heroTabs = [
    { label: "Shoes", category: "Shoes" },
    { label: "Clothing", category: "Apparel" },
    { label: "Accessories", category: "Accessories" },
  ]
  const brandFilters = ["All", ...featuredBrandOrder]

  const brandsReveal = useScrollReveal()
  const featuredReveal = useScrollReveal()
  const sportsReveal = useScrollReveal()
  const dealsReveal = useScrollReveal()
  const whyReveal = useScrollReveal()
  const newArrivalsReveal = useScrollReveal()
  const carouselRef = useRef<HTMLDivElement>(null)

  const heroBanners = [
    {
      bg: "https://images.unsplash.com/photo-1711598850173-0b0a0f69b4f4?w=1400&h=600&fit=crop&auto=format",
      tag: "Women's Collection",
      headline: "MOVE WITHOUT\nLIMITS.",
      cta: "Shop Women",
      page: "women" as Page,
      overlay: "rgba(0,10,5,0.55)",
    },
    {
      bg: "https://images.unsplash.com/photo-1679391029864-d46f366a456b?w=1400&h=600&fit=crop&auto=format",
      tag: "New Season",
      headline: "ALL SPORTS.\nONE DESTINATION.",
      cta: "Explore Now",
      page: "sports" as Page,
      overlay: "rgba(0,5,0,0.5)",
    },
    {
      bg: "https://images.unsplash.com/photo-1656880058461-9d2d09d5ca6d?w=1400&h=600&fit=crop&auto=format",
      tag: "Men's 2024",
      headline: "GEAR UP.\nPLAY STRONG.",
      cta: "Shop Men",
      page: "men" as Page,
      overlay: "rgba(0,0,0,0.55)",
    },
  ]

  useEffect(() => {
    const timer = setInterval(
      () => setHeroBannerIdx((i) => (i + 1) % heroBanners.length),
      5000,
    )
    return () => clearInterval(timer)
  }, [])

  const filteredFeatured = useMemo(
    () => getCuratedFeaturedProducts(products, activeBrandFilter),
    [activeBrandFilter],
  )
  const selectSearchSuggestion = (suggestion: SearchSuggestion) => {
    if (suggestion.promotion) {
      navigate("sale", { promotion: suggestion.promotion })
    } else {
      onSearchSubmit(suggestion.query)
    }
    setSearchQuery("")
  }
  const dealTiles = [
    {
      promotion: "summer-sale" as const,
      label: "SUMMER SALE",
      sub: "SEASON-READY SAVINGS",
      bg: "linear-gradient(135deg, #07555c 0%, #06272b 100%)",
      img: promotionProducts("summer-sale")[0]?.image,
    },
    {
      promotion: "clearance" as const,
      label: "CLEARANCE EVENT",
      sub: "FINAL MARKDOWNS",
      bg: "linear-gradient(135deg, #4e0e19 0%, #21060b 100%)",
      img: promotionProducts("clearance")[0]?.image,
    },
    {
      promotion: "bogo" as const,
      label: "BUY 1 GET 1 FREE",
      sub: "ELIGIBLE PRODUCTS",
      bg: "linear-gradient(135deg, #17492c 0%, #071c11 100%)",
      img: promotionProducts("bogo")[0]?.image,
    },
  ]

  return (
    <div className="animate-page-in" style={{ background: "#000" }}>
      {/* ── HERO SECTION ── */}
      <section
        className="sf-home-hero"
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {/* BG */}
        <div style={{ position: "absolute", inset: 0 }}>
          <img
            src={heroBG}
            alt="SportFusion hero stadium"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 40%",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 35%, rgba(0,0,0,0.7) 80%, rgba(0,0,0,0.92) 100%)",
            }}
          />
        </div>

        {/* Hero content */}
        <div
          className="sf-home-hero-content"
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            maxWidth: 1200,
            margin: "0 auto",
            padding: "80px 32px 0",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Headline */}
          <h1
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: "clamp(2.4rem, 6vw, 5.5rem)",
              lineHeight: 1.1,
              letterSpacing: "0.01em",
              margin: "0 0 20px",
              fontStyle: "italic",
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translateY(0)" : "translateY(28px)",
              transition: "opacity 0.7s ease 0.05s, transform 0.7s ease 0.05s",
            }}
          >
            <span style={{ color: "#fff" }}>Fuel Your Game. </span>
            <span
              style={{
                color: "#7CFC89",
                textShadow: "0 0 40px rgba(124,252,137,0.4)",
              }}
            >
              Own the Brand
            </span>
          </h1>

          {/* Search bar */}
          <form
            className={`hero-search${
              searchSuggestions.length > 0 ? " has-suggestions" : ""
            }`}
            onSubmit={(e) => {
              e.preventDefault()
              if (searchQuery.trim()) onSearchSubmit(searchQuery.trim())
            }}
            style={{
              display: "flex",
              width: "100%",
              maxWidth: 580,
              marginBottom: 36,
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.7s ease 0.22s, transform 0.7s ease 0.22s",
            }}
          >
            <div className="search-field-shell">
              <div className="hero-search-field">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ flexShrink: 0 }}
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search for your favourite sportswear..."
                  aria-label="Search the SportFusion store"
                  aria-autocomplete="list"
                />
              </div>
              <SearchSuggestions
                suggestions={searchSuggestions}
                onSelect={selectSearchSuggestion}
              />
            </div>
            <button className="hero-search-submit" type="submit">
              Search
            </button>
          </form>

          {/* ── BRAND LEADERBOARD ── */}
          <div className="hero-showcase">
            <div className="hero-brand-row">
              {([
                {
                  className: "hero-brand-nike",
                  brand: "Nike",
                  logo: nikeLogo,
                  logoAlt: "Nike",
                  delay: 0.38,
                },
                {
                  className: "hero-brand-adidas",
                  brand: "Adidas",
                  logo: adidasLogo,
                  logoAlt: "Adidas",
                  delay: 0.5,
                },
                {
                  className: "hero-brand-puma",
                  brand: "Puma",
                  logo: pumaLogo,
                  logoAlt: "Puma",
                  delay: 0.62,
                },
                {
                  className: "hero-brand-ua",
                  brand: "Under Armour",
                  logo: uaLogo,
                  logoAlt: "Under Armour",
                  delay: 0.74,
                },
                {
                  className: "hero-brand-reebok",
                  brand: "Reebok",
                  logo: reebokLogo,
                  logoAlt: "Reebok",
                  delay: 0.86,
                },
              ] as const).map((brand) => (
                <button
                  type="button"
                  className={`hero-brand-logo ${brand.className}`}
                  key={brand.logoAlt}
                  onClick={() => navigate("listing", { brand: brand.brand })}
                  aria-label={`Shop ${brand.brand}`}
                  style={{
                    opacity: heroReady ? 1 : 0,
                    transform: heroReady ? "translateY(0)" : "translateY(24px)",
                    transition: `opacity 0.65s ease ${brand.delay}s, transform 0.65s ease ${brand.delay}s`,
                  }}
                >
                  <img src={brand.logo} alt={brand.logoAlt} />
                </button>
              ))}
            </div>

            <div className="hero-product-stage">
              {([
                {
                  className: "hero-product-nike",
                  brand: "Nike",
                  img: nikeShoe,
                  imgAlt: "Nike Hero shoe",
                  delay: 0.46,
                },
                {
                  className: "hero-product-adidas",
                  brand: "Adidas",
                  img: adidasShoe,
                  imgAlt: "Adidas Hero shoe",
                  delay: 0.58,
                },
                {
                  className: "hero-product-puma",
                  brand: "Puma",
                  img: pumaShirt,
                  imgAlt: "Puma Hero T-shirt",
                  delay: 0.7,
                },
                {
                  className: "hero-product-ua",
                  brand: "Under Armour",
                  img: uaShirt,
                  imgAlt: "Under Armour Hero T-shirt",
                  delay: 0.82,
                },
                {
                  className: "hero-product-reebok",
                  brand: "Reebok",
                  img: reebokShoe,
                  imgAlt: "Reebok Hero shoe",
                  delay: 0.94,
                },
              ] as const).map((product) => (
                <button
                  type="button"
                  className={`hero-product ${product.className}`}
                  key={product.imgAlt}
                  onClick={() => navigate("listing", { brand: product.brand })}
                  aria-label={`Shop ${product.brand}`}
                  style={{
                    opacity: heroReady ? 1 : 0,
                    transform: heroReady ? "translateY(0)" : "translateY(36px)",
                    transition: `opacity 0.7s ease ${product.delay}s, transform 0.7s ease ${product.delay}s`,
                  }}
                >
                  <img src={product.img} alt={product.imgAlt} />
                </button>
              ))}
            </div>
          </div>

          {/* Explore tagline */}
          <p
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: "1.15rem",
              color: "#fff",
              fontStyle: "italic",
              marginBottom: 14,
              letterSpacing: "0.02em",
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.6s ease 1.0s, transform 0.6s ease 1.0s",
            }}
          >
            Explore the Best in Sportswear
          </p>

          {/* Category tabs — each navigates to listing filtered by category */}
          <div
            className="sf-home-hero-tabs"
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 10,
              marginBottom: 24,
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translateY(0)" : "translateY(18px)",
              transition: "opacity 0.6s ease 1.15s, transform 0.6s ease 1.15s",
            }}
          >
            {heroTabs.map(({ label, category }) => {
              return (
                <button
                  key={label}
                  onClick={() => navigate("listing", { category })}
                  style={{
                    padding: "9px 28px",
                    borderRadius: 999,
                    border: "1px solid rgba(255,255,255,0.5)",
                    background: "rgba(0,0,0,0.45)",
                    color: "#fff",
                    fontFamily: "'Anton', sans-serif",
                    fontWeight: 400,
                    fontSize: "1rem",
                    letterSpacing: "0.06em",
                    cursor: "pointer",
                    transition: "background 0.2s",
                    backdropFilter: "blur(4px)",
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.background =
                      "rgba(255,255,255,0.22)"
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.background =
                      "rgba(0,0,0,0.45)"
                  }}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── TAGLINE BAND ── */}
      <div
        style={{
          background:
            "linear-gradient(90deg, #254A2B 0%, #35943D 50%, #254A2B 100%)",
          padding: "18px 24px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: "clamp(1.2rem, 3vw, 1.8rem)",
            letterSpacing: "0.12em",
            color: "#fff",
          }}
        >
          ONE FUSION, ENDLESS MOTION.{" "}
          <span
            style={{
              color: "#C4F2B6",
              fontSize: "0.7em",
              letterSpacing: "0.08em",
              fontFamily: "'Kantumruy Pro', sans-serif",
              fontWeight: 400,
              fontStyle: "italic",
            }}
          >
            All Your Favourite Brands In One Place
          </span>
        </p>
      </div>

      {/* ── TOP BRANDS ROW ── */}
      <section
        className="sf-home-section sf-home-brands"
        ref={brandsReveal.ref}
        style={{
          padding: "60px 24px 48px",
          opacity: brandsReveal.revealed ? 1 : 0,
          transform: brandsReveal.revealed ? "none" : "translateY(32px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: 32,
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontSize: "0.72rem",
                  letterSpacing: "0.2em",
                  color: "#7CFC89",
                  textTransform: "uppercase",
                  marginBottom: 6,
                }}
              >
                Trusted Partners
              </p>
              <h2
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                  color: "#fff",
                  letterSpacing: "0.02em",
                }}
              >
                TOP BRANDS
              </h2>
            </div>
            <button
              onClick={() => navigate("brands")}
              style={{
                background: "none",
                border: "1px solid rgba(53,148,61,0.4)",
                borderRadius: 4,
                padding: "8px 20px",
                color: "#7CFC89",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.82rem",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLElement).style.background = "#35943D"
                ;(e.currentTarget as HTMLElement).style.color = "#fff"
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLElement).style.background = "none"
                ;(e.currentTarget as HTMLElement).style.color = "#7CFC89"
              }}
            >
              All Brands →
            </button>
          </div>

          {/* Marquee */}
          <div
            style={{
              overflow: "hidden",
              padding: "8px 0",
              position: "relative",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: 0,
                width: "max-content",
                animation: "marquee 24s linear infinite",
              }}
              className="marquee-track"
            >
              {[...topBrandLogos, ...topBrandLogos].map((brand, i) => (
                <button
                  key={`${brand.name}-${i}`}
                  onClick={() => navigate("listing", { brand: brand.name })}
                  aria-label={`View ${brand.name}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: 84,
                    padding: "0 48px",
                    borderRight: "1px solid rgba(255,255,255,0.06)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    minWidth: 220,
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.background =
                      "rgba(53,148,61,0.08)"
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.background = "none"
                  }}
                >
                  <img
                    className={`top-brand-logo ${brand.className}`}
                    src={brand.img}
                    alt={brand.name}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section
        className="sf-home-section"
        ref={featuredReveal.ref}
        style={{
          padding: "20px 24px 60px",
          opacity: featuredReveal.revealed ? 1 : 0,
          transform: featuredReveal.revealed ? "none" : "translateY(32px)",
          transition: "opacity 0.65s ease 0.1s, transform 0.65s ease 0.1s",
        }}
      >
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: 24,
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontSize: "0.72rem",
                  letterSpacing: "0.2em",
                  color: "#7CFC89",
                  textTransform: "uppercase",
                  marginBottom: 6,
                }}
              >
                Hand-Picked For You
              </p>
              <h2
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                  color: "#fff",
                  letterSpacing: "0.02em",
                }}
              >
                FEATURED PRODUCTS
              </h2>
            </div>
            <button
              onClick={() => navigate("listing")}
              style={{
                background: "none",
                border: "1px solid rgba(53,148,61,0.4)",
                borderRadius: 4,
                padding: "8px 20px",
                color: "#7CFC89",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.82rem",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLElement).style.background = "#35943D"
                ;(e.currentTarget as HTMLElement).style.color = "#fff"
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLElement).style.background = "none"
                ;(e.currentTarget as HTMLElement).style.color = "#7CFC89"
              }}
            >
              View All →
            </button>
          </div>

          {/* Brand filter tabs */}
          <div
            style={{
              display: "flex",
              gap: 8,
              marginBottom: 28,
              overflowX: "auto",
              paddingBottom: 4,
            }}
          >
            {brandFilters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveBrandFilter(f)}
                style={{
                  padding: "7px 20px",
                  borderRadius: 4,
                  border:
                    activeBrandFilter === f
                      ? "1px solid #35943D"
                      : "1px solid rgba(255,255,255,0.12)",
                  background:
                    activeBrandFilter === f
                      ? "rgba(53,148,61,0.15)"
                      : "transparent",
                  color:
                    activeBrandFilter === f
                      ? "#7CFC89"
                      : "rgba(255,255,255,0.6)",
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontWeight: activeBrandFilter === f ? 600 : 400,
                  fontSize: "0.82rem",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "all 0.2s",
                }}
              >
                {f}
              </button>
            ))}
          </div>

          <div
            className="sf-product-grid sf-featured-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: 20,
            }}
          >
            {filteredFeatured.map((product) => (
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

      {/* ── SPORTS CATEGORIES ── */}
      <section
        className="sf-home-section"
        ref={sportsReveal.ref}
        style={{
          padding: "60px 24px",
          background:
            "linear-gradient(180deg, #000 0%, #0d1a0d 50%, #000 100%)",
          opacity: sportsReveal.revealed ? 1 : 0,
          transform: sportsReveal.revealed ? "none" : "translateY(32px)",
          transition: "opacity 0.65s ease 0.05s, transform 0.65s ease 0.05s",
        }}
      >
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <p
              style={{
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.72rem",
                letterSpacing: "0.2em",
                color: "#7CFC89",
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              Find Your Sport
            </p>
            <h2
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: "clamp(2rem, 5vw, 3rem)",
                color: "#fff",
                letterSpacing: "0.02em",
              }}
            >
              SHOP BY SPORT
            </h2>
          </div>

          <div
            className="sf-sport-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: 16,
            }}
          >
            {sportCategories.map((sport) => (
              <button
                key={sport.id}
                onClick={() => navigate("listing", { sport: sport.name })}
                style={{
                  position: "relative",
                  borderRadius: 10,
                  overflow: "hidden",
                  aspectRatio: "4/3",
                  border: "1px solid rgba(53,148,61,0.15)",
                  cursor: "pointer",
                  background: "#0a0a0a",
                  transition: "all 0.25s ease",
                  display: "block",
                  width: "100%",
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.transform =
                    "scale(1.03)"
                  ;(e.currentTarget as HTMLElement).style.boxShadow =
                    "0 8px 32px rgba(53,148,61,0.3)"
                  ;(e.currentTarget as HTMLElement).style.borderColor =
                    "#35943D"
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.transform = "scale(1)"
                  ;(e.currentTarget as HTMLElement).style.boxShadow = "none"
                  ;(e.currentTarget as HTMLElement).style.borderColor =
                    "rgba(53,148,61,0.15)"
                }}
              >
                <img
                  src={sport.image}
                  alt={sport.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.85) 100%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: 14,
                    left: 0,
                    right: 0,
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: "1.5rem", marginBottom: 4 }}>
                    {sport.icon}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Anton', sans-serif",
                      fontSize: "1rem",
                      color: "#fff",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {sport.name.toUpperCase()}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontSize: "0.65rem",
                      color: "#7CFC89",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {sport.count} items
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROMO BANNER CAROUSEL ── */}
      <section
        className="sf-home-section sf-promo-section"
        style={{ padding: "0 24px 60px" }}
      >
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div
            style={{
              position: "relative",
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            <div
              className="sf-promo-banner"
              style={{
                position: "relative",
                minHeight: 400,
                background: "#0a0a0a",
              }}
            >
              <img
                key={heroBannerIdx}
                src={heroBanners[heroBannerIdx].bg}
                alt="promo"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  position: "absolute",
                  inset: 0,
                  animation: "fadeIn 0.6s ease",
                }}
              />
              <div
                className="sf-promo-banner-content"
                style={{
                  position: "absolute",
                  inset: 0,
                  background: heroBanners[heroBannerIdx].overlay,
                }}
              />
              <div
                style={{
                  position: "relative",
                  zIndex: 1,
                  padding: "80px 60px",
                  minHeight: 400,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.72rem",
                    letterSpacing: "0.25em",
                    color: "#7CFC89",
                    textTransform: "uppercase",
                    marginBottom: 12,
                    display: "block",
                  }}
                >
                  {heroBanners[heroBannerIdx].tag}
                </span>
                <h2
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    fontSize: "clamp(2.4rem, 6vw, 4.5rem)",
                    color: "#fff",
                    lineHeight: 1.05,
                    letterSpacing: "0.02em",
                    marginBottom: 28,
                    whiteSpace: "pre-line",
                  }}
                >
                  {heroBanners[heroBannerIdx].headline}
                </h2>
                <button
                  onClick={() => navigate(heroBanners[heroBannerIdx].page)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    background: "linear-gradient(135deg, #35943D, #254A2B)",
                    border: "none",
                    borderRadius: 6,
                    padding: "14px 32px",
                    color: "#fff",
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    cursor: "pointer",
                    width: "fit-content",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.transform =
                      "translateY(-2px)"
                    ;(e.currentTarget as HTMLElement).style.boxShadow =
                      "0 8px 24px rgba(53,148,61,0.4)"
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.transform = "none"
                    ;(e.currentTarget as HTMLElement).style.boxShadow = "none"
                  }}
                >
                  {heroBanners[heroBannerIdx].cta} →
                </button>
              </div>
            </div>

            {/* Carousel controls */}
            <div
              style={{
                position: "absolute",
                bottom: 20,
                right: 20,
                display: "flex",
                gap: 8,
                zIndex: 2,
              }}
            >
              <button
                onClick={() =>
                  setHeroBannerIdx(
                    (i) => (i - 1 + heroBanners.length) % heroBanners.length,
                  )
                }
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "rgba(0,0,0,0.6)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "#fff",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.background = "#35943D"
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.background =
                    "rgba(0,0,0,0.6)"
                }}
              >
                ‹
              </button>
              <button
                onClick={() =>
                  setHeroBannerIdx((i) => (i + 1) % heroBanners.length)
                }
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "rgba(0,0,0,0.6)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "#fff",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.background = "#35943D"
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.background =
                    "rgba(0,0,0,0.6)"
                }}
              >
                ›
              </button>
            </div>

            {/* Dots */}
            <div
              style={{
                position: "absolute",
                bottom: 24,
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                gap: 6,
                zIndex: 2,
              }}
            >
              {heroBanners.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setHeroBannerIdx(i)}
                  style={{
                    width: i === heroBannerIdx ? 24 : 6,
                    height: 6,
                    borderRadius: 3,
                    background:
                      i === heroBannerIdx ? "#7CFC89" : "rgba(255,255,255,0.3)",
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.3s",
                    padding: 0,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── LATEST DEALS ── */}
      <section
        className="sf-home-section"
        ref={dealsReveal.ref}
        style={{
          padding: "20px 24px 60px",
          opacity: dealsReveal.revealed ? 1 : 0,
          transform: dealsReveal.revealed ? "none" : "translateY(32px)",
          transition: "opacity 0.65s ease, transform 0.65s ease",
        }}
      >
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: 28,
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontSize: "0.72rem",
                  letterSpacing: "0.2em",
                  color: "#7CFC89",
                  textTransform: "uppercase",
                  marginBottom: 6,
                }}
              >
                Limited Time Only
              </p>
              <h2
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                  color: "#fff",
                  letterSpacing: "0.02em",
                }}
              >
                LATEST DEALS
              </h2>
            </div>
            <button
              onClick={() => navigate("sale")}
              style={{
                background: "none",
                border: "1px solid rgba(53,148,61,0.4)",
                borderRadius: 4,
                padding: "8px 20px",
                color: "#7CFC89",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.82rem",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLElement).style.background = "#35943D"
                ;(e.currentTarget as HTMLElement).style.color = "#fff"
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLElement).style.background = "none"
                ;(e.currentTarget as HTMLElement).style.color = "#7CFC89"
              }}
            >
              All Deals →
            </button>
          </div>

          {/* Promo tiles */}
          <div
            className="sf-deals-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 16,
              marginBottom: 32,
            }}
          >
            {dealTiles.map((tile) => (
              <button
                key={tile.label}
                onClick={() => navigate("sale", { promotion: tile.promotion })}
                style={{
                  position: "relative",
                  borderRadius: 10,
                  overflow: "hidden",
                  padding: "28px 20px",
                  background: tile.bg,
                  border: "1px solid rgba(124,252,137,0.15)",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.transform =
                    "translateY(-3px)"
                  ;(e.currentTarget as HTMLElement).style.boxShadow =
                    "0 10px 32px rgba(53,148,61,0.3)"
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.transform = "none"
                  ;(e.currentTarget as HTMLElement).style.boxShadow = "none"
                }}
              >
                {tile.img && (
                  <img
                    src={tile.img}
                    alt=""
                    style={{
                      position: "absolute",
                      right: 0,
                      top: 0,
                      height: "100%",
                      width: "45%",
                      objectFit: "contain",
                      opacity: 0.28,
                    }}
                  />
                )}
                <div style={{ position: "relative", zIndex: 1 }}>
                  <div
                    style={{
                      fontFamily: "'Anton', sans-serif",
                      fontSize: "1.2rem",
                      color: "#fff",
                      letterSpacing: "0.06em",
                      marginBottom: 4,
                    }}
                  >
                    {tile.label}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontSize: "0.8rem",
                      color: "#C4F2B6",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {tile.sub}
                  </div>
                  <div
                    style={{
                      marginTop: 12,
                      fontFamily: "'Kantumruy Pro', sans-serif",
                      fontSize: "0.75rem",
                      color: "rgba(255,255,255,0.6)",
                      textDecoration: "underline",
                    }}
                  >
                    Shop Now →
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Sale products grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: 16,
            }}
          >
            {saleProducts.slice(0, 4).map((product) => (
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

      {/* ── WHY CHOOSE SPORTFUSION ── */}
      <section
        ref={whyReveal.ref}
        style={{
          padding: "60px 24px 80px",
          background:
            "linear-gradient(180deg, #000 0%, #060e06 50%, #000 100%)",
          borderTop: "1px solid rgba(53,148,61,0.15)",
          borderBottom: "1px solid rgba(53,148,61,0.15)",
          opacity: whyReveal.revealed ? 1 : 0,
          transform: whyReveal.revealed ? "none" : "translateY(32px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}
      >
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p
              style={{
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.72rem",
                letterSpacing: "0.2em",
                color: "#7CFC89",
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              The SportFusion Advantage
            </p>
            <h2
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: "clamp(2rem, 5vw, 3rem)",
                color: "#fff",
                letterSpacing: "0.04em",
              }}
            >
              WHY CHOOSE{" "}
              <span
                style={{
                  color: "#7CFC89",
                  textShadow: "0 0 24px rgba(124,252,137,0.3)",
                }}
              >
                SPORTFUSION?
              </span>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 24,
            }}
          >
            {whyChoose.map((item) => (
              <div
                key={item.title}
                style={{
                  padding: "28px 20px",
                  border: "1px solid rgba(53,148,61,0.15)",
                  borderRadius: 10,
                  background: "rgba(255,255,255,0.02)",
                  textAlign: "center",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.borderColor =
                    "rgba(124,252,137,0.4)"
                  ;(e.currentTarget as HTMLElement).style.background =
                    "rgba(53,148,61,0.06)"
                  ;(e.currentTarget as HTMLElement).style.transform =
                    "translateY(-4px)"
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.borderColor =
                    "rgba(53,148,61,0.15)"
                  ;(e.currentTarget as HTMLElement).style.background =
                    "rgba(255,255,255,0.02)"
                  ;(e.currentTarget as HTMLElement).style.transform = "none"
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: "rgba(53,148,61,0.12)",
                    border: "1px solid rgba(124,252,137,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px",
                  }}
                >
                  {item.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    fontSize: "0.95rem",
                    color: "#fff",
                    letterSpacing: "0.06em",
                    marginBottom: 10,
                  }}
                >
                  {item.title.toUpperCase()}
                </h3>
                <p
                  style={{
                    fontFamily: "'Kantumruy Pro', sans-serif",
                    fontSize: "0.82rem",
                    color: "rgba(255,255,255,0.5)",
                    lineHeight: 1.6,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEW ARRIVALS BAND ── */}
      <section
        ref={newArrivalsReveal.ref}
        style={{
          padding: "60px 24px",
          opacity: newArrivalsReveal.revealed ? 1 : 0,
          transform: newArrivalsReveal.revealed ? "none" : "translateY(32px)",
          transition: "opacity 0.65s ease, transform 0.65s ease",
        }}
      >
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: 28,
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "'Kantumruy Pro', sans-serif",
                  fontSize: "0.72rem",
                  letterSpacing: "0.2em",
                  color: "#7CFC89",
                  textTransform: "uppercase",
                  marginBottom: 6,
                }}
              >
                Just Dropped
              </p>
              <h2
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                  color: "#fff",
                  letterSpacing: "0.02em",
                }}
              >
                NEW ARRIVALS
              </h2>
            </div>
            <button
              onClick={() => navigate("listing")}
              style={{
                background: "none",
                border: "1px solid rgba(53,148,61,0.4)",
                borderRadius: 4,
                padding: "8px 20px",
                color: "#7CFC89",
                fontFamily: "'Kantumruy Pro', sans-serif",
                fontSize: "0.82rem",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLElement).style.background = "#35943D"
                ;(e.currentTarget as HTMLElement).style.color = "#fff"
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLElement).style.background = "none"
                ;(e.currentTarget as HTMLElement).style.color = "#7CFC89"
              }}
            >
              See All New →
            </button>
          </div>

          <div
            ref={carouselRef}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: 20,
            }}
          >
            {products
              .filter((p) => p.isNew)
              .slice(0, 6)
              .map((product) => (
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
    </div>
  )
}
